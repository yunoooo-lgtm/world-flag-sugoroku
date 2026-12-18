/**
 * public/voices/*.wav を Web配信・スマホ回線に最適な高音質モノラルMP3 (64kbps) へ一括変換し、
 * manifest.json を更新して元の巨大WAVを削除するスクリプト
 */
import fs from 'node:fs';
import path from 'node:path';
import { Mp3Encoder } from '@breezystack/lamejs';

const VOICES_DIR = path.resolve('public/voices');
const MANIFEST_PATH = path.join(VOICES_DIR, 'manifest.json');
const KBPS = 64;

function parseWavPcm16(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error('Invalid RIFF/WAVE header');
  }
  let offset = 12;
  let channels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;
  let dataStart = -1;
  let dataSize = 0;

  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    const bodyOffset = offset + 8;

    if (id === 'fmt ') {
      channels = buf.readUInt16LE(bodyOffset + 2);
      sampleRate = buf.readUInt32LE(bodyOffset + 4);
      bitsPerSample = buf.readUInt16LE(bodyOffset + 14);
    } else if (id === 'data') {
      dataStart = bodyOffset;
      dataSize = size;
      break;
    }
    offset = bodyOffset + size + (size % 2);
  }

  if (dataStart < 0 || bitsPerSample !== 16) {
    throw new Error(`Unsupported WAV format (bitsPerSample=${bitsPerSample}, dataStart=${dataStart})`);
  }

  const sampleCount = Math.floor(Math.min(dataSize, buf.length - dataStart) / 2);
  const samples = new Int16Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    samples[i] = buf.readInt16LE(dataStart + i * 2);
  }
  return { channels, sampleRate, samples };
}

function encodeMp3(wavBuf) {
  const { channels, sampleRate, samples } = parseWavPcm16(wavBuf);
  const encoder = new Mp3Encoder(channels, sampleRate, KBPS);
  const blockSize = 1152;
  const chunks = [];

  for (let i = 0; i < samples.length; i += blockSize) {
    const slice = samples.subarray(i, i + blockSize);
    const mp3buf = encoder.encodeBuffer(slice);
    if (mp3buf.length > 0) {
      chunks.push(Buffer.from(mp3buf));
    }
  }
  const endBuf = encoder.flush();
  if (endBuf.length > 0) {
    chunks.push(Buffer.from(endBuf));
  }
  return Buffer.concat(chunks);
}

function main() {
  const t0 = Date.now();
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const entries = Object.entries(manifest);

  let wavBytesTotal = 0;
  let mp3BytesTotal = 0;
  let converted = 0;
  const wavFilesToRemove = new Set();

  for (const [phrase, filename] of entries) {
    const mp3Name = filename.replace(/\.wav$/i, '.mp3');
    const mp3Path = path.join(VOICES_DIR, mp3Name);
    const wavPath = path.join(VOICES_DIR, filename.replace(/\.mp3$/i, '.wav'));

    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size < 100) {
      if (!fs.existsSync(wavPath)) {
        throw new Error(`Missing source WAV: ${wavPath}`);
      }
      const wavBuf = fs.readFileSync(wavPath);
      wavBytesTotal += wavBuf.length;
      const mp3Buf = encodeMp3(wavBuf);
      fs.writeFileSync(mp3Path, mp3Buf);
      mp3BytesTotal += mp3Buf.length;
    } else {
      mp3BytesTotal += fs.statSync(mp3Path).size;
      if (fs.existsSync(wavPath)) wavBytesTotal += fs.statSync(wavPath).size;
    }

    if (fs.existsSync(wavPath)) {
      wavFilesToRemove.add(wavPath);
    }

    manifest[phrase] = mp3Name;
    converted++;
    if (converted % 300 === 0 || converted === entries.length) {
      console.log(`MP3変換進捗: ${converted} / ${entries.length}`);
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');

  // 変換完了後に元のWAVを削除してリポジトリを軽量化
  for (const wavPath of wavFilesToRemove) {
    fs.unlinkSync(wavPath);
  }

  const sec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(
    `完了！ ${(wavBytesTotal / 1024 / 1024).toFixed(2)} MB -> ${(mp3BytesTotal / 1024 / 1024).toFixed(2)} MB (所要時間: ${sec}秒)`
  );
}

main();
