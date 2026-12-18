/**
 * VOICEVOX（東北きりたん）を使って全198か国・地域＋国旗検定5級〜1級問題＋全システムボイスの
 * MP3音声ファイルを public/voices/ に差分書き出しするスクリプト
 * （すでに生成済みの .mp3 は自動スキップされるため高速に差分追加できます）
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Mp3Encoder } from '@breezystack/lamejs';

const VOICEVOX_URL = 'http://127.0.0.1:50021';
const OUT_DIR = path.resolve('public/voices');
const MANIFEST_PATH = path.join(OUT_DIR, 'manifest.json');
const CONCURRENCY = 5;
const KBPS = 64;

function cleanTextForSpeech(raw) {
  return raw
    .replace(/^【[^】]*】/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/〇+(?:・〇+)*/g, 'まるまる')
    .replace(/まるまる山/g, 'まるまるさん')
    .replace(/(\d+):(\d+):(\d+)/g, '$1たい$2たい$3')
    .replace(/(\d+):(\d+)/g, '$1たい$2')
    .replace(/(\d+)×(\d+)/g, '$1かける$2')
    .replace(/(\d+)m(?![a-zA-Z])/g, '$1メートル')
    .replace(/4分の3/g, 'よんぶんのさん')
    .replace(/＝/g, 'は')
    .replace(/＋/g, 'と')
    .replace(/[＆&]/g, 'と')
    .replace(/…+/g, '、')
    .replace(/LIBERTAS/g, 'リベルタス')
    .replace(/Victory/g, 'ビクトリー')
    .replace(/AK-47/g, 'エーケーよんじゅうなな')
    .replace(/1P/g, 'いちピー')
    .replace(/2P/g, 'にピー')
    .replace(/ワシントンD\.C\./g, 'ワシントンディーシー')
    .replace(/F1/g, 'エフワン')
    .replace(/K2/g, 'ケーツー')
    .replace(/TGV/g, 'ティージーブイ')
    .replace(/上白/g, 'うえがしろ')
    .replace(/下赤/g, 'したがあか')
    .replace(/上赤/g, 'うえがあか')
    .replace(/下白/g, 'したがしろ')
    .replace(/上青/g, 'うえがあお')
    .replace(/下水色/g, 'したがみずいろ')
    .replace(/右上/g, 'みぎうえ')
    .replace(/左上/g, 'ひだりうえ')
    .replace(/右下/g, 'みぎした')
    .replace(/左下/g, 'ひだりした')
    .replace(/白地|しろ[ 　]*地/g, 'しろじ')
    .replace(/赤地|あか[ 　]*地/g, 'あかじ')
    .replace(/青地|あお[ 　]*地/g, 'あおじ')
    .replace(/緑地|みどり[ 　]*地/g, 'みどりじ')
    .replace(/黄地|きいろ[ 　]*地/g, 'きいろじ')
    .replace(/水色地|みずいろ[ 　]*地/g, 'みずいろじ')
    .replace(/まっしろな[ 　]*地/g, 'まっしろなじ')
    .replace(/まっかな[ 　]*地/g, 'まっかなじ')
    .replace(/きいろい[ 　]*地/g, 'きいろいじ')
    .replace(/森の[ 　]*地/g, 'もりのじ')
    .replace(/あらわす[ 　]*地/g, 'あらわすじ')
    .replace(/白黒帯/g, 'しろくろおび')
    .replace(/白帯/g, 'しろおび')
    .replace(/赤帯/g, 'あかおび')
    .replace(/青帯/g, 'あおおび')
    .replace(/黄帯/g, 'きおび')
    .replace(/黒帯/g, 'くろおび')
    .replace(/縦帯/g, 'たておび')
    .replace(/横帯/g, 'よこおび')
    .replace(/3本帯/g, '3ぼんおび')
    .replace(/ナナメ帯/g, 'ななめおび')
    .replace(/色帯/g, 'いろおび')
    .replace(/汎スラブ色/g, 'はんスラブしょく')
    .replace(/汎アフリカ色/g, 'はんアフリカしょく')
    .replace(/汎アラブ色/g, 'はんアラブしょく')
    .replace(/旗章学者/g, 'きしょうがくしゃ')
    .replace(/旗章学/g, 'きしょうがく')
    .replace(/正義/g, 'せいぎ')
    .replace(/赤道/g, 'せきどう')
    .replace(/五芒星/g, 'ごぼうせい')
    .replace(/六芒星/g, 'ろくぼうせい')
    .replace(/七稜星/g, 'しちりょうせい')
    .replace(/五稜星/g, 'ごりょうせい')
    .replace(/六角星/g, 'ろっかくせい')
    .replace(/縦三色旗/g, 'たてさんしょくき')
    .replace(/横三色旗/g, 'よこさんしょくき')
    .replace(/三色旗/g, 'さんしょくき')
    .replace(/四色旗/g, 'よんしょくき')
    .replace(/五十字旗/g, 'ごじゅうじき')
    .replace(/複十字/g, 'ふくじゅうじ')
    .replace(/新月旗/g, 'しんげつき')
    .replace(/三日月星/g, 'みかづきとほし')
    .replace(/月星旗/g, 'つきとほしのはた')
    .replace(/月星/g, 'つきとほし')
    .replace(/国獣/g, 'こくじゅう')
    .replace(/国鳥/g, 'こくちょう')
    .replace(/暗赤色/g, 'あんせきしょく')
    .replace(/えび茶色/g, 'えびちゃいろ')
    .replace(/銅色/g, 'どういろ')
    .replace(/四角形/g, 'しかっけい')
    .replace(/星座球/g, 'せいざきゅう')
    .replace(/表と[ 　]*裏/g, 'おもてとうら')
    .replace(/風車/g, 'ふうしゃ')
    .replace(/かざり羽/g, 'かざりばね')
    .replace(/小枝/g, 'こえだ')
    .replace(/木の[ 　]*実/g, 'きのみ')
    .replace(/南縁/g, 'なんえん')
    .replace(/波線/g, 'なみせん')
    .replace(/白線/g, 'しろいせん')
    .replace(/トリグラウ山/g, 'トリグラウさん')
    .replace(/バフマン月/g, 'バフマンがつ')
    .replace(/司教冠/g, 'しきょうかん')
    .replace(/オリーブ冠/g, 'オリーブかん')
    .replace(/場所に[ 　]*都を/g, 'ばしょにみやこを')
    .replace(/団結の[ 　]*金星/g, 'だんけつのきんのほし')
    .replace(/料理などにも[ 　]*つかう/g, '料理などにもつかわれる')
    .replace(/あおい[ 　]*そらと[ 　]*うみの/g, '青い空と海の')
    .replace(/遠く[ 　]*はなれた/g, 'とおく離れた')
    .replace(/つの[ 　]*いろは/g, 'つの色は')
    .replace(/ましろな/g, 'まっしろな')
    .replace(/[⭐★☆🏁✈️🔍🐾🏛️🎁💡⭕🎉👑🌟🤝📖🔊🔇]/g, '')
    .replace(/[！？!?]+/g, '。')
    .replace(/「|」|『|』|【|】/g, '、')
    .replace(/[ 　]+/g, '')
    .replace(/、+/g, '、')
    .replace(/。+/g, '。')
    .replace(/、。/g, '。')
    .replace(/^、|、$/g, '')
    .trim();
}

