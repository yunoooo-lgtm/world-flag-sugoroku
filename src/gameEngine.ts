import { ALL_COUNTRIES, COUNTRY_BY_CODE } from './countries';
import {
  AvatarDef,
  BoardTile,
  ChampCourseId,
  ChampProgress,
  CountryCollectionProgress,
  CountryData,
  CourseId,
  KenteiGradeId,
  KenteiGradeProgress,
  PlayerState,
  QuizQuestion,
  SaveCollectionState,
  TileKind
} from './types';

const STORAGE_KEY = 'world_flag_sugoroku_save_v1';

export const AVATARS: AvatarDef[] = [
  { id: 'rocket', name: 'ロケット', emoji: '🚀', color: '#ff6b6b' },
  { id: 'dino', name: 'きょうりゅう', emoji: '🦖', color: '#2ed573' },
  { id: 'panda', name: 'パンダ', emoji: '🐼', color: '#ffa502' },
  { id: 'plane', name: 'ひこうき', emoji: '✈️', color: '#1e90ff' },
  { id: 'car', name: 'スポーツカー', emoji: '🏎️', color: '#ff4757' },
  { id: 'dolphin', name: 'イルカ', emoji: '🐬', color: '#00d2d3' }
];

// 20マスの角丸ループ座標（画面いっぱいに大きく並んで重ならない時計回りトラック）
const TRACK_COORDS_20: Array<{ x: number; y: number }> = [
  // 上辺 (左 -> 右: 6マス)
  { x: 10, y: 14 },
  { x: 26, y: 14 },
  { x: 42, y: 14 },
  { x: 58, y: 14 },
  { x: 74, y: 14 },
  { x: 90, y: 14 },
  // 右辺 (上 -> 下: 4マス)
  { x: 90, y: 32 },
  { x: 90, y: 50 },
  { x: 90, y: 68 },
  { x: 90, y: 86 },
  // 下辺 (右 -> 左: 6マス)
  { x: 74, y: 86 },
  { x: 58, y: 86 },
  { x: 42, y: 86 },
  { x: 26, y: 86 },
  { x: 10, y: 86 },
  // 左辺 (下 -> 上: 5マス -> 計20マス)
  { x: 10, y: 71 },
  { x: 10, y: 57 },
  { x: 10, y: 43 },
  { x: 10, y: 28 },
  { x: 18, y: 20 } // ここは微調整せず綺麗な6+4+6+4=20に整列させる
];

// 綺麗な時計回り長方形 6(上) + 4(右) + 6(下) + 4(左) = 20マス！
const CLEAN_TRACK_20: Array<{ x: number; y: number }> = [
  { x: 9, y: 13 },
  { x: 25.4, y: 13 },
  { x: 41.8, y: 13 },
  { x: 58.2, y: 13 },
  { x: 74.6, y: 13 },
  { x: 91, y: 13 },

  { x: 91, y: 31 },
  { x: 91, y: 49 },
  { x: 91, y: 67 },
  { x: 91, y: 86 },

  { x: 74.6, y: 86 },
  { x: 58.2, y: 86 },
  { x: 41.8, y: 86 },
  { x: 25.4, y: 86 },
  { x: 9, y: 86 },

  { x: 9, y: 68 },
  { x: 9, y: 50 },
  { x: 9, y: 32 },
  { x: 17, y: 21 }, // 20マス目を入れず均等外周にするため下で計算
  { x: 9, y: 20 }
];

