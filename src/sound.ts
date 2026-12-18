interface VoicevoxStyle {
  name: string;
  id: number;
}

interface VoicevoxSpeaker {
  name: string;
  styles: VoicevoxStyle[];
}

type ResolvedAudioPart =
  | { kind: 'buffer'; buffer: AudioBuffer; url: string }
  | { kind: 'url'; url: string }
  | { kind: 'tts'; text: string }
  | { kind: 'aborted' };

const MAX_BUFFER_CACHE = 260;

// ゲーム全体で繰り返し使う共通システムボイス（起動時に先行デコード）
const CORE_SYSTEM_PHRASES: string[] = [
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

/**
 * 読み上げ時に二重読みになるカッコ補足や英語略称を自然な日本語発音へ整え、
 * 画面表示用の分かち書きスペース（VOICEVOXで不自然なブツ切りポーズになる）と
 * 疑問符「？」（VOICEVOX APIの疑問語尾上げで「かな、ぁな？」と母音が二重割れする原因）を最適化する
 */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/【[^】]*】/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/AK-47/g, 'エーケーよんじゅうなな')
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

export class KidSoundEngine {
  private ctx: AudioContext | null = null;
  public voiceEnabled = true;
  public sfxEnabled = true;

  // 事前書き出し済み音声（東北きりたん）＆Web Audioゼロ遅延キャッシュ
  private prebakedManifest: Record<string, string> | null = null;
  private manifestPromise: Promise<void>;
  private bufferCache = new Map<string, AudioBuffer>();
  private inflightBuffers = new Map<string, Promise<AudioBuffer | null>>();

  // リアルタイムVOICEVOXフォールバック用
  private voicevoxBaseUrl: string | null = null;
  private kiritanSpeakerId: number | null = null;
  private lastProbeMs = 0;
  private synthUrlCache = new Map<string, string>();

  // 再生制御トークン（連打・画面遷移時に前の音声を即時キャンセルして重なりを防ぐ）
  private speechToken = 0;
  private activeSources: AudioBufferSourceNode[] = [];
  private activeWaitResolvers: Array<() => void> = [];
  private currentHtmlAudio: HTMLAudioElement | null = null;
  private currentAbort: AbortController | null = null;

  public activeVoiceName = '標準音声';
  public onVoiceEngineDetected?: (label: string) => void;