function wavBufferToMp3(wavBuf) {
  let offset = 12;
  let channels = 1;
  let sampleRate = 24000;
  let dataStart = -1;
  let dataSize = 0;

  while (offset + 8 <= wavBuf.length) {
    const id = wavBuf.toString('ascii', offset, offset + 4);
    const size = wavBuf.readUInt32LE(offset + 4);
    const bodyOffset = offset + 8;
    if (id === 'fmt ') {
      channels = wavBuf.readUInt16LE(bodyOffset + 2);
      sampleRate = wavBuf.readUInt32LE(bodyOffset + 4);
    } else if (id === 'data') {
      dataStart = bodyOffset;
      dataSize = size;
      break;
    }
    offset = bodyOffset + size + (size % 2);
  }

  const sampleCount = Math.floor(Math.min(dataSize, wavBuf.length - dataStart) / 2);
  const samples = new Int16Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    samples[i] = wavBuf.readInt16LE(dataStart + i * 2);
  }

  const encoder = new Mp3Encoder(channels, sampleRate, KBPS);
  const blockSize = 1152;
  const chunks = [];
  for (let i = 0; i < samples.length; i += blockSize) {
    const mp3buf = encoder.encodeBuffer(samples.subarray(i, i + blockSize));
    if (mp3buf.length > 0) chunks.push(Buffer.from(mp3buf));
  }
  const endBuf = encoder.flush();
  if (endBuf.length > 0) chunks.push(Buffer.from(endBuf));
  return Buffer.concat(chunks);
}

