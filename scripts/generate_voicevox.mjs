/**
 * VOICEVOX（東北きりたん）を使って全197か国＋全システムボイスの読み上げ音声ファイルを
 * public/voices/ に一括書き出しするスクリプト
 * 使い方：VOICEVOXアプリを起動した状態で `npm run voices`（または `node scripts/generate_voicevox.mjs`）
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const VOICEVOX_URL = 'http://127.0.0.1:50021';
const OUT_DIR = path.resolve('public/voices');
const MANIFEST_PATH = path.join(OUT_DIR, 'manifest.json');
const CONCURRENCY = 5;

function cleanTextForSpeech(raw) {
  return raw
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/1P/g, 'いちピー')
    .replace(/2P/g, 'にピー')
    .replace(/ワシントンD\.C\./g, 'ワシントンディーシー')
    .replace(/F1/g, 'エフワン')
    .replace(/K2/g, 'ケーツー')
    .replace(/TGV/g, 'ティージーブイ')
    .replace(/[⭐★☆🏁✈️🔍🐾🏛️🎁💡⭕🎉👑🌟🤝📖🔊🔇]/g, '')
    .replace(/[！？!?]+/g, '。')
    .replace(/「|」/g, '、')
    .replace(/[ 　]+/g, '')
    .replace(/、+/g, '、')
    .replace(/。+/g, '。')
    .replace(/、。/g, '。')
    .replace(/^、|、$/g, '')
    .trim();
}

async function synthesizePhrase(clean, speakerId) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const qRes = await fetch(
        `${VOICEVOX_URL}/audio_query?text=${encodeURIComponent(clean)}&speaker=${speakerId}`,
        { method: 'POST' }
      );
      if (!qRes.ok) {
        throw new Error(`audio_query HTTP ${qRes.status}`);
      }
      const query = await qRes.json();
      query.speedScale = 0.98;
      query.intonationScale = 1.0;
      query.volumeScale = 1.15;
      query.prePhonemeLength = 0.02;
      query.postPhonemeLength = 0.05;
      if (Array.isArray(query.accent_phrases)) {
        for (const ap of query.accent_phrases) {
          ap.is_interrogative = false;
        }
      }

      const sRes = await fetch(`${VOICEVOX_URL}/synthesis?speaker=${speakerId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query)
      });
      if (!sRes.ok) {
        throw new Error(`synthesis HTTP ${sRes.status}`);
      }
      const buf = Buffer.from(await sRes.arrayBuffer());
      if (buf.length < 200) {
        throw new Error(`WAV buffer too small (${buf.length} bytes)`);
      }
      return buf;
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, 300 * attempt));
    }
  }
}

async function main() {
  const tStart = Date.now();
  let speakers;
  try {
    const res = await fetch(`${VOICEVOX_URL}/speakers`);
    speakers = await res.json();
  } catch {
    console.error('エラー: VOICEVOX が起動していません。先に VOICEVOX アプリを起動してください。');
    process.exit(1);
  }

  const target =
    speakers.find((s) => s.name.includes('東北きりたん')) ||
    speakers.find((s) => s.name.includes('きりたん')) ||
    speakers[0];
  const style = target.styles.find((st) => st.name === 'ノーマル') || target.styles[0];
  console.log(`使用スピーカー: ${target.name} (${style.name}, ID=${style.id})`);

  const src = fs.readFileSync(path.resolve('src/countries.ts'), 'utf8');
  const rowRegex =
    /\[\s*'([a-z]{2})',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'[^']+',\s*[-\d.]+,\s*[-\d.]+,\s*'[^']+',\s*'([^']+)',\s*'([^']+)'\s*\]/g;

  const rawPhrases = [
    // 共通システムボイス 18種
    'こえの よみあげを オンに したよ！',
    'しゅっぱつ しんこう！',
    'サイコロを ふろう！',
    'このくにの しゅとは どこかな？',
    'ひこうきチャンス！',
    'あたると そこまで ひとっとび できるよ！',
    'こっきはかせ ボーナス！ おおきく アップになった この こっきは どこの くにかな？ あたると もういっかい サイコロが ふれるよ！',
    'だいせいかい！',
    'おしい！ こたえを おしえるね！',
    'ひこうきワープ の マスだよ！',
    'こっきはかせ の マスだよ！',
    'どうぶつダッシュ の マスだよ！',
    'どうぶつダッシュ！ げんきに もう 2マス すすむよ！',
    'どうぶつダッシュ！ げんきに もう 3マス すすむよ！',
    'つぎは、1P（おこさま） の ばんだよ！',
    'つぎは、2P（おうちの人） の ばんだよ！',
    'ゴール たっせい おめでとう！ ずかんが たくさん ふえたよ！ とっても よく がんばったね！',
    'すごろくで このくにを みつけるか、うえの「ぜんぶ みる」ボタンを おすと みられるよ！'
  ];

  let countryCount = 0;
  for (const m of src.matchAll(rowRegex)) {
    const [, , , speechName, capital, , fact] = m;
    countryCount++;
    rawPhrases.push(
      `${speechName} の マスだよ！`,
      `さいしょの もくてきちは、${speechName} だよ！`,
      `${speechName}に とうちゃく！`,
      `${speechName}で ゆうめいな ものは どれかな？`,
      `しゅとが ${capital} の くには どの こっき かな？`,
      `${speechName}の しゅとは、${capital}！ ${fact}`
    );
  }

  if (countryCount !== 197) {
    console.error(`エラー: 抽出国数が 197 ではありません (${countryCount})`);
    process.exit(1);
  }

  const cleanSet = new Set();
  for (const raw of rawPhrases) {
    const clean = cleanTextForSpeech(raw);
    if (clean) cleanSet.add(clean);
  }
  const cleanList = [...cleanSet];

  console.log(`抽出国数: ${countryCount} か国 / ユニーク音声数: ${cleanList.length} ファイル`);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const manifest = {};
  let cursor = 0;
  let completed = 0;
  let generatedNew = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= cleanList.length) break;
      const clean = cleanList[idx];
      const hash = crypto.createHash('md5').update(clean).digest('hex').slice(0, 12);
      const filename = `kiritan_${hash}.wav`;
      const filePath = path.join(OUT_DIR, filename);

      const existsValid =
        fs.existsSync(filePath) && fs.statSync(filePath).size > 200;

      if (!existsValid) {
        const buf = await synthesizePhrase(clean, style.id);
        fs.writeFileSync(filePath, buf);
        generatedNew++;
      }

      manifest[clean] = filename;
      completed++;

      if (completed % 100 === 0 || completed === cleanList.length) {
        const elapsed = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(
          `進捗: ${completed} / ${cleanList.length} (新規生成: ${generatedNew}, 経過: ${elapsed}秒)`
        );
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // キー順を固定して manifest.json を書き出し
  const sortedManifest = {};
  for (const key of Object.keys(manifest).sort()) {
    sortedManifest[key] = manifest[key];
  }
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(sortedManifest, null, 2), 'utf8');

  const totalSec = ((Date.now() - tStart) / 1000).toFixed(1);
  console.log(
    `完了！ 合計 ${Object.keys(sortedManifest).length} 件の音声ファイルと manifest.json を書き出しました（所要時間: ${totalSec}秒）`
  );
}

main().catch((err) => {
  console.error('音声書き出し中にエラーが発生しました:', err);
  process.exit(1);
});