  constructor() {
    this.manifestPromise = this.loadPrebakedManifest();
    void this.detectVoiceBackend();
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  private async loadPrebakedManifest(): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      const res = await fetch('./voices/manifest.json', { cache: 'no-cache' });
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          this.prebakedManifest = (await res.json()) as Record<string, string>;
          this.activeVoiceName = 'きりたん';
          this.onVoiceEngineDetected?.(this.activeVoiceName);
          // 共通システムボイスをバックグラウンドで先行デコード
          this.preload(CORE_SYSTEM_PHRASES);
        }
      }
    } catch {
      // manifest未生成時は無視
    }
  }

  /**
   * 1) public/voices/manifest.json（書き出し済み東北きりたん音声）
   * 2) ローカル稼働中の VOICEVOX Engine (/voicevox または http://127.0.0.1:50021)
   * を自動検出する
   */
  public async detectVoiceBackend(): Promise<void> {
    await this.manifestPromise;
    if (this.prebakedManifest && Object.keys(this.prebakedManifest).length > 0) {
      // 事前書き出し済み音声が揃っていればVOICEVOXアプリの起動不要で即「きりたん」有効！
      this.activeVoiceName = 'きりたん';
      this.onVoiceEngineDetected?.(this.activeVoiceName);
      return;
    }

    if (this.kiritanSpeakerId !== null) return;
    const now = performance.now();
    if (now - this.lastProbeMs < 5000 && this.lastProbeMs > 0) return;
    this.lastProbeMs = now;

    const endpoints = ['/voicevox', 'http://127.0.0.1:50021'];
    for (const base of endpoints) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 1200);
        const res = await fetch(`${base}/speakers`, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('application/json')) continue;

        const speakers = (await res.json()) as VoicevoxSpeaker[];
        if (!Array.isArray(speakers) || speakers.length === 0) continue;

        const preferred =
          speakers.find((s) => s.name.includes('東北きりたん')) ||
          speakers.find((s) => s.name.includes('きりたん')) ||
          speakers.find((s) => s.name.includes('春日部つむぎ')) ||
          speakers.find((s) => s.name.includes('四国めたん')) ||
          speakers[0];

        const normalStyle =
          preferred.styles.find((st) => st.name === 'ノーマル') || preferred.styles[0];

        this.voicevoxBaseUrl = base;
        this.kiritanSpeakerId = normalStyle.id;
        this.activeVoiceName = preferred.name.includes('きりたん') ? 'きりたん' : preferred.name;
        this.onVoiceEngineDetected?.(this.activeVoiceName);
        return;
      } catch {
        // try next endpoint
      }
    }
  }

  private putBufferCache(url: string, buffer: AudioBuffer): void {
    if (this.bufferCache.has(url)) {
      this.bufferCache.delete(url);
    } else if (this.bufferCache.size >= MAX_BUFFER_CACHE) {
      const oldestKey = this.bufferCache.keys().next().value;
      if (oldestKey) this.bufferCache.delete(oldestKey);
    }
    this.bufferCache.set(url, buffer);
  }

  private loadAudioBuffer(url: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(url);
    if (cached) return Promise.resolve(cached);

    const inflight = this.inflightBuffers.get(url);
    if (inflight) return inflight;

    const promise = (async () => {
      try {
        const ctx = this.ensureContext();
        if (!ctx) return null;
        const res = await fetch(url);
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr.slice(0));
        this.putBufferCache(url, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.inflightBuffers.delete(url);
      }
    })();

    this.inflightBuffers.set(url, promise);
    return promise;
  }

  /**
   * ボード上の国やクイズ解説音声を事前にメモリへデコードしておき、クリック時の再生ラグを0msにする
   */
  public preload(inputs: Array<string | string[]>): void {
    void (async () => {
      await this.manifestPromise;
      if (!this.prebakedManifest) return;

      const urls: string[] = [];
      for (const item of inputs) {
        const parts = Array.isArray(item) ? item : [item];
        for (const raw of parts) {
          const clean = cleanTextForSpeech(raw);
          const file = this.prebakedManifest[clean];
          if (file) {
            const url = `./voices/${file}`;
            if (!this.bufferCache.has(url) && !this.inflightBuffers.has(url)) {
              urls.push(url);
            }
          }
        }
      }

      // ブラウザ負荷を抑えつつ4並列で高速デコード
      const concurrency = 4;
      let idx = 0;
      const worker = async () => {
        while (idx < urls.length) {
          const u = urls[idx++];
          await this.loadAudioBuffer(u);
        }
      };
      await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, worker));
    })();
  }

  /**
   * 優先順位：
   * 1. 事前書き出し済み東北きりたん音声（Web Audio AudioBufferでゼロ遅延・ギャップレス再生）
   * 2. ローカル起動中の VOICEVOX（東北きりたん）リアルタイム合成＋キャッシュ
   * 3. ブラウザ Web Speech API（Natural音声最優先フォールバック）
   */
  public speak(rawInput: string | string[]): void {
    if (!this.voiceEnabled || typeof window === 'undefined') return;
    const rawParts = Array.isArray(rawInput) ? rawInput : [rawInput];
    const parts = rawParts.map((p) => cleanTextForSpeech(p)).filter((p) => p.length > 0);
    if (parts.length === 0) return;

    this.unlock();
    this.stopSpeech();
    const token = this.speechToken;
    const abortCtrl = new AbortController();
    this.currentAbort = abortCtrl;

    void this.speakSequenceAsync(parts, token, abortCtrl.signal);
  }

  private async speakSequenceAsync(
    parts: string[],
    token: number,
    signal: AbortSignal
  ): Promise<void> {
    await this.manifestPromise;
    if (token !== this.speechToken || !this.voiceEnabled || signal.aborted) return;

    // 全パートのロード・デコードを並列スタートし、パート1再生中にパート2を完全待機状態にする
    const preparedTasks = parts.map((text) => this.resolvePart(text, signal));

    for (let i = 0; i < preparedTasks.length; i++) {
      const part = await preparedTasks[i];
      if (token !== this.speechToken || !this.voiceEnabled || signal.aborted) return;

      if (part.kind === 'buffer') {
        await this.playBufferPart(part.buffer, part.url, token);
      } else if (part.kind === 'url') {
        await this.playHtmlAudioPart(part.url, token);
      } else if (part.kind === 'tts') {
        await this.speakBrowserFallbackPart(part.text, token);
      }
    }
  }

  private async resolvePart(text: string, signal: AbortSignal): Promise<ResolvedAudioPart> {
    // 1. 事前書き出し済みマニフェスト（最速・ゼロ遅延）
    if (this.prebakedManifest && this.prebakedManifest[text]) {
      const url = `./voices/${this.prebakedManifest[text]}`;
      const buf = await this.loadAudioBuffer(url);
      if (signal.aborted) return { kind: 'aborted' };
      return buf ? { kind: 'buffer', buffer: buf, url } : { kind: 'url', url };
    }

    // 2. ランタイム合成キャッシュ済み
    const cachedUrl = this.synthUrlCache.get(text);
    if (cachedUrl) {
      const buf = await this.loadAudioBuffer(cachedUrl);
      if (signal.aborted) return { kind: 'aborted' };
      return buf ? { kind: 'buffer', buffer: buf, url: cachedUrl } : { kind: 'url', url: cachedUrl };
    }

    // 3. ローカル VOICEVOX Engine フォールバック
    if (this.kiritanSpeakerId === null) {
      await this.detectVoiceBackend();
    }
    if (this.voicevoxBaseUrl && this.kiritanSpeakerId !== null && !signal.aborted) {
      try {
        const qRes = await fetch(
          `${this.voicevoxBaseUrl}/audio_query?text=${encodeURIComponent(text)}&speaker=${this.kiritanSpeakerId}`,
          { method: 'POST', signal }
        );
        if (!qRes.ok) throw new Error('audio_query failed');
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

        const sRes = await fetch(
          `${this.voicevoxBaseUrl}/synthesis?speaker=${this.kiritanSpeakerId}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(query),
            signal
          }
        );
        if (!sRes.ok) throw new Error('synthesis failed');

        const blob = await sRes.blob();
        const url = URL.createObjectURL(blob);
        this.synthUrlCache.set(text, url);
        const buf = await this.loadAudioBuffer(url);
        if (signal.aborted) return { kind: 'aborted' };
        return buf ? { kind: 'buffer', buffer: buf, url } : { kind: 'url', url };
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return { kind: 'aborted' };
        this.kiritanSpeakerId = null;
        this.voicevoxBaseUrl = null;
      }
    }

    if (signal.aborted) return { kind: 'aborted' };
    return { kind: 'tts', text };
  }

  private async playBufferPart(buffer: AudioBuffer, fallbackUrl: string, token: number): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) {
      await this.playHtmlAudioPart(fallbackUrl, token);
      return;
    }
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (token !== this.speechToken || !this.voiceEnabled) return;

    if (ctx.state !== 'running') {
      await this.playHtmlAudioPart(fallbackUrl, token);
      return;
    }

    await new Promise<void>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this.activeSources = this.activeSources.filter((s) => s !== src);
        this.activeWaitResolvers = this.activeWaitResolvers.filter((r) => r !== finish);
        resolve();
      };

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(ctx.destination);
      src.onended = finish;

      this.activeSources.push(src);
      this.activeWaitResolvers.push(finish);
      src.start(0);
    });
  }

  private playHtmlAudioPart(url: string, token: number): Promise<void> {
    if (token !== this.speechToken || !this.voiceEnabled) return Promise.resolve();
    return new Promise<void>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this.activeWaitResolvers = this.activeWaitResolvers.filter((r) => r !== finish);
        resolve();
      };

      const audio = new Audio(url);
      this.currentHtmlAudio = audio;
      this.activeWaitResolvers.push(finish);
      audio.onended = finish;
      audio.onerror = finish;
      audio.play().catch(finish);
    });
  }

  private speakBrowserFallbackPart(text: string, token: number): Promise<void> {
    if (token !== this.speechToken || !this.voiceEnabled || !('speechSynthesis' in window)) {
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this.activeWaitResolvers = this.activeWaitResolvers.filter((r) => r !== finish);
        resolve();
      };

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ja-JP';
        utter.rate = 0.96;
        utter.pitch = 1.05;

        const voices = window.speechSynthesis.getVoices();
        const jaVoice =
          voices.find((v) => v.lang.startsWith('ja') && v.name.includes('Natural')) ||
          voices.find((v) => v.lang.startsWith('ja') && v.name.includes('Nanami')) ||
          voices.find((v) => v.lang.startsWith('ja') && v.name.includes('Google')) ||
          voices.find((v) => v.lang.startsWith('ja'));
        if (jaVoice) {
          utter.voice = jaVoice;
        }
        utter.onend = finish;
        utter.onerror = finish;
        this.activeWaitResolvers.push(finish);
        window.speechSynthesis.speak(utter);
      } catch {
        finish();
      }
    });
  }

  public stopSpeech(): void {
    this.speechToken++;
    if (this.currentAbort) {
      this.currentAbort.abort();
      this.currentAbort = null;
    }
    for (const src of this.activeSources) {
      try {
        src.onended = null;
        src.stop();
        src.disconnect();
      } catch {
        // ignore already stopped
      }
    }
    this.activeSources = [];

    if (this.currentHtmlAudio) {
      this.currentHtmlAudio.onended = null;
      this.currentHtmlAudio.onerror = null;
      this.currentHtmlAudio.pause();
      this.currentHtmlAudio.currentTime = 0;
      this.currentHtmlAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const resolvers = [...this.activeWaitResolvers];
    this.activeWaitResolvers = [];
    for (const r of resolvers) {
      r();
    }
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    peak = 0.18,
    endFreq?: number
  ): void {
    if (!this.sfxEnabled) return;
    this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return;

    const t = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + duration);
    }

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  public playDiceTick(): void {
    const f = 480 + Math.random() * 240;
    this.playTone(f, 0, 0.06, 'triangle', 0.14);
  }

  public playStepHop(stepNum: number): void {
    const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25];
    const base = scale[stepNum % scale.length];
    this.playTone(base * 0.85, 0, 0.11, 'sine', 0.2, base * 1.18);
  }

  public playCorrect(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, i * 0.075, 0.28, 'triangle', 0.22));
  }

  public playGentleTry(): void {
    this.playTone(440.0, 0, 0.16, 'sine', 0.16);
    this.playTone(392.0, 0.12, 0.24, 'sine', 0.16);
  }

  public playPlaneZoom(): void {
    this.playTone(320, 0, 0.45, 'sine', 0.18, 880);
    this.playTone(659.25, 0.35, 0.25, 'triangle', 0.18);
  }

  public playGoalFanfare(): void {
    const melody = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 659.25, t: 0.13, d: 0.14 },
      { f: 783.99, t: 0.26, d: 0.14 },
      { f: 1046.5, t: 0.4, d: 0.42 }
    ];
    for (const m of melody) {
      this.playTone(m.f, m.t, m.d, 'triangle', 0.24);
    }
  }
}