async function synthesizeMp3(clean, speakerId) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const qRes = await fetch(
        `${VOICEVOX_URL}/audio_query?text=${encodeURIComponent(clean)}&speaker=${speakerId}`,
        { method: 'POST' }
      );
      if (!qRes.ok) throw new Error(`audio_query HTTP ${qRes.status}`);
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
      if (!sRes.ok) throw new Error(`synthesis HTTP ${sRes.status}`);
      const wavBuf = Buffer.from(await sRes.arrayBuffer());
      return wavBufferToMp3(wavBuf);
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

  const rawPhrases = [
    // 共通システム＆検定プロンプト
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
    'すごろくで このくにを みつけるか、うえの「ぜんぶ みる」ボタンを おすと みられるよ！',
    'この こっきは どこの くに（ちいき）かな？',
    'この こっきの くにの なまえを こたえよう！',
    'この デザインと 特徴を もつ こっきは どれかな？'
  ];

  // 198か国・地域のフレーズ抽出
  const srcCountries = fs.readFileSync(path.resolve('src/countries.ts'), 'utf8');
  const rowRegex =
    /\[\s*'([a-z]{2})',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'[^']+',\s*[-\d.]+,\s*[-\d.]+,\s*'[^']+',\s*'([^']+)',\s*'([^']+)'\s*\]/g;

  let countryCount = 0;
  for (const m of srcCountries.matchAll(rowRegex)) {
    const [, , , speechName, capital, , fact] = m;
    countryCount++;
    rawPhrases.push(
      `${speechName} の マスだよ！`,
      `さいしょの もくてきちは、${speechName} だよ！`,
      `${speechName}に とうちゃく！`,
      `${speechName}で ゆうめいな ものは どれかな？`,
      `しゅとが ${capital} の くには どの こっき かな？`,
      `${speechName}の こっきは どれかな？`,
      `${speechName}の しゅとは、${capital}！ ${fact}`
    );
  }

  // 国旗検定5級〜1級の手作り問題＆解説テキスト抽出（全バンクファイル対応）
  let kenteiTextCount = 0;
  for (const qFile of ['src/kenteiQuestions.ts', 'src/kenteiBank543.ts', 'src/kenteiBank21.ts']) {
    const srcKentei = fs.readFileSync(path.resolve(qFile), 'utf8');
    for (const m of srcKentei.matchAll(/(?:question|explanation):\s*'([^']+)'/g)) {
      rawPhrases.push(m[1]);
      kenteiTextCount++;
    }
  }

  const cleanSet = new Set();
  for (const raw of rawPhrases) {
    const clean = cleanTextForSpeech(raw);
    if (clean) cleanSet.add(clean);
  }
  const cleanList = [...cleanSet];

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const manifest = {};

  const toGenerate = [];
  for (const clean of cleanList) {
    const hash = crypto.createHash('md5').update(clean).digest('hex').slice(0, 12);
    const filename = `kiritan_${hash}.mp3`;
    const filePath = path.join(OUT_DIR, filename);
    manifest[clean] = filename;
    if (!fs.existsSync(filePath) || fs.statSync(filePath).size < 100) {
      toGenerate.push({ clean, filePath });
    }
  }

  console.log(
    `対象国数: ${countryCount} / 検定文: ${kenteiTextCount} / 合計ユニーク音声: ${cleanList.length} (既存スキップ: ${cleanList.length - toGenerate.length}, 新規生成: ${toGenerate.length})`
  );

  let cursor = 0;
  let generated = 0;
  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= toGenerate.length) break;
      const item = toGenerate[idx];
      const mp3Buf = await synthesizeMp3(item.clean, style.id);
      fs.writeFileSync(item.filePath, mp3Buf);
      generated++;
      if (generated % 50 === 0 || generated === toGenerate.length) {
        const sec = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(`新規MP3生成進捗: ${generated} / ${toGenerate.length} (経過: ${sec}秒)`);
      }
    }
  }

  if (toGenerate.length > 0) {
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, toGenerate.length) }, () => worker()));
  }

  const sortedManifest = {};
  for (const key of Object.keys(manifest).sort()) {
    sortedManifest[key] = manifest[key];
  }
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(sortedManifest, null, 2), 'utf8');

  const validFiles = new Set(Object.values(sortedManifest));
  let removed = 0;
  for (const entry of fs.readdirSync(OUT_DIR)) {
    if (entry.endsWith('.mp3') && !validFiles.has(entry)) {
      fs.unlinkSync(path.join(OUT_DIR, entry));
      removed++;
    }
  }
  console.log(
    `完了！ 合計 ${Object.keys(sortedManifest).length} 件のMP3マニフェストを更新しました。（未使用の旧MP3削除: ${removed} 件）`
  );
}

main().catch((err) => {
  console.error('音声書き出しエラー:', err);
  process.exit(1);
});