function getPerimeterCoords20(): Array<{ x: number; y: number }> {
  // 上6マス(0..5), 右4マス(6..9), 下6マス(10..15), 左4マス(16..19) -> 合計ぴったり20マス！
  return [
    // 上辺 6マス (x: 9 -> 91)
    { x: 9, y: 13 },
    { x: 25.4, y: 13 },
    { x: 41.8, y: 13 },
    { x: 58.2, y: 13 },
    { x: 74.6, y: 13 },
    { x: 91, y: 13 },
    // 右辺 4マス (y: 28 -> 73)
    { x: 91, y: 28 },
    { x: 91, y: 43 },
    { x: 91, y: 58 },
    { x: 91, y: 73 },
    // 下辺 6マス (x: 91 -> 9)
    { x: 91, y: 87 },
    { x: 74.6, y: 87 },
    { x: 58.2, y: 87 },
    { x: 41.8, y: 87 },
    { x: 25.4, y: 87 },
    { x: 9, y: 87 },
    // 左辺 4マス (y: 73 -> 28)
    { x: 9, y: 73 },
    { x: 9, y: 58 },
    { x: 9, y: 43 },
    { x: 9, y: 28 }
  ];
}

void TRACK_COORDS_20;
void CLEAN_TRACK_20;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class SugorokuEngine {
  public save: SaveCollectionState;
  public course: CourseId = 'world_mix';
  public tiles: BoardTile[] = [];
  public players: PlayerState[] = [];
  public currentPlayerIdx = 0;
  public goalTileIdx = 10;
  public targetGoalCount = 3; // 3回目的地ゴールで表彰式（その後も続行可）
  public totalGoalsThisMatch = 0;
  public newCountriesThisMatch = new Set<string>();
  private quizKindToggle = Math.random() < 0.5;

  constructor() {
    this.save = this.loadSave();
  }

  private loadSave(): SaveCollectionState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SaveCollectionState>;
        return {
          progress: parsed.progress || {},
          voiceEnabled: parsed.voiceEnabled ?? true,
          sfxEnabled: parsed.sfxEnabled ?? true,
          totalGoalsAllTime: parsed.totalGoalsAllTime || 0,
          kenteiGrades: parsed.kenteiGrades || {},
          champProgress: parsed.champProgress,
          champAutoNext: parsed.champAutoNext ?? true,
          champAutoVoice: parsed.champAutoVoice ?? true,
          writtenStyle: parsed.writtenStyle || 'kana_tiles'
        };
      }
    } catch {
      // ignore
    }
    return {
      progress: {},
      voiceEnabled: true,
      sfxEnabled: true,
      totalGoalsAllTime: 0,
      kenteiGrades: {},
      champAutoNext: true,
      champAutoVoice: true,
      writtenStyle: 'kana_tiles'
    };
  }

  public persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.save));
    } catch {
      // ignore
    }
  }

  public getCountryProgress(code: string): CountryCollectionProgress {
    return (
      this.save.progress[code] || {
        visited: false,
        capitalMastered: false,
        featureMastered: false
      }
    );
  }

  public getStarRank(code: string): number {
    const p = this.getCountryProgress(code);
    let stars = 0;
    if (p.visited) stars++;
    if (p.capitalMastered) stars++;
    if (p.featureMastered) stars++;
    return stars;
  }

  public getVisitedCount(): number {
    return Object.values(this.save.progress).filter((p) => p.visited).length;
  }

  public markCountryVisited(code: string, capitalOk = false, featureOk = false): boolean {
    const prev = this.getCountryProgress(code);
    const isFirstVisit = !prev.visited;
    this.save.progress[code] = {
      visited: true,
      capitalMastered: prev.capitalMastered || capitalOk,
      featureMastered: prev.featureMastered || featureOk
    };
    if (isFirstVisit) {
      this.newCountriesThisMatch.add(code);
    }
    this.persist();
    return isFirstVisit;
  }

  public getKenteiProgress(grade: KenteiGradeId): KenteiGradeProgress {
    const map = this.save.kenteiGrades || {};
    return (
      map[grade] || {
        passedMini: false,
        passedMock: false,
        bestMiniPct: 0,
        bestMockPct: 0
      }
    );
  }

  public recordKenteiResult(
    grade: KenteiGradeId,
    isOfficialMock: boolean,
    pct: number,
    passThresholdPct = 80
  ): boolean {
    if (!this.save.kenteiGrades) this.save.kenteiGrades = {};
    const prev = this.getKenteiProgress(grade);
    const passed = pct >= passThresholdPct;
    const isNewPass = isOfficialMock
      ? !prev.passedMock && passed
      : !prev.passedMini && passed;

    this.save.kenteiGrades[grade] = {
      passedMini: prev.passedMini || (!isOfficialMock && passed),
      passedMock: prev.passedMock || (isOfficialMock && passed),
      bestMiniPct: isOfficialMock ? prev.bestMiniPct : Math.max(prev.bestMiniPct, pct),
      bestMockPct: isOfficialMock ? Math.max(prev.bestMockPct, pct) : prev.bestMockPct
    };
    this.persist();
    return isNewPass;
  }

  public getChampProgress(): ChampProgress {
    return (
      this.save.champProgress || {
        bestScore30: 0,
        bestScore100: 0,
        bestScore300: 0,
        perfect30: false,
        perfect100: false,
        perfect300: false,
        bestCombo: 0
      }
    );
  }

  public recordChampResult(courseId: ChampCourseId, score: number, total: number, maxCombo: number): void {
    const prev = this.getChampProgress();
    const isPerfect = score >= total && total > 0;
    this.save.champProgress = {
      bestScore30: courseId === 'sprint30' ? Math.max(prev.bestScore30, score) : prev.bestScore30,
      bestScore100: courseId === 'half100' ? Math.max(prev.bestScore100, score) : prev.bestScore100,
      bestScore300: courseId === 'official300' ? Math.max(prev.bestScore300, score) : prev.bestScore300,
      perfect30: prev.perfect30 || (courseId === 'sprint30' && isPerfect),
      perfect100: prev.perfect100 || (courseId === 'half100' && isPerfect),
      perfect300: prev.perfect300 || (courseId === 'official300' && isPerfect),
      bestCombo: Math.max(prev.bestCombo, maxCombo)
    };
    this.persist();
  }

  /**
   * 全198か国の図鑑進捗＋国旗検定5級〜1級バッジ＋国旗選手権記録を別端末へ1タップで移せるURL用コードに書き出す
   */
  public exportSaveCode(): string {
    const countryBytes = Math.ceil(ALL_COUNTRIES.length / 2);
    const gradesOrder: KenteiGradeId[] = ['5', '4', '3', '2', '1'];
    const packedLen = 3 + countryBytes + gradesOrder.length + 6;
    const bytes = new Uint8Array(packedLen);
    bytes[0] = 3; // format version 3 (198 countries + 5 kentei grades + championship scores)
    const goals = Math.min(65535, Math.max(0, this.save.totalGoalsAllTime || 0));
    bytes[1] = (goals >> 8) & 0xff;
    bytes[2] = goals & 0xff;

    for (let i = 0; i < ALL_COUNTRIES.length; i++) {
      const p = this.getCountryProgress(ALL_COUNTRIES[i].code);
      const nib =
        (p.visited ? 1 : 0) |
        (p.capitalMastered ? 2 : 0) |
        (p.featureMastered ? 4 : 0);
      const byteIdx = 3 + (i >> 1);
      if ((i & 1) === 0) {
        bytes[byteIdx] |= nib << 4;
      } else {
        bytes[byteIdx] |= nib;
      }
    }

    gradesOrder.forEach((g, idx) => {
      const kp = this.getKenteiProgress(g);
      const best = Math.min(100, Math.max(kp.bestMiniPct, kp.bestMockPct));
      // bit7: passedMock, bit6: passedMini, bit0..5: Math.round(best / 2) (0..50)
      bytes[3 + countryBytes + idx] =
        (kp.passedMock ? 0x80 : 0) |
        (kp.passedMini ? 0x40 : 0) |
        (Math.round(best / 2) & 0x3f);
    });

    const cp = this.getChampProgress();
    const cBase = 3 + countryBytes + gradesOrder.length;
    bytes[cBase] = Math.min(30, cp.bestScore30);
    bytes[cBase + 1] = Math.min(100, cp.bestScore100);
    const s300 = Math.min(300, cp.bestScore300);
    bytes[cBase + 2] = (s300 >> 8) & 0xff;
    bytes[cBase + 3] = s300 & 0xff;
    const cmb = Math.min(300, cp.bestCombo);
    bytes[cBase + 4] = (cmb >> 8) & 0xff;
    bytes[cBase + 5] = cmb & 0xff;

    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  /**
   * 引き継ぎURLコードを現在の端末の図鑑・検定データと安全に合算（マージ）する（旧v1/新v2両対応）
   */
  public importAndMergeSaveCode(code: string): { ok: boolean; upgradedCount: number } {
    try {
      const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
      const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const bin = atob(padded);
      const countryBytes = Math.ceil(ALL_COUNTRIES.length / 2);
      const v1Len = 3 + countryBytes;
      const v2Len = v1Len + 5;
      const v3Len = v2Len + 6;
      const ver = bin.charCodeAt(0);
      if (
        (ver !== 1 || bin.length !== v1Len) &&
        (ver !== 2 || bin.length !== v2Len) &&
        (ver !== 3 || bin.length !== v3Len)
      ) {
        return { ok: false, upgradedCount: 0 };
      }

      const importedGoals = (bin.charCodeAt(1) << 8) | bin.charCodeAt(2);
      this.save.totalGoalsAllTime = Math.max(this.save.totalGoalsAllTime || 0, importedGoals);

      let upgradedCount = 0;
      for (let i = 0; i < ALL_COUNTRIES.length; i++) {
        const cCode = ALL_COUNTRIES[i].code;
        const byteVal = bin.charCodeAt(3 + (i >> 1));
        const nib = (i & 1) === 0 ? (byteVal >> 4) & 0x0f : byteVal & 0x0f;
        if (nib === 0) continue;

        const prev = this.getCountryProgress(cCode);
        const beforeRank = this.getStarRank(cCode);
        const merged: CountryCollectionProgress = {
          visited: prev.visited || Boolean(nib & 1),
          capitalMastered: prev.capitalMastered || Boolean(nib & 2),
          featureMastered: prev.featureMastered || Boolean(nib & 4)
        };
        this.save.progress[cCode] = merged;
        if (this.getStarRank(cCode) > beforeRank) {
          upgradedCount++;
        }
      }

      if (ver >= 2) {
        if (!this.save.kenteiGrades) this.save.kenteiGrades = {};
        const gradesOrder: KenteiGradeId[] = ['5', '4', '3', '2', '1'];
        gradesOrder.forEach((g, idx) => {
          const b = bin.charCodeAt(3 + countryBytes + idx);
          if (b === 0) return;
          const prev = this.getKenteiProgress(g);
          const pct = Math.min(100, (b & 0x3f) * 2);
          const passedMock = Boolean(b & 0x80);
          const passedMini = Boolean(b & 0x40);
          this.save.kenteiGrades![g] = {
            passedMini: prev.passedMini || passedMini,
            passedMock: prev.passedMock || passedMock,
            bestMiniPct: Math.max(prev.bestMiniPct, passedMini ? Math.max(80, pct) : pct),
            bestMockPct: Math.max(prev.bestMockPct, passedMock ? Math.max(80, pct) : 0)
          };
        });
      }

      if (ver === 3) {
        const cBase = 3 + countryBytes + 5;
        const s30 = bin.charCodeAt(cBase);
        const s100 = bin.charCodeAt(cBase + 1);
        const s300 = (bin.charCodeAt(cBase + 2) << 8) | bin.charCodeAt(cBase + 3);
        const cmb = (bin.charCodeAt(cBase + 4) << 8) | bin.charCodeAt(cBase + 5);
        const prev = this.getChampProgress();
        this.save.champProgress = {
          bestScore30: Math.max(prev.bestScore30, s30),
          bestScore100: Math.max(prev.bestScore100, s100),
          bestScore300: Math.max(prev.bestScore300, s300),
          perfect30: prev.perfect30 || s30 >= 30,
          perfect100: prev.perfect100 || s100 >= 100,
          perfect300: prev.perfect300 || s300 >= 300,
          bestCombo: Math.max(prev.bestCombo, cmb)
        };
      }

      this.persist();
      return { ok: true, upgradedCount };
    } catch {
      return { ok: false, upgradedCount: 0 };
    }
  }

  /**
   * 新しいすごろくマッチを開始する
   */
  public startMatch(
    course: CourseId,
    playerCount: 1 | 2,
    p1Avatar: AvatarDef,
    p2Avatar: AvatarDef,
    goalLimit = 3
  ): void {
    this.course = course;
    this.targetGoalCount = goalLimit;
    this.totalGoalsThisMatch = 0;
    this.currentPlayerIdx = 0;
    this.newCountriesThisMatch.clear();

    this.players = [
      {
        id: 0,
        name: playerCount === 1 ? 'たびびと' : '1P（おこさま）',
        avatar: p1Avatar,
        pos: 0,
        stars: 0,
        capitalCorrect: 0,
        featureCorrect: 0,
        goalsReached: 0
      }
    ];

    if (playerCount === 2) {
      this.players.push({
        id: 1,
        name: '2P（おうちの人）',
        avatar: p2Avatar,
        pos: 0,
        stars: 0,
        capitalCorrect: 0,
        featureCorrect: 0,
        goalsReached: 0
      });
    }

    // コースの対象国プールを取得し、まだ★3コンプリートしていない国・未発見の国を優先選出
    const pool =
      course === 'world_mix'
        ? ALL_COUNTRIES
        : ALL_COUNTRIES.filter((c) => c.region === course);

    const unvisited = shuffle(pool.filter((c) => !this.getCountryProgress(c.code).visited));
    const incomplete = shuffle(
      pool.filter(
        (c) =>
          this.getCountryProgress(c.code).visited && this.getStarRank(c.code) < 3
      )
    );
    const completed = shuffle(pool.filter((c) => this.getStarRank(c.code) >= 3));

    const prioritized = [...unvisited, ...incomplete, ...completed];

    // 北中米・カリブコース（または初回ミックス）ではアンティグア・バーブーダが優先登場するように嬉しい配慮
    const ag = COUNTRY_BY_CODE['ag'];
    if (
      ag &&
      (course === 'north_america' || (course === 'world_mix' && !this.getCountryProgress('ag').visited))
    ) {
      const idx = prioritized.findIndex((c) => c.code === 'ag');
      if (idx >= 0) {
        prioritized.splice(idx, 1);
        prioritized.splice(2, 0, ag); // 3番マス（通常の国マス）に配置して首都・特徴クイズを楽しめるようにする
      }
    }

    const selected20 = prioritized.slice(0, 20);
    const coords = getPerimeterCoords20();

    // 20マスの役割配置：基本は国マス、4・14番目が飛行機ワープ、8・17番目が国旗博士ズーム、11番目が動物ダッシュ
    const specialKinds: Record<number, TileKind> = {
      4: 'plane_warp',
      8: 'flag_master',
      11: 'animal_dash',
      14: 'plane_warp',
      17: 'flag_master'
    };

    this.tiles = selected20.map((country, idx) => ({
      index: idx,
      kind: specialKinds[idx] || 'country',
      country,
      xPct: coords[idx].x,
      yPct: coords[idx].y
    }));

    // スタートマス(0番目)の国は最初に出会った国として図鑑登録
    this.markCountryVisited(this.tiles[0].country.code);

    this.pickNextGoalTile(0);
  }

  public pickNextGoalTile(avoidPos: number): void {
    // 現在地から6〜15マス先の「国マス」を次の目的地にする
    const candidates: number[] = [];
    for (let step = 6; step <= 15; step++) {
      const idx = (avoidPos + step) % this.tiles.length;
      if (this.tiles[idx].kind === 'country') {
        candidates.push(idx);
      }
    }
    this.goalTileIdx =
      candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : (avoidPos + 10) % this.tiles.length;
  }

  public getCurrentPlayer(): PlayerState {
    return this.players[this.currentPlayerIdx];
  }

  public advanceTurn(): void {
    this.currentPlayerIdx = (this.currentPlayerIdx + 1) % this.players.length;
  }

  /**
   * 国マスに止まったときのクイズ：
   * 初見の国でも「首都クイズ」と「どんな国（特徴）クイズ」が交互に出題され、
   * 片方だけクリア済みの国では未クリアのもう片方を優先出題して★3コンプリートを助ける
   */
  public createCountryQuiz(country: CountryData): QuizQuestion {
    const prog = this.getCountryProgress(country.code);
    let askCapital: boolean;
    if (prog.capitalMastered && !prog.featureMastered) {
      askCapital = false;
    } else if (!prog.capitalMastered && prog.featureMastered) {
      askCapital = true;
    } else {
      this.quizKindToggle = !this.quizKindToggle;
      askCapital = this.quizKindToggle;
    }

    const distractors = shuffle(
      ALL_COUNTRIES.filter((c) => c.code !== country.code && c.capital !== country.capital)
    ).slice(0, 2);

    if (askCapital) {
      const options = shuffle([country, ...distractors]).map((c) => ({
        id: c.code,
        label: c.capital,
        isCorrect: c.code === country.code
      }));

      return {
        kind: 'capital',
        targetCountry: country,
        promptText: `「${country.name}」の しゅと は どこかな？`,
        speechPrompt: [
          `${country.speechName}に とうちゃく！`,
          'このくにの しゅとは どこかな？'
        ],
        choices: options,
        rewardStars: 2
      };
    } else {
      const options = shuffle([country, ...distractors]).map((c) => ({
        id: c.code,
        label: c.feature,
        icon: c.icon,
        isCorrect: c.code === country.code
      }));

      return {
        kind: 'feature',
        targetCountry: country,
        promptText: `「${country.name}」で ゆうめいな ものは どれかな？`,
        speechPrompt: `${country.speechName}で ゆうめいな ものは どれかな？`,
        choices: options,
        rewardStars: 2
      };
    }
  }

  /**
   * ひこうきワープマス：「首都が〇〇の国旗を選ぼう！」（国旗知識と首都を直結させるクイズ）
   */
  public createPlaneWarpQuiz(currentPos: number): QuizQuestion {
    // ボード上の現在地以外の国マスから3つ選ぶ
    const otherTiles = shuffle(
      this.tiles.filter((t, idx) => idx !== currentPos && t.kind === 'country')
    ).slice(0, 3);

    const targetTile = otherTiles[0];
    const target = targetTile.country;

    const choices = shuffle(otherTiles).map((t) => ({
      id: t.country.code,
      label: t.country.name,
      flagCode: t.country.code,
      isCorrect: t.country.code === target.code
    }));

    return {
      kind: 'plane_warp',
      targetCountry: target,
      promptText: `✈️ ひこうきチャンス！ しゅとが「${target.capital}」の くにへ ひとっとび！ どの こっき かな？`,
      speechPrompt: [
        'ひこうきチャンス！',
        `しゅとが ${target.capital} の くには どの こっき かな？`,
        'あたると そこまで ひとっとび できるよ！'
      ],
      choices,
      rewardStars: 2,
      warpTileIndex: targetTile.index
    };
  }

  /**
   * こっきはかせボーナスマス：国旗の一部分ズームアップを見てどこの国か当てる（正解でもう1回サイコロ！）
   */
  public createFlagZoomQuiz(country: CountryData): QuizQuestion {
    const distractors = shuffle(
      ALL_COUNTRIES.filter((c) => c.code !== country.code)
    ).slice(0, 2);

    const choices = shuffle([country, ...distractors]).map((c) => ({
      id: c.code,
      label: c.name,
      subLabel: `しゅと：${c.capital}`,
      isCorrect: c.code === country.code
    }));

    return {
      kind: 'flag_zoom',
      targetCountry: country,
      promptText: `🔍 こっきはかせボーナス！ この「おおきく アップになった こっき」は どこの くに？`,
      speechPrompt: `こっきはかせ ボーナス！ おおきく アップになった この こっきは どこの くにかな？ あたると もういっかい サイコロが ふれるよ！`,
      choices,
      rewardStars: 2
    };
  }
}
