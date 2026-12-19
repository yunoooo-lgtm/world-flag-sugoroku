import {
  buildChampionshipQuestions,
  CHAMP_COURSES,
  CHAMP_DRILL_CATEGORIES,
  rebuildChampRevengeQuestions
} from './champEngine';
import { ALL_COUNTRIES, COUNTRY_BY_CODE, COURSE_LABELS } from './countries';
import { AVATARS, SugorokuEngine } from './gameEngine';
import { LOOKALIKE_GROUPS, MOTIF_CATEGORIES, MotifCategoryId } from './kenteiEncyclopedia';
import {
  buildKenteiDrillQuestions,
  buildKenteiExamQuestions,
  KENTEI_DRILLS,
  KENTEI_GRADES,
  KenteiRuntimeQuestion
} from './kenteiEngine';
import { KidSoundEngine } from './sound';
import {
  AvatarDef,
  BoardTile,
  ChampCategoryId,
  ChampCourseId,
  CountryData,
  CourseId,
  KenteiDrillId,
  KenteiGradeId,
  QuizQuestion,
  RegionId,
  WrittenAnswerStyle
} from './types';
import { renderMiniWorldMapHtml } from './worldMapSvg';

// 7列×5行グリッドの外周20マス時計回り配置 (row 1..5, col 1..7)
const GRID_POS_20: Array<{ col: number; row: number }> = [
  { col: 1, row: 1 },
  { col: 2, row: 1 },
  { col: 3, row: 1 },
  { col: 4, row: 1 },
  { col: 5, row: 1 },
  { col: 6, row: 1 },
  { col: 7, row: 1 },
  { col: 7, row: 2 },
  { col: 7, row: 3 },
  { col: 7, row: 4 },
  { col: 7, row: 5 },
  { col: 6, row: 5 },
  { col: 5, row: 5 },
  { col: 4, row: 5 },
  { col: 3, row: 5 },
  { col: 2, row: 5 },
  { col: 1, row: 5 },
  { col: 1, row: 4 },
  { col: 1, row: 3 },
  { col: 1, row: 2 }
];

type ScreenId =
  | 'screen-home'
  | 'screen-setup'
  | 'screen-board'
  | 'screen-kentei-menu'
  | 'screen-champ-menu'
  | 'screen-kentei-play'
  | 'screen-kentei-result';

type DexViewMode = 'region' | 'motif' | 'lookalike';

type KenteiExamMode = 'mini10' | 'half30' | 'official';

interface KenteiSessionState {
  mode: 'grade' | 'drill' | 'champ';
  grade?: KenteiGradeId;
  drillId?: KenteiDrillId;
  champCourseId?: ChampCourseId;
  champCategory?: ChampCategoryId;
  isRevenge?: boolean;
  startedAtMs: number;
  currentCombo: number;
  maxCombo: number;
  champCatStats: Record<string, { total: number; correct: number }>;
  isOfficialMock: boolean;
  allowHints: boolean;
  passRate: number;
  remainingSec: number | null;
  timedOut: boolean;
  titleLabel: string;
  questions: KenteiRuntimeQuestion[];
  currentIndex: number;
  correctCount: number;
  choiceTotal: number;
  choiceCorrect: number;
  writtenTotal: number;
  writtenCorrect: number;
  missed: KenteiRuntimeQuestion[];
  answeredCurrent: boolean;
  // もじパネル入力中の状態（選ばれた tilePool の id リスト）
  pickedTileIds: number[];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function starString(rank: number): string {
  return '★'.repeat(rank) + '☆'.repeat(Math.max(0, 3 - rank));
}

function countryExplainSpeech(c: CountryData): string {
  return `${c.speechName}の しゅとは、${c.capital}！ ${c.fact}`;
}

class FlagSugorokuApp {
  private engine = new SugorokuEngine();
  private sound = new KidSoundEngine();

  private playerCount: 1 | 2 = 1;
  private p1Avatar: AvatarDef = AVATARS[0];
  private p2Avatar: AvatarDef = AVATARS[2];

  private isRolling = false;
  private activeQuiz: QuizQuestion | null = null;
  private extraTurnGranted = false;
  private practiceQuizFromDex = false;

  // 図鑑モード＆フィルター状態
  private dexMode: DexViewMode = 'region';
  private dexFilter: 'all' | RegionId = 'all';
  private dexMotifId: MotifCategoryId = 'sun';
  private dexPeekAll = false;
  private activeDetailCountry: CountryData | null = null;

  // 国旗検定＆国旗選手権モード状態
  private kenteiExamMode: KenteiExamMode = 'mini10';
  private writtenStyle: WrittenAnswerStyle = 'kana_tiles';
  private champAutoNext = true;
  private champAutoVoice = true;
  private kenteiSession: KenteiSessionState | null = null;
  private kenteiTimerId: number | null = null;
  private autoNextTimeoutId: number | null = null;

  constructor() {
    this.sound.voiceEnabled = this.engine.save.voiceEnabled;
    this.sound.sfxEnabled = this.engine.save.sfxEnabled;
    this.writtenStyle = this.engine.save.writtenStyle || 'kana_tiles';
    this.champAutoNext = this.engine.save.champAutoNext ?? true;
    this.champAutoVoice = this.engine.save.champAutoVoice ?? true;

    this.checkIncomingSaveHash();
    this.bindHeaderEvents();
    this.initHomeScreen();
    this.initSetupScreen();
    this.bindBoardEvents();
    this.initKenteiScreens();
    this.initChampScreen();
    this.bindModalEvents();
    this.updateDexCounter();
    this.renderHomeBadgeShelf();
  }

  private clearAutoNextTimer(): void {
    if (this.autoNextTimeoutId !== null) {
      window.clearTimeout(this.autoNextTimeoutId);
      this.autoNextTimeoutId = null;
    }
  }

  private switchScreen(target: ScreenId): void {
    this.clearAutoNextTimer();
    if (target !== 'screen-kentei-play') {
      this.stopKenteiTimer();
    }
    const allScreens: ScreenId[] = [
      'screen-home',
      'screen-setup',
      'screen-board',
      'screen-kentei-menu',
      'screen-champ-menu',
      'screen-kentei-play',
      'screen-kentei-result'
    ];
    for (const sid of allScreens) {
      document.getElementById(sid)!.classList.toggle('hidden', sid !== target);
    }

    document.getElementById('btn-back-home')!.classList.toggle('hidden', target === 'screen-home');
    document.getElementById('btn-back-title')!.classList.toggle('hidden', target !== 'screen-board');

    if (target === 'screen-home') {
      this.renderHomeBadgeShelf();
    } else if (target === 'screen-kentei-menu') {
      this.renderKenteiMenuCards();
    } else if (target === 'screen-champ-menu') {
      this.renderChampMenu();
    }
    this.updateDexCounter();
  }

  /**
   * 別端末から共有された #save=... 付きURLで開かれた場合、図鑑＆検定バッジを自動合算して引き継ぐ
   */
  private checkIncomingSaveHash(): void {
    const hash = window.location.hash || '';
    const m = hash.match(/[#&]save=([A-Za-z0-9_-]+)/);
    if (!m) return;

    const res = this.engine.importAndMergeSaveCode(m[1]);
    history.replaceState(null, '', window.location.pathname + window.location.search);
    if (res.ok) {
      setTimeout(() => {
        this.renderHomeBadgeShelf();
        this.openDexModal('region');
        const sub = document.getElementById('dex-subtitle');
        if (sub) {
          sub.textContent = `🎉 ずかん＆けんていデータを ひきつぎました！（あつめた くに：${this.engine.getVisitedCount()} / ${ALL_COUNTRIES.length}）`;
        }
      }, 150);
    }
  }

  private bindHeaderEvents(): void {
    const voiceBtn = document.getElementById('btn-toggle-voice')!;
    const syncVoiceBtn = () => {
      const label = this.sound.activeVoiceName === 'きりたん' ? 'きりたん' : 'こえ';
      voiceBtn.textContent = this.sound.voiceEnabled ? `🔊 ${label} ON` : `🔇 ${label} OFF`;
      voiceBtn.classList.toggle('active', this.sound.voiceEnabled);
    };
    this.sound.onVoiceEngineDetected = () => syncVoiceBtn();
    syncVoiceBtn();

    voiceBtn.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.voiceEnabled = !this.sound.voiceEnabled;
      this.engine.save.voiceEnabled = this.sound.voiceEnabled;
      this.engine.persist();
      if (!this.sound.voiceEnabled) {
        this.sound.stopSpeech();
      } else {
        void this.sound.detectVoiceBackend().then(() => {
          syncVoiceBtn();
          this.sound.speak('こえの よみあげを オンに したよ！');
        });
      }
      syncVoiceBtn();
    });

    document.getElementById('btn-back-home')!.addEventListener('click', () => {
      this.sound.stopSpeech();
      this.switchScreen('screen-home');
    });

    document.getElementById('btn-back-title')!.addEventListener('click', () => {
      this.sound.stopSpeech();
      this.switchScreen('screen-setup');
    });

    document.getElementById('btn-open-dex')!.addEventListener('click', () => {
      this.sound.unlock();
      this.openDexModal();
    });
  }

  private updateDexCounter(): void {
    const cnt = this.engine.getVisitedCount();
    document.getElementById('lbl-dex-count')!.textContent = `${cnt} / ${ALL_COUNTRIES.length}`;
  }

  // ===== ⓪ 新ホーム画面 =====

  private initHomeScreen(): void {
    document.getElementById('btn-go-sugoroku')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playStepHop(1);
      this.switchScreen('screen-setup');
    });

    document.getElementById('btn-go-champ')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playStepHop(4);
      this.switchScreen('screen-champ-menu');
    });

    document.getElementById('btn-go-kentei')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playStepHop(3);
      this.switchScreen('screen-kentei-menu');
    });

    document.getElementById('btn-go-dex-home')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playStepHop(5);
      this.openDexModal('motif');
    });
  }

  private renderHomeBadgeShelf(): void {
    const shelf = document.getElementById('home-badge-shelf')!;
    shelf.innerHTML = '';

    const cp = this.engine.getChampProgress();
    const hasChampRecord = cp.bestScore30 > 0 || cp.bestScore100 > 0 || cp.bestScore300 > 0;
    const champPill = document.createElement('div');
    champPill.className = `grade-medal-pill ${hasChampRecord ? 'earned' : ''}`;
    if (cp.perfect300) {
      champPill.textContent = '👑 国旗選手権 300/300 満点王者！';
    } else if (cp.bestScore300 > 0) {
      champPill.textContent = `🏆 国旗選手権 ${cp.bestScore300} / 300点`;
    } else if (cp.bestScore100 > 0) {
      champPill.textContent = `🏆 選手権100問 ${cp.bestScore100} / 100点`;
    } else if (cp.bestScore30 > 0) {
      champPill.textContent = `🏆 選手権30問 ${cp.bestScore30} / 30点`;
    } else {
      champPill.textContent = '🏆 国旗選手権 300点チャレンジ前';
    }
    shelf.appendChild(champPill);

    for (const g of KENTEI_GRADES) {
      const prog = this.engine.getKenteiProgress(g.id);
      const earned = prog.passedMini || prog.passedMock;
      const pill = document.createElement('div');
      pill.className = `grade-medal-pill ${earned ? 'earned' : ''}`;
      const crown = prog.passedMock ? '🏆' : prog.passedMini ? '🏅' : '⚪';
      pill.textContent = `${crown} ${g.id}きゅう ${earned ? 'ごうかく！' : 'チャレンジ前'}`;
      shelf.appendChild(pill);
    }
  }

  // ===== ① すごろくセットアップ画面 =====

  private initSetupScreen(): void {
    const p1Btn = document.getElementById('btn-p1-mode')!;
    const p2Btn = document.getElementById('btn-p2-mode')!;
    const p2Wrap = document.getElementById('p2-avatar-wrap')!;

    p1Btn.addEventListener('click', () => {
      this.sound.unlock();
      this.playerCount = 1;
      p1Btn.classList.add('active');
      p2Btn.classList.remove('active');
      p2Wrap.classList.add('hidden');
    });

    p2Btn.addEventListener('click', () => {
      this.sound.unlock();
      this.playerCount = 2;
      p2Btn.classList.add('active');
      p1Btn.classList.remove('active');
      p2Wrap.classList.remove('hidden');
    });

    this.renderAvatarPickers();
    this.renderCourseButtons();
  }

  private renderAvatarPickers(): void {
    const p1Row = document.getElementById('p1-avatars')!;
    const p2Row = document.getElementById('p2-avatars')!;
    p1Row.innerHTML = '';
    p2Row.innerHTML = '';

    for (const av of AVATARS) {
      const b1 = document.createElement('button');
      b1.type = 'button';
      b1.className = `avatar-btn ${this.p1Avatar.id === av.id ? 'selected' : ''}`;
      b1.textContent = av.emoji;
      b1.title = av.name;
      b1.addEventListener('click', () => {
        this.sound.unlock();
        this.p1Avatar = av;
        this.sound.playStepHop(1);
        this.renderAvatarPickers();
      });
      p1Row.appendChild(b1);

      const b2 = document.createElement('button');
      b2.type = 'button';
      b2.className = `avatar-btn ${this.p2Avatar.id === av.id ? 'selected' : ''}`;
      b2.textContent = av.emoji;
      b2.title = av.name;
      b2.addEventListener('click', () => {
        this.sound.unlock();
        this.p2Avatar = av;
        this.sound.playStepHop(2);
        this.renderAvatarPickers();
      });
      p2Row.appendChild(b2);
    }
  }

  private renderCourseButtons(): void {
    const list = document.getElementById('course-list')!;
    list.innerHTML = '';

    const courses: CourseId[] = [
      'world_mix',
      'north_america',
      'asia',
      'europe',
      'africa',
      'south_oceania'
    ];

    for (const cid of courses) {
      const info = COURSE_LABELS[cid];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'course-btn';
      btn.style.background = info.themeBg;
      btn.innerHTML = `
        <span class="course-icon">${info.icon}</span>
        <div>
          <div class="course-title">${info.title}</div>
          <div class="course-sub">${info.subtitle}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.startNewBoardGame(cid);
      });
      list.appendChild(btn);
    }
  }

  // ===== ② すごろくボード画面 =====

  private startNewBoardGame(course: CourseId): void {
    if (this.playerCount === 2 && this.p1Avatar.id === this.p2Avatar.id) {
      this.p2Avatar = AVATARS.find((a) => a.id !== this.p1Avatar.id) || AVATARS[1];
    }

    this.engine.startMatch(course, this.playerCount, this.p1Avatar, this.p2Avatar, 3);
    this.isRolling = false;

    this.switchScreen('screen-board');
    this.renderBoard();
    this.preloadBoardVoices();

    const goalCountry = this.engine.tiles[this.engine.goalTileIdx].country;
    this.sound.playGoalFanfare();
    this.sound.speak([
      'しゅっぱつ しんこう！',
      `さいしょの もくてきちは、${goalCountry.speechName} だよ！`,
      'サイコロを ふろう！'
    ]);
  }

  private preloadBoardVoices(): void {
    const phrases: string[] = [];
    for (const tile of this.engine.tiles) {
      const c = tile.country;
      phrases.push(
        `${c.speechName} の マスだよ！`,
        `${c.speechName}に とうちゃく！`,
        `${c.speechName}で ゆうめいな ものは どれかな？`,
        `しゅとが ${c.capital} の くには どの こっき かな？`
      );
    }
    this.sound.preload(phrases);
  }

  private renderBoard(): void {
    const layer = document.getElementById('tiles-layer')!;
    layer.innerHTML = '';

    for (let i = 0; i < this.engine.tiles.length; i++) {
      const tile = this.engine.tiles[i];
      const pos = GRID_POS_20[i];
      const isGoal = i === this.engine.goalTileIdx;
      const rank = this.engine.getStarRank(tile.country.code);

      const div = document.createElement('div');
      const kindCls =
        tile.kind === 'plane_warp'
          ? 'special-plane'
          : tile.kind === 'flag_master'
            ? 'special-flag'
            : tile.kind === 'animal_dash'
              ? 'special-animal'
              : '';
      div.className = `board-tile ${kindCls} ${isGoal ? 'is-goal' : ''}`;
      div.style.gridColumn = String(pos.col);
      div.style.gridRow = String(pos.row);

      const specialIcon =
        tile.kind === 'plane_warp'
          ? '✈️'
          : tile.kind === 'flag_master'
            ? '🔍'
            : tile.kind === 'animal_dash'
              ? '🐾'
              : '';

      const tileLabel =
        tile.kind === 'plane_warp'
          ? 'ひこうきワープ'
          : tile.kind === 'flag_master'
            ? 'こっきはかせ'
            : tile.kind === 'animal_dash'
              ? 'どうぶつダッシュ'
              : tile.country.name;

      div.innerHTML = `
        ${isGoal ? '<div class="goal-crown-pin">🏁 もくてきち！</div>' : ''}
        <span class="tile-num">${i + 1}</span>
        <span class="tile-stars">${rank > 0 ? '★'.repeat(rank) : ''}</span>
        <div class="tile-flag-box">
          <img src="./flags/${tile.country.code}.svg" alt="${tile.country.name}" />
        </div>
        ${specialIcon ? `<span class="tile-special-badge">${specialIcon}</span>` : ''}
        <div class="tile-name">${tileLabel}</div>
        <div class="tokens-holder" data-token-slot="${i}"></div>
      `;

      div.addEventListener('click', () => {
        if (this.isRolling) return;
        this.sound.unlock();
        if (tile.kind === 'country') {
          this.sound.speak(`${tile.country.speechName} の マスだよ！`);
        } else {
          this.sound.speak(`${tileLabel} の マスだよ！`);
        }
      });

      layer.appendChild(div);
    }

    for (const p of this.engine.players) {
      const slot = layer.querySelector(`[data-token-slot="${p.pos}"]`);
      if (slot) {
        const tok = document.createElement('div');
        tok.className = 'player-token';
        tok.style.borderColor = p.avatar.color;
        tok.textContent = p.avatar.emoji;
        slot.appendChild(tok);
      }
    }

    const goalCountry = this.engine.tiles[this.engine.goalTileIdx].country;
    (document.getElementById('goal-flag-img') as HTMLImageElement).src = `./flags/${goalCountry.code}.svg`;
    document.getElementById('goal-country-name')!.textContent = goalCountry.name;
    document.getElementById('lbl-goal-progress')!.textContent = `${Math.min(
      this.engine.totalGoalsThisMatch + 1,
      this.engine.targetGoalCount
    )} / ${this.engine.targetGoalCount}`;

    const pBar = document.getElementById('players-bar')!;
    pBar.innerHTML = '';
    this.engine.players.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = `player-score-card ${idx === this.engine.currentPlayerIdx ? 'active-turn' : ''}`;
      card.innerHTML = `
        <span class="p-avatar">${p.avatar.emoji}</span>
        <div>
          <div class="p-name">${p.name}</div>
          <div class="p-stars">⭐ ${p.stars}</div>
        </div>
      `;
      pBar.appendChild(card);
    });

    const cur = this.engine.getCurrentPlayer();
    document.getElementById('turn-indicator')!.textContent =
      this.engine.players.length === 1
        ? `${cur.avatar.emoji} サイコロを タッチしよう！`
        : `${cur.avatar.emoji} ${cur.name} の ばん！`;

    (document.getElementById('btn-roll-dice') as HTMLButtonElement).disabled = this.isRolling;
  }

  private bindBoardEvents(): void {
    document.getElementById('btn-roll-dice')!.addEventListener('click', () => {
      if (this.isRolling) return;
      this.sound.unlock();
      void this.handleRollDice();
    });
  }

  private async handleRollDice(): Promise<void> {
    this.isRolling = true;
    this.extraTurnGranted = false;
    const diceBtn = document.getElementById('btn-roll-dice') as HTMLButtonElement;
    const diceFace = document.getElementById('dice-face')!;
    diceBtn.disabled = true;

    for (let i = 0; i < 9; i++) {
      diceFace.textContent = String(1 + Math.floor(Math.random() * 6));
      this.sound.playDiceTick();
      await sleep(65);
    }

    const roll = 1 + Math.floor(Math.random() * 6);
    diceFace.textContent = String(roll);
    this.sound.playCorrect();
    await sleep(320);

    await this.movePlayerSteps(roll);
  }

  private async movePlayerSteps(steps: number): Promise<void> {
    const player = this.engine.getCurrentPlayer();
    let passedGoal = false;

    for (let s = 1; s <= steps; s++) {
      player.pos = (player.pos + 1) % this.engine.tiles.length;
      this.sound.playStepHop(s);
      this.renderBoard();

      const currentTile = this.engine.tiles[player.pos];
      this.engine.markCountryVisited(currentTile.country.code);
      this.updateDexCounter();

      if (player.pos === this.engine.goalTileIdx && !passedGoal) {
        passedGoal = true;
        const isExactStop = s === steps;
        const bonus = isExactStop ? 5 : 3;
        player.stars += bonus;
        player.goalsReached++;
        this.engine.totalGoalsThisMatch++;
        this.engine.save.totalGoalsAllTime++;
        this.engine.persist();

        this.sound.playGoalFanfare();
        await this.showTravelToast(
          isExactStop
            ? `🎉 ぴったり ゴール！！ スター +${bonus}⭐`
            : `🏁 もくてきち ゴール！！ スター +${bonus}⭐`,
          1350
        );
        this.engine.pickNextGoalTile(player.pos);
        this.renderBoard();
      } else if (s < steps && s === Math.ceil(steps / 2) && Math.random() < 0.35) {
        player.stars += 1;
        await this.showTravelToast(
          `${currentTile.country.icon} ${currentTile.country.name}を つうか！ おみやげ +1⭐`,
          950
        );
        this.renderBoard();
      } else {
        await sleep(260);
      }
    }

    const landedTile = this.engine.tiles[player.pos];
    await this.triggerTileEvent(landedTile);
  }

  private async showTravelToast(msg: string, durationMs: number): Promise<void> {
    const toast = document.getElementById('travel-toast')!;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    await sleep(durationMs);
    toast.classList.add('hidden');
  }

  private async triggerTileEvent(tile: BoardTile): Promise<void> {
    const player = this.engine.getCurrentPlayer();

    if (tile.kind === 'animal_dash') {
      const jump = 2 + Math.floor(Math.random() * 2);
      player.stars += 2;
      this.engine.markCountryVisited(tile.country.code, false, true);
      this.updateDexCounter();
      this.sound.playPlaneZoom();
      this.sound.speak(`どうぶつダッシュ！ げんきに もう ${jump}マス すすむよ！`);
      await this.showTravelToast(
        `🐾 どうぶつダッシュ！ もう ${jump}マス すすむよ！（+2⭐）`,
        1500
      );
      await this.movePlayerSteps(jump);
      return;
    }

    if (tile.kind === 'plane_warp') {
      const q = this.engine.createPlaneWarpQuiz(player.pos);
      this.openQuizModal(q, false);
      return;
    }

    if (tile.kind === 'flag_master') {
      const q = this.engine.createFlagZoomQuiz(tile.country);
      this.openQuizModal(q, false);
      return;
    }

    const q = this.engine.createCountryQuiz(tile.country);
    this.openQuizModal(q, false);
  }

  // ===== ⑦・⑧・⑨ こっきけんてい（5級〜1級 ＆ モチーフ特訓ドリル） =====

  private initKenteiScreens(): void {
    // 出題数ピル切替 (10 / 30 / 50)
    const countBtns = document.querySelectorAll<HTMLButtonElement>('#kentei-count-group .kpill-btn');
    countBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.kenteiExamMode = (btn.dataset.kmode as KenteiExamMode) || 'mini10';
        countBtns.forEach((b) => b.classList.toggle('active', b === btn));
        this.renderKenteiMenuCards();
      });
    });

    // 記述回答スタイル切替 (kana_tiles / oral_parent)
    const styleBtns = document.querySelectorAll<HTMLButtonElement>('#kentei-style-group .kpill-btn');
    const syncStylePills = () => {
      styleBtns.forEach((b) =>
        b.classList.toggle('active', b.dataset.wstyle === this.writtenStyle)
      );
    };
    syncStylePills();

    styleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.writtenStyle = (btn.dataset.wstyle as WrittenAnswerStyle) || 'kana_tiles';
        this.engine.save.writtenStyle = this.writtenStyle;
        this.engine.persist();
        syncStylePills();
      });
    });

    // 検定メニューから国旗選手権ロビーへ移動
    document.getElementById('btn-kentei-to-champ')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playStepHop(4);
      this.switchScreen('screen-champ-menu');
    });

    // プレイ画面のイベント
    document.getElementById('btn-kentei-quit')!.addEventListener('click', () => {
      this.clearAutoNextTimer();
      this.sound.stopSpeech();
      if (this.kenteiSession?.mode === 'champ') {
        this.switchScreen('screen-champ-menu');
      } else {
        this.switchScreen('screen-kentei-menu');
      }
    });

    // 国旗選手権プレイ中の「🔊 よみあげ：ON/OFF」ワンタッチ切替（OFFにした瞬間に再生中の声も即停止）
    document.getElementById('btn-champ-toggle-voice')!.addEventListener('click', () => {
      this.sound.unlock();
      this.champAutoVoice = !this.champAutoVoice;
      this.engine.save.champAutoVoice = this.champAutoVoice;
      this.engine.persist();
      this.syncChampAutoUI();
      if (!this.champAutoVoice) {
        this.sound.stopSpeech();
      } else {
        const q = this.getCurrentKenteiQuestion();
        if (q && this.kenteiSession && !this.kenteiSession.answeredCurrent) {
          this.sound.speak(q.speechQuestion);
        }
      }
    });

    // 国旗選手権プレイ中の「⚡ 自動つぎへ」ワンタッチ切替
    document.getElementById('btn-champ-toggle-auto')!.addEventListener('click', () => {
      this.sound.unlock();
      this.champAutoNext = !this.champAutoNext;
      this.engine.save.champAutoNext = this.champAutoNext;
      this.engine.persist();
      this.syncChampAutoUI();
      if (!this.champAutoNext && this.kenteiSession?.answeredCurrent) {
        this.clearAutoNextTimer();
        document.getElementById('kentei-feedback-box')!.classList.remove('hidden');
      }
    });

    document.getElementById('btn-kentei-speak')!.addEventListener('click', () => {
      const q = this.getCurrentKenteiQuestion();
      if (q) this.sound.speak(q.speechQuestion);
    });

    document.getElementById('btn-kentei-stop-speak')!.addEventListener('click', () => {
      this.sound.stopSpeech();
    });

    // ヒントボタン（押すと隠れていた国旗を表示！）
    document.getElementById('btn-kentei-hint')!.addEventListener('click', () => {
      const q = this.getCurrentKenteiQuestion();
      if (!q || !q.hintFlagCode) return;
      this.sound.unlock();
      this.sound.playStepHop(4);
      document.getElementById('btn-kentei-hint')!.classList.add('hidden');
      const flagWrap = document.getElementById('kentei-flag-wrap')!;
      const flagImg = document.getElementById('kentei-flag-img') as HTMLImageElement;
      flagImg.src = `./flags/${q.hintFlagCode}.svg`;
      flagWrap.classList.remove('hidden');
      flagWrap.classList.remove('hint-pop');
      void flagWrap.offsetWidth;
      flagWrap.classList.add('hint-pop');
    });

    // 試験中の記述スタイルワンタッチ切替
    document.getElementById('btn-kq-switch-style')!.addEventListener('click', () => {
      const q = this.getCurrentKenteiQuestion();
      if (!q || !this.kenteiSession || this.kenteiSession.answeredCurrent) return;
      this.writtenStyle = this.writtenStyle === 'kana_tiles' ? 'oral_parent' : 'kana_tiles';
      this.engine.save.writtenStyle = this.writtenStyle;
      this.engine.persist();
      syncStylePills();
      this.renderKenteiWrittenInputArea(q);
    });

    // もじパネル操作ボタン
    document.getElementById('btn-kana-back')!.addEventListener('click', () => {
      if (!this.kenteiSession || this.kenteiSession.answeredCurrent) return;
      if (this.kenteiSession.pickedTileIds.length > 0) {
        this.kenteiSession.pickedTileIds.pop();
        this.sound.playDiceTick();
        const q = this.getCurrentKenteiQuestion();
        if (q) this.refreshKanaTilesUI(q);
      }
    });

    document.getElementById('btn-kana-clear')!.addEventListener('click', () => {
      if (!this.kenteiSession || this.kenteiSession.answeredCurrent) return;
      this.kenteiSession.pickedTileIds = [];
      this.sound.playDiceTick();
      const q = this.getCurrentKenteiQuestion();
      if (q) this.refreshKanaTilesUI(q);
    });

    document.getElementById('btn-kana-submit')!.addEventListener('click', () => {
      const q = this.getCurrentKenteiQuestion();
      if (!q || !this.kenteiSession || this.kenteiSession.answeredCurrent) return;
      const userBuilt = this.buildUserStringFromTiles(q, this.kenteiSession.pickedTileIds);
      const validAnswers = q.acceptedWrittenAnswers ?? [q.writtenAnswer || ''];
      const isOk = validAnswers.includes(userBuilt);
      this.submitKenteiAnswer(isOk, userBuilt);
    });

    // おやこ口頭モードボタン
    document.getElementById('btn-oral-reveal')!.addEventListener('click', () => {
      const q = this.getCurrentKenteiQuestion();
      if (!q) return;
      document.getElementById('oral-step-think')!.classList.add('hidden');
      document.getElementById('oral-step-judge')!.classList.remove('hidden');
      document.getElementById('oral-answer-text')!.textContent =
        q.writtenDisplayAnswer || q.writtenAnswer || '';
      this.sound.playStepHop(2);
    });

    document.getElementById('btn-oral-ok')!.addEventListener('click', () => {
      this.submitKenteiAnswer(true);
    });

    document.getElementById('btn-oral-ng')!.addEventListener('click', () => {
      this.submitKenteiAnswer(false);
    });

    document.getElementById('btn-kentei-next')!.addEventListener('click', () => {
      this.advanceToNextKenteiQuestion();
    });

    // 結果画面ボタン
    document.getElementById('btn-kentei-revenge')!.addEventListener('click', () => {
      this.sound.unlock();
      this.startRevengeSession();
    });

    document.getElementById('btn-kentei-retry')!.addEventListener('click', () => {
      if (!this.kenteiSession) return;
      this.sound.unlock();
      if (this.kenteiSession.mode === 'champ') {
        if (this.kenteiSession.champCourseId) {
          this.startChampCourse(this.kenteiSession.champCourseId);
        } else if (this.kenteiSession.champCategory && this.kenteiSession.champCategory !== 'all_mix') {
          this.startChampCategoryDrill(this.kenteiSession.champCategory);
        } else {
          this.startChampCourse('sprint30');
        }
      } else if (this.kenteiSession.mode === 'grade' && this.kenteiSession.grade) {
        this.startKenteiGrade(this.kenteiSession.grade);
      } else if (this.kenteiSession.drillId) {
        this.startKenteiDrill(this.kenteiSession.drillId);
      }
    });

    document.getElementById('btn-kentei-back-menu')!.addEventListener('click', () => {
      if (this.kenteiSession?.mode === 'champ') {
        this.switchScreen('screen-champ-menu');
      } else {
        this.switchScreen('screen-kentei-menu');
      }
    });

    document.getElementById('btn-kentei-open-dex')!.addEventListener('click', () => {
      this.openDexModal('motif');
    });

    this.renderKenteiMenuCards();
  }

  private renderKenteiMenuCards(): void {
    const gradeHost = document.getElementById('kentei-grade-list')!;
    gradeHost.innerHTML = '';

    for (const g of KENTEI_GRADES) {
      const prog = this.engine.getKenteiProgress(g.id);
      const best = Math.max(prog.bestMiniPct, prog.bestMockPct);
      const passed = prog.passedMini || prog.passedMock;
      const passPct = Math.round(g.passRate * 100);
      const statusText = prog.passedMock
        ? `🏆 本番合格 (${best}%)`
        : prog.passedMini
          ? `🏅 練習合格 (${best}%)`
          : best > 0
            ? `ベスト ${best}%`
            : `合格 ${passPct}%`;

      const startLabel =
        this.kenteiExamMode === 'official'
          ? `👑 公式ほんばん（${g.officialCount}問・40分）▶`
          : this.kenteiExamMode === 'half30'
            ? `📝 ハーフ練習（30問）スタート ▶`
            : `⚡ ミニ検定（10問）スタート ▶`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kentei-grade-btn';
      btn.style.borderColor = passed ? '#fab005' : '#dce8f5';
      btn.innerHTML = `
        <div>
          <div class="kg-head">
            <span class="kg-title">${g.badgeIcon} ${g.title}</span>
            <span class="kg-status ${passed ? 'passed' : ''}">${statusText}</span>
          </div>
          <div class="kg-sub" style="margin-top:6px">${g.subtitle}</div>
        </div>
        <div class="kg-start-pill" style="background:${g.themeColor}">
          ${startLabel}
        </div>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.startKenteiGrade(g.id);
      });
      gradeHost.appendChild(btn);
    }

    const drillHost = document.getElementById('kentei-drill-list')!;
    drillHost.innerHTML = '';
    for (const d of KENTEI_DRILLS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'course-btn';
      btn.style.background = 'linear-gradient(135deg, #f8fbff 0%, #fff9db 100%)';
      btn.innerHTML = `
        <span class="course-icon">${d.icon}</span>
        <div>
          <div class="course-title">${d.title}</div>
          <div class="course-sub">${d.subtitle}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.startKenteiDrill(d.id);
      });
      drillHost.appendChild(btn);
    }
  }

  private stopKenteiTimer(): void {
    if (this.kenteiTimerId !== null) {
      window.clearInterval(this.kenteiTimerId);
      this.kenteiTimerId = null;
    }
  }

  private startKenteiTimerIfNeeded(): void {
    this.stopKenteiTimer();
    const timerEl = document.getElementById('kentei-timer-pill')!;
    const sess = this.kenteiSession;
    if (!sess || sess.remainingSec === null) {
      timerEl.classList.add('hidden');
      timerEl.classList.remove('urgent');
      return;
    }

    const syncLabel = () => {
      if (!this.kenteiSession || this.kenteiSession.remainingSec === null) return;
      const sec = Math.max(0, this.kenteiSession.remainingSec);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      timerEl.textContent = `⏱️ ${mm}:${ss}`;
      timerEl.classList.toggle('urgent', sec <= 180);
    };

    timerEl.classList.remove('hidden');
    syncLabel();

    this.kenteiTimerId = window.setInterval(() => {
      if (!this.kenteiSession || this.kenteiSession.remainingSec === null) {
        this.stopKenteiTimer();
        return;
      }
      this.kenteiSession.remainingSec--;
      syncLabel();
      if (this.kenteiSession.remainingSec <= 0) {
        this.kenteiSession.timedOut = true;
        this.stopKenteiTimer();
        this.sound.stopSpeech();
        this.finishKenteiSession();
      }
    }, 1000);
  }

  private advanceToNextKenteiQuestion(): void {
    this.clearAutoNextTimer();
    if (!this.kenteiSession) return;
    this.sound.stopSpeech();
    this.kenteiSession.currentIndex++;
    if (this.kenteiSession.currentIndex >= this.kenteiSession.questions.length) {
      this.finishKenteiSession();
    } else {
      this.renderCurrentKenteiQuestion();
    }
  }

  private shouldAutoSpeakInSession(): boolean {
    return this.kenteiSession?.mode === 'champ' ? this.champAutoVoice : true;
  }

  private initChampScreen(): void {
    const tempoBtns = document.querySelectorAll<HTMLButtonElement>('#champ-tempo-group .kpill-btn');
    tempoBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.champAutoNext = btn.dataset.cauto !== 'off';
        this.engine.save.champAutoNext = this.champAutoNext;
        this.engine.persist();
        this.syncChampAutoUI();
      });
    });

    const voiceBtns = document.querySelectorAll<HTMLButtonElement>('#champ-voice-group .kpill-btn');
    voiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.champAutoVoice = btn.dataset.cvoice !== 'off';
        this.engine.save.champAutoVoice = this.champAutoVoice;
        this.engine.persist();
        if (!this.champAutoVoice) {
          this.sound.stopSpeech();
        }
        this.syncChampAutoUI();
      });
    });

    this.syncChampAutoUI();
    this.renderChampMenu();
  }

  private syncChampAutoUI(): void {
    const tempoBtns = document.querySelectorAll<HTMLButtonElement>('#champ-tempo-group .kpill-btn');
    tempoBtns.forEach((b) => {
      const wantOn = b.dataset.cauto !== 'off';
      b.classList.toggle('active', wantOn === this.champAutoNext);
    });

    const voiceBtns = document.querySelectorAll<HTMLButtonElement>('#champ-voice-group .kpill-btn');
    voiceBtns.forEach((b) => {
      const wantVoiceOn = b.dataset.cvoice !== 'off';
      b.classList.toggle('active', wantVoiceOn === this.champAutoVoice);
    });

    const playToggle = document.getElementById('btn-champ-toggle-auto');
    if (playToggle) {
      playToggle.textContent = this.champAutoNext ? '⚡ 自動つぎへ：ON' : '📖 1問ずつ解説';
      playToggle.classList.toggle('is-on', this.champAutoNext);
    }

    const playVoiceToggle = document.getElementById('btn-champ-toggle-voice');
    if (playVoiceToggle) {
      playVoiceToggle.textContent = this.champAutoVoice ? '🔊 よみあげ：ON' : '🔇 よみあげ：OFF';
      playVoiceToggle.classList.toggle('is-on', this.champAutoVoice);
    }
  }

  private renderChampMenu(): void {
    this.syncChampAutoUI();
    const cp = this.engine.getChampProgress();
    const shelf = document.getElementById('champ-record-shelf')!;
    shelf.innerHTML = '';

    const records: Array<{ label: string; perfect: boolean }> = [
      {
        label: cp.perfect30
          ? '👑 30問：30 / 30 満点達成！'
          : `⚡ 30問ベスト：${cp.bestScore30} / 30 点`,
        perfect: cp.perfect30
      },
      {
        label: cp.perfect100
          ? '👑 100問：100 / 100 満点達成！'
          : `🔥 100問ベスト：${cp.bestScore100} / 100 点`,
        perfect: cp.perfect100
      },
      {
        label: cp.perfect300
          ? '👑 公式300問：300 / 300 満点王者！！'
          : `🏆 公式300問ベスト：${cp.bestScore300} / 300 点`,
        perfect: cp.perfect300
      },
      {
        label: `🔥 最高れんぞく正解：${cp.bestCombo} 問`,
        perfect: cp.bestCombo >= 100
      }
    ];

    for (const r of records) {
      const pill = document.createElement('div');
      pill.className = `champ-record-pill ${r.perfect ? 'perfect' : ''}`;
      pill.textContent = r.label;
      shelf.appendChild(pill);
    }

    const courseHost = document.getElementById('champ-course-list')!;
    courseHost.innerHTML = '';
    for (const c of CHAMP_COURSES) {
      const best =
        c.id === 'sprint30'
          ? cp.bestScore30
          : c.id === 'half100'
            ? cp.bestScore100
            : cp.bestScore300;
      const isPerfect =
        c.id === 'sprint30'
          ? cp.perfect30
          : c.id === 'half100'
            ? cp.perfect100
            : cp.perfect300;
      const statusText = isPerfect
        ? `👑 満点達成！ (${best}/${c.questionCount})`
        : best > 0
          ? `ベスト ${best} / ${c.questionCount}点`
          : `${c.questionCount}点満点`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kentei-grade-btn';
      btn.style.borderColor = isPerfect ? '#fab005' : '#ffd8a8';
      btn.innerHTML = `
        <div>
          <div class="kg-head">
            <span class="kg-title">${c.icon} ${c.title}</span>
            <span class="kg-status ${isPerfect ? 'passed' : ''}">${statusText}</span>
          </div>
          <div class="kg-sub" style="margin-top:6px">${c.subtitle}</div>
        </div>
        <div class="kg-start-pill" style="background:${c.themeColor}">
          🏆 ${c.questionCount}点満点を めざしてスタート ▶
        </div>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.startChampCourse(c.id);
      });
      courseHost.appendChild(btn);
    }

    const catHost = document.getElementById('champ-category-list')!;
    catHost.innerHTML = '';
    for (const cat of CHAMP_DRILL_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'course-btn';
      btn.style.background = 'linear-gradient(135deg, #fffdf5 0%, #fff3bf 100%)';
      btn.style.borderColor = '#ffd43b';
      btn.innerHTML = `
        <span class="course-icon">${cat.icon}</span>
        <div>
          <div class="course-title">${cat.title}</div>
          <div class="course-sub">${cat.subtitle}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.startChampCategoryDrill(cat.id);
      });
      catHost.appendChild(btn);
    }
  }

  private startChampCourse(courseId: ChampCourseId): void {
    const meta = CHAMP_COURSES.find((c) => c.id === courseId)!;
    const questions = buildChampionshipQuestions(meta.questionCount, 'all_mix');

    this.kenteiSession = {
      mode: 'champ',
      champCourseId: courseId,
      champCategory: 'all_mix',
      isRevenge: false,
      startedAtMs: Date.now(),
      currentCombo: 0,
      maxCombo: 0,
      champCatStats: {},
      isOfficialMock: courseId === 'official300',
      allowHints: false,
      passRate: 1.0, // 選手権は満点（100%）をパーフェクト基準として目指す！
      remainingSec: meta.timeLimitSec,
      timedOut: false,
      titleLabel: `${meta.icon} ${meta.title}`,
      questions,
      currentIndex: 0,
      correctCount: 0,
      choiceTotal: 0,
      choiceCorrect: 0,
      writtenTotal: 0,
      writtenCorrect: 0,
      missed: [],
      answeredCurrent: false,
      pickedTileIds: []
    };

    this.switchScreen('screen-kentei-play');
    this.startKenteiTimerIfNeeded();
    this.renderCurrentKenteiQuestion();
  }

  private startChampCategoryDrill(categoryId: Exclude<ChampCategoryId, 'all_mix'>): void {
    const meta = CHAMP_DRILL_CATEGORIES.find((c) => c.id === categoryId)!;
    const questions = buildChampionshipQuestions(meta.questionCount, categoryId);

    this.kenteiSession = {
      mode: 'champ',
      champCategory: categoryId,
      isRevenge: false,
      startedAtMs: Date.now(),
      currentCombo: 0,
      maxCombo: 0,
      champCatStats: {},
      isOfficialMock: false,
      allowHints: false,
      passRate: 1.0,
      remainingSec: null,
      timedOut: false,
      titleLabel: `${meta.icon} ${meta.title}`,
      questions,
      currentIndex: 0,
      correctCount: 0,
      choiceTotal: 0,
      choiceCorrect: 0,
      writtenTotal: 0,
      writtenCorrect: 0,
      missed: [],
      answeredCurrent: false,
      pickedTileIds: []
    };

    this.switchScreen('screen-kentei-play');
    this.startKenteiTimerIfNeeded();
    this.renderCurrentKenteiQuestion();
  }

  private startRevengeSession(): void {
    const prev = this.kenteiSession;
    if (!prev || prev.missed.length === 0) return;

    const revengeQuestions = rebuildChampRevengeQuestions(prev.missed);
    this.kenteiSession = {
      mode: prev.mode,
      grade: prev.grade,
      drillId: prev.drillId,
      champCourseId: prev.champCourseId,
      champCategory: prev.champCategory,
      isRevenge: true,
      startedAtMs: Date.now(),
      currentCombo: 0,
      maxCombo: 0,
      champCatStats: {},
      isOfficialMock: false,
      allowHints: prev.mode !== 'champ',
      passRate: 1.0,
      remainingSec: null,
      timedOut: false,
      titleLabel: `🔥 リベンジ特訓（${revengeQuestions.length}問）`,
      questions: revengeQuestions,
      currentIndex: 0,
      correctCount: 0,
      choiceTotal: 0,
      choiceCorrect: 0,
      writtenTotal: 0,
      writtenCorrect: 0,
      missed: [],
      answeredCurrent: false,
      pickedTileIds: []
    };

    this.switchScreen('screen-kentei-play');
    this.startKenteiTimerIfNeeded();
    this.renderCurrentKenteiQuestion();
  }

  private startKenteiGrade(grade: KenteiGradeId): void {
    const meta = KENTEI_GRADES.find((g) => g.id === grade)!;
    const isOfficial = this.kenteiExamMode === 'official';
    const qCount = isOfficial
      ? meta.officialCount
      : this.kenteiExamMode === 'half30'
        ? 30
        : 10;
    const questions = buildKenteiExamQuestions(grade, qCount);
    const label = isOfficial
      ? `${meta.badgeIcon} ${grade}きゅう 公式ほんばん（${qCount}問）`
      : qCount === 10
        ? `${meta.badgeIcon} ${grade}きゅう ミニ検定`
        : `${meta.badgeIcon} ${grade}きゅう ハーフ練習（30問）`;

    this.kenteiSession = {
      mode: 'grade',
      grade,
      startedAtMs: Date.now(),
      currentCombo: 0,
      maxCombo: 0,
      champCatStats: {},
      isOfficialMock: isOfficial,
      allowHints: !isOfficial,
      passRate: meta.passRate,
      remainingSec: isOfficial ? 40 * 60 : null,
      timedOut: false,
      titleLabel: label,
      questions,
      currentIndex: 0,
      correctCount: 0,
      choiceTotal: 0,
      choiceCorrect: 0,
      writtenTotal: 0,
      writtenCorrect: 0,
      missed: [],
      answeredCurrent: false,
      pickedTileIds: []
    };

    this.switchScreen('screen-kentei-play');
    this.startKenteiTimerIfNeeded();
    this.renderCurrentKenteiQuestion();
  }

  private startKenteiDrill(drillId: KenteiDrillId): void {
    const meta = KENTEI_DRILLS.find((d) => d.id === drillId)!;
    const questions = buildKenteiDrillQuestions(drillId, 10);

    this.kenteiSession = {
      mode: 'drill',
      drillId,
      startedAtMs: Date.now(),
      currentCombo: 0,
      maxCombo: 0,
      champCatStats: {},
      isOfficialMock: false,
      allowHints: true,
      passRate: 0.8,
      remainingSec: null,
      timedOut: false,
      titleLabel: `${meta.icon} ${meta.title}`,
      questions,
      currentIndex: 0,
      correctCount: 0,
      choiceTotal: 0,
      choiceCorrect: 0,
      writtenTotal: 0,
      writtenCorrect: 0,
      missed: [],
      answeredCurrent: false,
      pickedTileIds: []
    };

    this.switchScreen('screen-kentei-play');
    this.startKenteiTimerIfNeeded();
    this.renderCurrentKenteiQuestion();
  }

  private getCurrentKenteiQuestion(): KenteiRuntimeQuestion | null {
    if (!this.kenteiSession) return null;
    return this.kenteiSession.questions[this.kenteiSession.currentIndex] || null;
  }

  private syncComboPill(): void {
    const comboEl = document.getElementById('kentei-combo-pill')!;
    const sess = this.kenteiSession;
    if (!sess || (sess.mode !== 'champ' && sess.currentCombo < 3)) {
      comboEl.classList.add('hidden');
      return;
    }
    if (sess.currentCombo >= 2) {
      comboEl.textContent = `🔥 ${sess.currentCombo} れんぞく！`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }
  }

  private renderCurrentKenteiQuestion(): void {
    this.clearAutoNextTimer();
    const sess = this.kenteiSession;
    const q = this.getCurrentKenteiQuestion();
    if (!sess || !q) return;

    sess.answeredCurrent = false;
    sess.pickedTileIds = [];

    document.getElementById('kentei-title-badge')!.textContent = sess.titleLabel;
    document.getElementById('kentei-progress-label')!.textContent =
      `だい ${sess.currentIndex + 1} / ${sess.questions.length} もん`;
    const pct = Math.round(((sess.currentIndex + 1) / sess.questions.length) * 100);
    (document.getElementById('kentei-progress-fill') as HTMLElement).style.width = `${pct}%`;
    document.getElementById('kentei-score-pill')!.textContent =
      sess.mode === 'champ'
        ? `🏆 ${sess.correctCount} / ${sess.questions.length} てん`
        : `⭕ ${sess.correctCount} てん`;
    this.syncComboPill();

    const autoBtn = document.getElementById('btn-champ-toggle-auto')!;
    const champVoiceBtn = document.getElementById('btn-champ-toggle-voice')!;
    autoBtn.classList.toggle('hidden', sess.mode !== 'champ');
    champVoiceBtn.classList.toggle('hidden', sess.mode !== 'champ');
    this.syncChampAutoUI();

    const formatTag = document.getElementById('kq-format-tag')!;
    const styleSwitchBtn = document.getElementById('btn-kq-switch-style')!;
    if (sess.mode === 'champ') {
      const catLabelMap: Record<string, string> = {
        flag_to_name: '🏳️ 国旗 → 国名',
        name_to_flag: '🗺️ 国名 → 国旗',
        motif_to_name: q.zoomSpec ? '🔍 部分モチーフ拡大 → 国名' : '🎨 モチーフ特徴 → 国名',
        origin_knowledge: '📜 国旗の由来・デザイン知識'
      };
      const catText = (q.champCategory && catLabelMap[q.champCategory]) || '4たく もんだい';
      formatTag.textContent = `🏆 ${catText}`;
      formatTag.classList.remove('written-tag');
      styleSwitchBtn.classList.add('hidden');
    } else if (q.format === 'choice4') {
      formatTag.textContent = `📝 4たく もんだい（${q.grade}きゅうレベル）`;
      formatTag.classList.remove('written-tag');
      styleSwitchBtn.classList.add('hidden');
    } else {
      formatTag.textContent = `✏️ きじゅつ もんだい（${q.grade}きゅうレベル）`;
      formatTag.classList.add('written-tag');
      styleSwitchBtn.classList.remove('hidden');
    }

    const flagWrap = document.getElementById('kentei-flag-wrap')!;
    const flagFrame = document.getElementById('kentei-flag-frame')!;
    const zoomBadge = document.getElementById('kentei-zoom-badge')!;
    const flagImg = document.getElementById('kentei-flag-img') as HTMLImageElement;
    const hintBtn = document.getElementById('btn-kentei-hint')!;
    flagWrap.classList.remove('hint-pop');

    // 画像切り替え時に前問題のズーム解除トランジションが走ってネタバレしないよう一時無効化
    flagImg.style.transition = 'none';
    if (q.zoomSpec && q.promptFlagCode) {
      flagWrap.classList.remove('hidden');
      zoomBadge.classList.remove('hidden');
      flagFrame.classList.add('motif-zoom-active');
      flagFrame.style.setProperty('--zoom-x', `${q.zoomSpec.xPct}%`);
      flagFrame.style.setProperty('--zoom-y', `${q.zoomSpec.yPct}%`);
      flagFrame.style.setProperty('--zoom-scale', String(q.zoomSpec.scale));
      flagImg.src = `./flags/${q.promptFlagCode}.svg`;
      hintBtn.classList.add('hidden');
    } else {
      zoomBadge.classList.add('hidden');
      flagFrame.classList.remove('motif-zoom-active');
      if (q.promptFlagCode) {
        // 「この国旗はどこの国？」形式は最初から国旗を表示
        flagWrap.classList.remove('hidden');
        flagImg.src = `./flags/${q.promptFlagCode}.svg`;
        hintBtn.classList.add('hidden');
      } else if (q.hintFlagCode && sess.allowHints) {
        // 練習モードの特徴・モチーフ問題は最初は国旗を伏せ、「💡 ヒント：こっきを みる！」で表示（公式本番・選手権モードではヒント封印！）
        flagWrap.classList.add('hidden');
        hintBtn.classList.remove('hidden');
      } else {
        flagWrap.classList.add('hidden');
        hintBtn.classList.add('hidden');
      }
    }
    void flagImg.offsetWidth;
    flagImg.style.transition = '';

    document.getElementById('kentei-question-text')!.textContent = q.question;
    document.getElementById('kentei-feedback-box')!.classList.add('hidden');

    const choicesBox = document.getElementById('kentei-choices-box')!;
    const kanaBox = document.getElementById('kentei-kana-box')!;
    const oralBox = document.getElementById('kentei-oral-box')!;

    choicesBox.innerHTML = '';
    const hasFlagChoices = Boolean(q.choices?.some((ch) => Boolean(ch.flagCode)));
    choicesBox.classList.toggle('flag-pick-grid', hasFlagChoices);

    if (q.format === 'choice4' && q.choices) {
      choicesBox.classList.remove('hidden');
      kanaBox.classList.add('hidden');
      oralBox.classList.add('hidden');

      q.choices.forEach((ch, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        const flagHtml = ch.flagCode
          ? `<img class="choice-flag" src="./flags/${ch.flagCode}.svg" alt="こっき選択肢" />`
          : '';
        btn.innerHTML = `
          <span class="choice-num">${idx + 1}</span>
          ${flagHtml}
          <div class="choice-label-text">${ch.label}</div>
        `;
        btn.addEventListener('click', () => {
          if (sess.answeredCurrent) return;
          this.handleKenteiChoiceClick(ch.isCorrect, btn);
        });
        choicesBox.appendChild(btn);
      });
    } else {
      choicesBox.classList.add('hidden');
      this.renderKenteiWrittenInputArea(q);
    }

    const nextBtn = document.getElementById('btn-kentei-next')!;
    nextBtn.textContent =
      sess.currentIndex + 1 >= sess.questions.length
        ? '🏅 けっかはっぴょうを みる！ ▶'
        : 'つぎの もんだいへ ▶';

    if (this.shouldAutoSpeakInSession()) {
      this.sound.preload(['だいせいかい！', 'おしい！ こたえを おしえるね！', q.speechExplanation]);
      this.sound.speak(q.speechQuestion);
    } else {
      this.sound.stopSpeech();
    }
  }

  private renderKenteiWrittenInputArea(q: KenteiRuntimeQuestion): void {
    const kanaBox = document.getElementById('kentei-kana-box')!;
    const oralBox = document.getElementById('kentei-oral-box')!;
    const styleSwitchBtn = document.getElementById('btn-kq-switch-style')!;

    if (this.writtenStyle === 'kana_tiles') {
      styleSwitchBtn.textContent = '🗣️ こえ回答（おやこ検定）に きりかえ';
      kanaBox.classList.remove('hidden');
      oralBox.classList.add('hidden');
      this.refreshKanaTilesUI(q);
    } else {
      styleSwitchBtn.textContent = '🧩 もじパネル組み立てに きりかえ';
      kanaBox.classList.add('hidden');
      oralBox.classList.remove('hidden');
      document.getElementById('oral-step-think')!.classList.remove('hidden');
      document.getElementById('oral-step-judge')!.classList.add('hidden');
    }
  }

  private buildUserStringFromTiles(q: KenteiRuntimeQuestion, pickedIds: number[]): string {
    const ans = q.writtenAnswer || '';
    const pool = q.tilePool || [];
    let tileCursor = 0;
    let out = '';
    for (const ch of [...ans]) {
      if (ch === '・') {
        out += '・';
      } else {
        const tid = pickedIds[tileCursor++];
        const found = pool.find((t) => t.id === tid);
        out += found ? found.char : '';
      }
    }
    return out;
  }

  private refreshKanaTilesUI(q: KenteiRuntimeQuestion): void {
    if (!this.kenteiSession) return;
    const sess = this.kenteiSession;
    const ans = q.writtenAnswer || '';
    const pool = q.tilePool || [];
    const requiredLetters = [...ans].filter((ch) => ch !== '・').length;

    const slotsHost = document.getElementById('kentei-answer-slots')!;
    slotsHost.innerHTML = '';

    let letterIdx = 0;
    for (const targetCh of [...ans]) {
      const slot = document.createElement('div');
      if (targetCh === '・') {
        slot.className = 'kana-slot fixed-dot';
        slot.textContent = '・';
      } else {
        const myOrder = letterIdx++;
        const pickedId = sess.pickedTileIds[myOrder];
        const tileObj = pickedId !== undefined ? pool.find((t) => t.id === pickedId) : undefined;
        const isCursor = myOrder === sess.pickedTileIds.length;
        slot.className = `kana-slot ${tileObj ? 'filled' : ''} ${isCursor ? 'active-cursor' : ''}`;
        slot.textContent = tileObj ? tileObj.char : '';
        if (tileObj) {
          // 埋まっている枠をタッチしたらその文字を取り消せる
          slot.addEventListener('click', () => {
            if (sess.answeredCurrent) return;
            sess.pickedTileIds.splice(myOrder, 1);
            this.sound.playDiceTick();
            this.refreshKanaTilesUI(q);
          });
        }
      }
      slotsHost.appendChild(slot);
    }

    const poolHost = document.getElementById('kentei-tile-pool')!;
    poolHost.innerHTML = '';
    for (const tile of pool) {
      const used = sess.pickedTileIds.includes(tile.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `kana-tile-btn ${used ? 'used' : ''}`;
      b.textContent = tile.char;
      b.disabled = used || sess.answeredCurrent;
      b.addEventListener('click', () => {
        if (sess.answeredCurrent || sess.pickedTileIds.length >= requiredLetters) return;
        sess.pickedTileIds.push(tile.id);
        this.sound.playStepHop(sess.pickedTileIds.length);
        this.refreshKanaTilesUI(q);
      });
      poolHost.appendChild(b);
    }

    const submitBtn = document.getElementById('btn-kana-submit') as HTMLButtonElement;
    submitBtn.disabled = sess.pickedTileIds.length < requiredLetters || sess.answeredCurrent;
  }

  private handleKenteiChoiceClick(isCorrect: boolean, clickedBtn: HTMLButtonElement): void {
    const q = this.getCurrentKenteiQuestion();
    if (!q || !q.choices) return;

    const allBtns = document.querySelectorAll<HTMLButtonElement>('#kentei-choices-box .choice-btn');
    allBtns.forEach((b, idx) => {
      b.disabled = true;
      const choiceItem = q.choices![idx];
      if (choiceItem.isCorrect) {
        b.classList.add('correct');
        if (choiceItem.flagCode) {
          const cName = COUNTRY_BY_CODE[choiceItem.flagCode]?.name;
          const lblEl = b.querySelector('.choice-label-text');
          if (lblEl && cName) lblEl.textContent = `⭕ ${cName}`;
        }
      } else if (b === clickedBtn) {
        b.classList.add('wrong');
        if (choiceItem.flagCode) {
          const cName = COUNTRY_BY_CODE[choiceItem.flagCode]?.name;
          const lblEl = b.querySelector('.choice-label-text');
          if (lblEl && cName) lblEl.textContent = `× ${cName}`;
        }
      }
    });

    this.submitKenteiAnswer(isCorrect);
  }

  private resolveChoiceRightLabel(q: KenteiRuntimeQuestion): string {
    if (q.format === 'written') {
      return q.writtenDisplayAnswer || q.writtenAnswer || '';
    }
    const rightChoice = q.choices?.find((c) => c.isCorrect);
    if (!rightChoice) return '';
    if (rightChoice.flagCode) {
      return `${COUNTRY_BY_CODE[rightChoice.flagCode]?.name || q.answerFlagCode} の こっき`;
    }
    return rightChoice.label;
  }

  private submitKenteiAnswer(isCorrect: boolean, userWrittenText?: string): void {
    const sess = this.kenteiSession;
    const q = this.getCurrentKenteiQuestion();
    if (!sess || !q || sess.answeredCurrent) return;

    sess.answeredCurrent = true;
    if (q.format === 'choice4') {
      sess.choiceTotal++;
      if (isCorrect) sess.choiceCorrect++;
    } else {
      sess.writtenTotal++;
      if (isCorrect) sess.writtenCorrect++;
    }

    if (q.champCategory) {
      const st = sess.champCatStats[q.champCategory] || { total: 0, correct: 0 };
      st.total++;
      if (isCorrect) st.correct++;
      sess.champCatStats[q.champCategory] = st;
    }

    if (isCorrect) {
      sess.currentCombo++;
      sess.maxCombo = Math.max(sess.maxCombo, sess.currentCombo);
    } else {
      sess.currentCombo = 0;
    }

    // 記述エリアをロック／整理
    document.getElementById('btn-kq-switch-style')!.classList.add('hidden');
    if (q.format === 'written') {
      document.getElementById('kentei-oral-box')!.classList.add('hidden');
      if (this.writtenStyle === 'kana_tiles') {
        this.refreshKanaTilesUI(q);
      }
    }

    // 回答後はヒントボタン・部分ズームを解除し、対象国の国旗全体を大きく見せる
    const hadZoom = Boolean(q.zoomSpec);
    document.getElementById('btn-kentei-hint')!.classList.add('hidden');
    document.getElementById('kentei-zoom-badge')!.classList.add('hidden');
    document.getElementById('kentei-flag-frame')!.classList.remove('motif-zoom-active');
    const flagWrap = document.getElementById('kentei-flag-wrap')!;
    const flagImg = document.getElementById('kentei-flag-img') as HTMLImageElement;
    flagWrap.classList.remove('hidden');
    flagImg.src = `./flags/${q.answerFlagCode}.svg`;

    const ansCountry = COUNTRY_BY_CODE[q.answerFlagCode];
    const headline = document.getElementById('kentei-feedback-headline')!;
    const detail = document.getElementById('kentei-feedback-detail')!;
    const isFastAuto = sess.mode === 'champ' && this.champAutoNext;

    if (isCorrect) {
      sess.correctCount++;
      this.sound.playCorrect();
      if (ansCountry) {
        // 検定・選手権で正解した国も図鑑オープン＆特徴スター付与で図鑑が連動して育つ！
        this.engine.markCountryVisited(ansCountry.code, false, true);
        this.updateDexCounter();
      }
      headline.textContent = '⭕ だいせいかい！！ さすが こっきはかせ！';
      headline.style.color = '#2b8a3e';
      if (!isFastAuto && this.shouldAutoSpeakInSession()) {
        const expParts = Array.isArray(q.speechExplanation)
          ? q.speechExplanation
          : [q.speechExplanation];
        this.sound.speak(['だいせいかい！', ...expParts]);
      } else {
        this.sound.stopSpeech();
      }
    } else {
      sess.missed.push(q);
      this.sound.playGentleTry();
      if (ansCountry) {
        this.engine.markCountryVisited(ansCountry.code, false, false);
        this.updateDexCounter();
      }
      const rightLabel = this.resolveChoiceRightLabel(q);
      const yourNote = userWrittenText ? `（つくった もじ：${userWrittenText}）` : '';
      headline.textContent = `💡 おしい！ せいかいは「${rightLabel}」だよ！ ${yourNote}`;
      headline.style.color = '#e67700';
      if (!isFastAuto && this.shouldAutoSpeakInSession()) {
        const expParts = Array.isArray(q.speechExplanation)
          ? q.speechExplanation
          : [q.speechExplanation];
        this.sound.speak(['おしい！ こたえを おしえるね！', ...expParts]);
      } else {
        this.sound.stopSpeech();
      }
    }

    document.getElementById('kentei-score-pill')!.textContent =
      sess.mode === 'champ'
        ? `🏆 ${sess.correctCount} / ${sess.questions.length} てん`
        : `⭕ ${sess.correctCount} てん`;
    this.syncComboPill();

    detail.innerHTML = `
      <div class="fact-highlight">
        ${ansCountry ? `<div>🏳️ <strong>${ansCountry.name}</strong>（しゅと：${ansCountry.capital}）</div>` : ''}
        <div style="margin-top:4px">📖 ${q.explanation}</div>
      </div>
      ${ansCountry ? renderMiniWorldMapHtml(ansCountry) : ''}
    `;

    if (isFastAuto) {
      // スピード進行モード中は画面レイアウトを揺らさず、ズームアウト確認後に自動で次の問題へジャンプ
      const delayMs = isCorrect ? (hadZoom ? 660 : 390) : 1200;
      this.autoNextTimeoutId = window.setTimeout(() => {
        this.advanceToNextKenteiQuestion();
      }, delayMs);
    } else {
      document.getElementById('kentei-feedback-box')!.classList.remove('hidden');
    }
  }

  private finishKenteiSession(): void {
    this.clearAutoNextTimer();
    this.stopKenteiTimer();
    const sess = this.kenteiSession;
    if (!sess) return;

    const total = sess.questions.length;
    const elapsedSec = Math.max(1, Math.round((Date.now() - sess.startedAtMs) / 1000));
    const elMin = Math.floor(elapsedSec / 60);
    const elRemSec = elapsedSec % 60;
    const elapsedLabel = elMin > 0 ? `${elMin}ぷん ${elRemSec}びょう` : `${elRemSec}びょう`;

    const isPerfect = sess.correctCount === total;
    const passPctThreshold = Math.round(sess.passRate * 100);
    const passNeeded = Math.ceil(total * sess.passRate);
    const pct = Math.round((sess.correctCount / total) * 100);
    const passed = sess.mode === 'champ' ? pct >= 80 : sess.correctCount >= passNeeded;

    if (sess.mode === 'grade' && sess.grade && !sess.isRevenge) {
      this.engine.recordKenteiResult(sess.grade, sess.isOfficialMock, pct, passPctThreshold);
    } else if (sess.mode === 'champ' && sess.champCourseId && !sess.isRevenge) {
      this.engine.recordChampResult(sess.champCourseId, sess.correctCount, total, sess.maxCombo);
    }

    const cert = document.getElementById('kentei-cert-card')!;
    cert.classList.toggle('passed', passed || isPerfect);
    cert.classList.toggle('perfect-gold', isPerfect);

    if (sess.mode === 'champ') {
      const catNames: Array<[string, string]> = [
        ['flag_to_name', '🏳️ 国旗→国名'],
        ['name_to_flag', '🗺️ 国名→国旗'],
        ['motif_to_name', '🔍 部分モチーフ'],
        ['origin_knowledge', '📜 由来・知識']
      ];
      const catSummary = catNames
        .filter(([k]) => sess.champCatStats[k]?.total > 0)
        .map(([k, lbl]) => `${lbl} ${sess.champCatStats[k].correct}/${sess.champCatStats[k].total}`)
        .join(' ・ ');

      cert.innerHTML = `
        <div class="cert-headline">
          ${
            isPerfect
              ? `👑 パーフェクト満点達成！！ おめでとう！！ 👑`
              : sess.timedOut
                ? `⏰ タイムアップ！（満点まで あと ${total - sess.correctCount} てん！）`
                : pct >= 90
                  ? `🌟 すばらしい高得点！（満点まで あと ${total - sess.correctCount} てん！）`
                  : `🏆 ナイスチャレンジ！（満点まで あと ${total - sess.correctCount} てん！）`
          }
        </div>
        <div class="cert-score-big">${sess.correctCount} / ${total} てん（${pct}%）</div>
        <div class="cert-breakdown">
          ⏱️ クリアタイム：${elapsedLabel} ／ 🔥 最大れんぞく正解：${sess.maxCombo} 問
        </div>
        ${catSummary ? `<div class="cert-breakdown" style="margin-top:4px">${catSummary}</div>` : ''}
      `;
    } else {
      const breakdownParts: string[] = [];
      if (sess.choiceTotal > 0) {
        breakdownParts.push(`4たく：${sess.choiceCorrect} / ${sess.choiceTotal} もん`);
      }
      if (sess.writtenTotal > 0) {
        breakdownParts.push(`きじゅつ：${sess.writtenCorrect} / ${sess.writtenTotal} もん`);
      }
      if (sess.timedOut) {
        breakdownParts.push('⏰ 40分タイムアップ');
      }

      cert.innerHTML = `
        <div class="cert-headline">
          ${
            isPerfect
              ? `👑 ${sess.titleLabel} パーフェクト満点合格！！ 🏆`
              : passed
                ? `🎉 ${sess.titleLabel} ごうかく！！ ${sess.isOfficialMock ? '🏆' : '🏅'}`
                : sess.timedOut
                  ? `⏰ 40ぷん しゅうりょう！（あと ${Math.max(1, passNeeded - sess.correctCount)} もんで ごうかく！）`
                  : `👏 ナイスチャレンジ！（あと ${Math.max(1, passNeeded - sess.correctCount)} もんで ごうかく！）`
          }
        </div>
        <div class="cert-score-big">${sess.correctCount} / ${total} てん（${pct}%）</div>
        <div class="cert-breakdown">
          公式ごうかくライン：${passPctThreshold}%（${passNeeded}てん以上） ${breakdownParts.length > 0 ? `／ 内訳 ${breakdownParts.join(' ・ ')}` : ''}
        </div>
      `;
    }

    const revengeBtn = document.getElementById('btn-kentei-revenge')!;
    if (sess.missed.length > 0) {
      revengeBtn.textContent = `🔥 まちがえた ${sess.missed.length}もん だけ リベンジ特訓！`;
      revengeBtn.classList.remove('hidden');
    } else {
      revengeBtn.classList.add('hidden');
    }

    const backMenuBtn = document.getElementById('btn-kentei-back-menu')!;
    backMenuBtn.textContent =
      sess.mode === 'champ' ? '🏆 国旗選手権メニューへ もどる' : '🏅 ほかの きゅう・ドリルを えらぶ';

    const revSec = document.getElementById('kentei-review-section')!;
    const revList = document.getElementById('kentei-review-list')!;
    revList.innerHTML = '';

    if (sess.missed.length === 0) {
      revSec.classList.add('hidden');
    } else {
      revSec.classList.remove('hidden');
      for (const mq of sess.missed) {
        const rightLabel = this.resolveChoiceRightLabel(mq);

        const row = document.createElement('div');
        row.className = 'review-row';
        row.innerHTML = `
          <img class="review-flag" src="./flags/${mq.answerFlagCode}.svg" alt="こっき" />
          <div class="review-body">
            <div class="review-q">${mq.question}</div>
            <div class="review-a">⭕ こたえ：${rightLabel}</div>
            <div class="review-exp">${mq.explanation}</div>
          </div>
        `;
        revList.appendChild(row);
      }
    }

    this.switchScreen('screen-kentei-result');
    if (isPerfect || passed) {
      this.sound.playGoalFanfare();
      if (this.shouldAutoSpeakInSession()) {
        this.sound.speak('ゴール たっせい おめでとう！ ずかんが たくさん ふえたよ！ とっても よく がんばったね！');
      }
    } else {
      this.sound.playCorrect();
    }
  }

  // ===== ③ すごろくクイズ＆イベントモーダル =====

  private openQuizModal(q: QuizQuestion, isDexPractice: boolean): void {
    this.activeQuiz = q;
    this.practiceQuizFromDex = isDexPractice;

    const modal = document.getElementById('quiz-modal')!;
    const badge = document.getElementById('quiz-header-badge')!;
    const flagWrap = document.getElementById('quiz-flag-wrap')!;
    const flagFrame = document.getElementById('quiz-flag-frame')!;
    const flagImg = document.getElementById('quiz-flag-img') as HTMLImageElement;
    const countryTitle = document.getElementById('quiz-country-title')!;
    const promptEl = document.getElementById('quiz-prompt-text')!;
    const choicesBox = document.getElementById('quiz-choices')!;
    const resultBox = document.getElementById('quiz-result-box')!;

    const nextBtn = document.getElementById('btn-quiz-next')!;
    nextBtn.textContent = isDexPractice ? 'くにの カードへ もどる ▶' : 'つぎへ すすむ ▶';

    resultBox.classList.add('hidden');
    choicesBox.innerHTML = '';

    if (q.kind === 'plane_warp') {
      badge.textContent = '✈️ ひこうき ワープチャンス！';
      flagWrap.classList.add('hidden');
    } else if (q.kind === 'flag_zoom') {
      badge.textContent = '🔍 こっきはかせ ボーナス！（あたると もう1かい！）';
      flagWrap.classList.remove('hidden');
      flagFrame.classList.add('zoomed');
      flagImg.src = `./flags/${q.targetCountry.code}.svg`;
      countryTitle.textContent = '？？？ どこの くにかな？';
    } else {
      badge.textContent =
        q.kind === 'capital' ? '🏛️ しゅと クイズ！' : '🎁 どんな くに クイズ！';
      flagWrap.classList.remove('hidden');
      flagFrame.classList.remove('zoomed');
      flagImg.src = `./flags/${q.targetCountry.code}.svg`;
      countryTitle.textContent = q.targetCountry.name;
    }

    promptEl.textContent = q.promptText;

    q.choices.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';

      const flagHtml = ch.flagCode
        ? `<img class="choice-flag" src="./flags/${ch.flagCode}.svg" alt="${ch.label}" />`
        : '';
      const iconHtml = ch.icon ? `<span style="font-size:26px">${ch.icon}</span>` : '';
      const subHtml = ch.subLabel
        ? `<div style="font-size:13px; color:#5c6f87">${ch.subLabel}</div>`
        : '';

      btn.innerHTML = `
        <span class="choice-num">${idx + 1}</span>
        ${flagHtml}
        ${iconHtml}
        <div>
          <div>${ch.label}</div>
          ${subHtml}
        </div>
      `;

      btn.addEventListener('click', () => {
        this.handleQuizChoice(ch.isCorrect, btn);
      });
      choicesBox.appendChild(btn);
    });

    modal.classList.remove('hidden');
    this.sound.preload([
      'だいせいかい！',
      'おしい！ こたえを おしえるね！',
      countryExplainSpeech(q.targetCountry)
    ]);
    this.sound.speak(q.speechPrompt);
  }

  private handleQuizChoice(isCorrect: boolean, clickedBtn: HTMLButtonElement): void {
    if (!this.activeQuiz) return;
    const q = this.activeQuiz;
    const c = q.targetCountry;

    const allBtns = document.querySelectorAll<HTMLButtonElement>('#quiz-choices .choice-btn');
    allBtns.forEach((b, idx) => {
      b.disabled = true;
      if (q.choices[idx].isCorrect) {
        b.classList.add('correct');
      } else if (b === clickedBtn) {
        b.classList.add('wrong');
      }
    });

    const flagWrap = document.getElementById('quiz-flag-wrap')!;
    const flagFrame = document.getElementById('quiz-flag-frame')!;
    const flagImg = document.getElementById('quiz-flag-img') as HTMLImageElement;
    const countryTitle = document.getElementById('quiz-country-title')!;

    flagWrap.classList.remove('hidden');
    flagFrame.classList.remove('zoomed');
    flagImg.src = `./flags/${c.code}.svg`;
    countryTitle.textContent = c.name;

    const resultBox = document.getElementById('quiz-result-box')!;
    const headline = document.getElementById('result-headline')!;
    const detail = document.getElementById('result-detail')!;

    const player = this.engine.players[this.engine.currentPlayerIdx];

    if (isCorrect) {
      this.sound.playCorrect();
      const capOk = q.kind === 'capital' || q.kind === 'plane_warp';
      const featOk = q.kind === 'feature' || q.kind === 'flag_zoom';
      this.engine.markCountryVisited(c.code, capOk, featOk);

      if (!this.practiceQuizFromDex && player) {
        player.stars += q.rewardStars;
        if (capOk) player.capitalCorrect++;
        if (featOk) player.featureCorrect++;

        if (q.kind === 'plane_warp' && q.warpTileIndex !== undefined) {
          player.pos = q.warpTileIndex;
          this.sound.playPlaneZoom();
        }
        if (q.kind === 'flag_zoom') {
          this.extraTurnGranted = true;
        }
      }

      headline.textContent =
        q.kind === 'plane_warp'
          ? `✈️ だいせいかい！ ${c.name}へ ひとっとび！（+${q.rewardStars}⭐）`
          : q.kind === 'flag_zoom'
            ? `⭕ さすが こっきはかせ！ もう1かい サイコロ！（+${q.rewardStars}⭐）`
            : `⭕ だいせいかい！！（+${q.rewardStars}⭐ ずかんアップ！）`;
      headline.style.color = '#2b8a3e';

      this.sound.speak(['だいせいかい！', countryExplainSpeech(c)]);
    } else {
      this.sound.playGentleTry();
      this.engine.markCountryVisited(c.code, false, false);
      if (!this.practiceQuizFromDex && player) {
        player.stars += 1;
      }

      headline.textContent = `💡 ナイスチャレンジ！（こっきスタンプ ＆ +1⭐）`;
      headline.style.color = '#e67700';

      this.sound.speak(['おしい！ こたえを おしえるね！', countryExplainSpeech(c)]);
    }

    detail.innerHTML = `
      <div class="fact-highlight">
        <div>🏛️ <strong>しゅと：${c.capital}</strong></div>
        <div>${c.icon} <strong>ひみつ：</strong>${c.fact}</div>
      </div>
      ${renderMiniWorldMapHtml(c)}
    `;

    resultBox.classList.remove('hidden');
    this.updateDexCounter();
    if (!this.practiceQuizFromDex) {
      this.renderBoard();
    }
  }

  private bindModalEvents(): void {
    document.getElementById('btn-replay-speech')!.addEventListener('click', () => {
      if (this.activeQuiz) {
        this.sound.speak(this.activeQuiz.speechPrompt);
      }
    });

    document.getElementById('btn-quiz-next')!.addEventListener('click', () => {
      document.getElementById('quiz-modal')!.classList.add('hidden');
      this.sound.stopSpeech();

      if (this.practiceQuizFromDex) {
        this.practiceQuizFromDex = false;
        this.renderDexContent();
        if (
          this.activeDetailCountry &&
          !document.getElementById('country-detail-modal')!.classList.contains('hidden')
        ) {
          this.openCountryDetail(this.activeDetailCountry, false);
        }
        return;
      }

      if (
        this.engine.targetGoalCount > 0 &&
        this.engine.totalGoalsThisMatch >= this.engine.targetGoalCount
      ) {
        this.isRolling = false;
        this.openAwardModal();
        return;
      }

      if (!this.extraTurnGranted) {
        this.engine.advanceTurn();
      } else {
        this.extraTurnGranted = false;
      }

      this.isRolling = false;
      this.renderBoard();
      const nextP = this.engine.getCurrentPlayer();
      if (this.engine.players.length === 2) {
        this.sound.speak(`つぎは、${nextP.name} の ばんだよ！`);
      }
    });

    document.getElementById('btn-award-continue')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      this.engine.targetGoalCount += 3;
      this.engine.advanceTurn();
      this.renderBoard();
    });

    document.getElementById('btn-award-dex')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      this.engine.targetGoalCount += 3;
      this.openDexModal('region');
    });

    document.getElementById('btn-award-title')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      this.switchScreen('screen-setup');
    });

    // 図鑑の3モード切替ボタン
    const modeBtns = document.querySelectorAll<HTMLButtonElement>('#dex-mode-bar .dex-mode-btn');
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dexMode = (btn.dataset.dexmode as DexViewMode) || 'region';
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        this.renderDexContent();
      });
    });

    // 引き継ぎURLコピー
    const shareBtn = document.getElementById('btn-share-save')!;
    shareBtn.addEventListener('click', async () => {
      const code = this.engine.exportSaveCode();
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      const shareUrl = `${baseUrl}#save=${code}`;

      try {
        await navigator.clipboard.writeText(shareUrl);
        const orig = shareBtn.textContent;
        shareBtn.textContent = '✅ ひきつぎURLを コピーしたよ！';
        shareBtn.classList.add('copied');
        setTimeout(() => {
          shareBtn.textContent = orig;
          shareBtn.classList.remove('copied');
        }, 3200);
      } catch {
        window.prompt('このURLをコピーして、スマホやタブレットで開くと図鑑＆検定バッジが引き継がれます：', shareUrl);
      }
    });

    document.getElementById('btn-close-dex')!.addEventListener('click', () => {
      document.getElementById('dex-modal')!.classList.add('hidden');
      this.sound.stopSpeech();
    });

    const peekBtn = document.getElementById('btn-toggle-dex-peek')!;
    peekBtn.addEventListener('click', () => {
      this.dexPeekAll = !this.dexPeekAll;
      peekBtn.textContent = this.dexPeekAll
        ? `🔍 ${ALL_COUNTRIES.length} ぜんぶ みる：ON`
        : `🔍 ${ALL_COUNTRIES.length} ぜんぶ みる：OFF`;
      peekBtn.classList.toggle('active', this.dexPeekAll);
      this.renderDexContent();
    });

    document.getElementById('btn-close-detail')!.addEventListener('click', () => {
      this.activeDetailCountry = null;
      document.getElementById('country-detail-modal')!.classList.add('hidden');
      this.sound.stopSpeech();
    });
  }

  // ===== ④ やさしい表彰式 =====

  private openAwardModal(): void {
    const modal = document.getElementById('award-modal')!;
    const body = document.getElementById('award-body')!;
    const newCnt = this.engine.newCountriesThisMatch.size;
    const totalVisited = this.engine.getVisitedCount();

    let html = `
      <div style="font-size:16px; font-weight:800; color:#1565c0">
        今回の たびで あたらしく <strong>${newCnt}</strong> みつけたよ！（ずかん 合計 ${totalVisited} / ${ALL_COUNTRIES.length}）
      </div>
    `;

    if (this.engine.players.length === 1) {
      const p = this.engine.players[0];
      html += `
        <div class="award-player-box">
          <div>${p.avatar.emoji} <strong>せかい だいぼうけん賞！</strong></div>
          <div>あつめた スター：⭐ ${p.stars} こ ／ しゅと＆ひみつ正解：${p.capitalCorrect + p.featureCorrect} かい</div>
        </div>
      `;
    } else {
      const [p1, p2] = this.engine.players;
      const p1Title =
        p1.stars >= p2.stars ? '👑 ワールド・チャンピオン賞！' : '🌟 こっき＆しゅと たんけん賞！';
      const p2Title =
        p2.stars > p1.stars ? '👑 ワールド・チャンピオン賞！' : '🤝 ナイス・サポートたびびと賞！';

      html += `
        <div class="award-player-box">
          <div>${p1.avatar.emoji} ${p1.name} — <strong>${p1Title}</strong></div>
          <div>スター：⭐ ${p1.stars} こ ／ クイズせいかい：${p1.capitalCorrect + p1.featureCorrect} かい</div>
        </div>
        <div class="award-player-box">
          <div>${p2.avatar.emoji} ${p2.name} — <strong>${p2Title}</strong></div>
          <div>スター：⭐ ${p2.stars} こ ／ クイズせいかい：${p2.capitalCorrect + p2.featureCorrect} かい</div>
        </div>
      `;
    }

    body.innerHTML = html;
    modal.classList.remove('hidden');
    this.sound.playGoalFanfare();
    this.sound.speak(
      'ゴール たっせい おめでとう！ ずかんが たくさん ふえたよ！ とっても よく がんばったね！'
    );
  }

  // ===== ⑤ 進化版：しゃべる198 ＆ モチーフ・そっくり国旗図鑑 =====

  private openDexModal(initialMode?: DexViewMode): void {
    if (initialMode) {
      this.dexMode = initialMode;
      const modeBtns = document.querySelectorAll<HTMLButtonElement>('#dex-mode-bar .dex-mode-btn');
      modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.dexmode === this.dexMode));
    }
    this.renderDexContent();
    document.getElementById('dex-modal')!.classList.remove('hidden');
  }

  private renderDexContent(): void {
    const peekBtn = document.getElementById('btn-toggle-dex-peek')!;
    peekBtn.classList.toggle('hidden', this.dexMode !== 'region');

    if (this.dexMode === 'region') {
      document.getElementById('dex-motif-banner')!.classList.add('hidden');
      this.renderDexRegionTabs();
      this.renderDexRegionGrid();
    } else if (this.dexMode === 'motif') {
      this.renderDexMotifTabs();
      this.renderDexMotifGrid();
    } else {
      document.getElementById('dex-tabs')!.innerHTML = '';
      this.renderDexLookalikeGrid();
    }
  }

  private renderDexRegionTabs(): void {
    const tabsHost = document.getElementById('dex-tabs')!;
    tabsHost.innerHTML = '';

    const countByRegion = (r: RegionId) => ALL_COUNTRIES.filter((c) => c.region === r).length;
    const tabs: Array<{ id: 'all' | RegionId; label: string }> = [
      { id: 'all', label: `🌍 ぜんぶ (${ALL_COUNTRIES.length})` },
      { id: 'asia', label: `🐼 アジア (${countByRegion('asia')})` },
      { id: 'europe', label: `🏰 ヨーロッパ (${countByRegion('europe')})` },
      { id: 'africa', label: `🦁 アフリカ (${countByRegion('africa')})` },
      { id: 'north_america', label: `🏝️ きたアメリカ・カリブ (${countByRegion('north_america')})` },
      { id: 'south_oceania', label: `🦘 みなみアメリカ・オセアニア (${countByRegion('south_oceania')})` }
    ];

    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dex-tab-btn ${this.dexFilter === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.dexFilter = t.id;
        this.renderDexRegionTabs();
        this.renderDexRegionGrid();
      });
      tabsHost.appendChild(btn);
    }
  }

  private renderDexRegionGrid(): void {
    const grid = document.getElementById('dex-grid')!;
    grid.className = 'dex-grid';
    grid.innerHTML = '';

    const list =
      this.dexFilter === 'all'
        ? ALL_COUNTRIES
        : ALL_COUNTRIES.filter((c) => c.region === this.dexFilter);

    const visitedInFilter = list.filter((c) => this.engine.getCountryProgress(c.code).visited).length;
    document.getElementById('dex-subtitle')!.textContent =
      `このエリアの あつめた くに：${visitedInFilter} / ${list.length}（こっきを タッチすると こえで おしえてくれるよ！）`;

    for (const c of list) {
      const prog = this.engine.getCountryProgress(c.code);
      const rank = this.engine.getStarRank(c.code);
      const unlocked = prog.visited || this.dexPeekAll;

      const item = document.createElement('div');
      item.className = `dex-item ${unlocked ? '' : 'locked'}`;

      if (unlocked) {
        item.innerHTML = `
          <div class="dex-flag-wrap">
            <img src="./flags/${c.code}.svg" alt="${c.name}" loading="lazy" />
          </div>
          <div class="dex-item-name">${c.name}</div>
          <div style="font-size:11.5px; color:#1565c0; font-weight:800">しゅと: ${c.capital}</div>
          <div class="dex-item-stars">${starString(rank)}</div>
        `;
        item.addEventListener('click', () => {
          this.openCountryDetail(c);
        });
      } else {
        item.innerHTML = `
          <div class="dex-unknown-box">？</div>
          <div class="dex-item-name">まだ いってない くに</div>
          <div class="dex-item-stars">☆☆☆</div>
        `;
        item.addEventListener('click', () => {
          this.sound.speak(
            'すごろくで このくにを みつけるか、うえの「ぜんぶ みる」ボタンを おすと みられるよ！'
          );
        });
      }

      grid.appendChild(item);
    }
  }

  private renderDexMotifTabs(): void {
    const tabsHost = document.getElementById('dex-tabs')!;
    tabsHost.innerHTML = '';

    for (const cat of MOTIF_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dex-tab-btn ${this.dexMotifId === cat.id ? 'active' : ''}`;
      btn.textContent = `${cat.icon} ${cat.title}`;
      btn.addEventListener('click', () => {
        this.dexMotifId = cat.id;
        this.renderDexMotifTabs();
        this.renderDexMotifGrid();
      });
      tabsHost.appendChild(btn);
    }
  }

  private renderDexMotifGrid(): void {
    const cat = MOTIF_CATEGORIES.find((m) => m.id === this.dexMotifId) || MOTIF_CATEGORIES[0];
    document.getElementById('dex-subtitle')!.textContent =
      'こっきけんてい対策テキスト！ カードを タッチすると こえで くわしく おしえてくれるよ！';

    const banner = document.getElementById('dex-motif-banner')!;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="dex-motif-summary">${cat.icon} ${cat.summary}</div>
      <div class="dex-motif-tip">💡 ${cat.examTip}</div>
    `;

    const grid = document.getElementById('dex-grid')!;
    grid.className = 'dex-grid motif-layout';
    grid.innerHTML = '';

    for (const ent of cat.entries) {
      const c = COUNTRY_BY_CODE[ent.code];
      if (!c) continue;

      const card = document.createElement('div');
      card.className = 'motif-country-card';
      card.innerHTML = `
        <div class="mc-top">
          <img class="mc-flag" src="./flags/${c.code}.svg" alt="${c.name}" loading="lazy" />
          <div>
            <div style="font-size:15px; font-weight:900; color:#16325c">${c.name}</div>
            <div style="font-size:12px; font-weight:800; color:#5c6f87">しゅと：${c.capital}</div>
            <span class="mc-badge">${ent.badge}</span>
          </div>
        </div>
        <div class="mc-point">${ent.point}</div>
      `;
      card.addEventListener('click', () => {
        this.openCountryDetail(c, true, ent.point);
      });
      grid.appendChild(card);
    }
  }

  private renderDexLookalikeGrid(): void {
    document.getElementById('dex-subtitle')!.textContent =
      '3級〜1級で よく出る「そっくり国旗」12組！ 見分け方の コツを おぼえよう！';

    const banner = document.getElementById('dex-motif-banner')!;
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="dex-motif-summary">⚠️ いろの ならびや 縦横の ながさ、ちいさな マークの ちがいに ちゅうもくしよう！（カードを タッチすると その国の 詳細が ひらくよ）</div>
    `;

    const grid = document.getElementById('dex-grid')!;
    grid.className = 'dex-grid lookalike-layout';
    grid.innerHTML = '';

    for (const grp of LOOKALIKE_GROUPS) {
      const wrap = document.createElement('div');
      wrap.className = 'lookalike-group-card';

      const itemsHtml = grp.items
        .map((it) => {
          const c = COUNTRY_BY_CODE[it.code];
          if (!c) return '';
          return `
            <div class="lg-item-box" data-c-code="${c.code}" data-c-note="${it.note}">
              <img class="lg-flag" src="./flags/${c.code}.svg" alt="${c.name}" loading="lazy" />
              <div style="font-size:15px; font-weight:900; color:#16325c">${c.name}</div>
              <span class="mc-badge">${it.badge}</span>
              <div class="mc-point" style="text-align:center">${it.note}</div>
            </div>
          `;
        })
        .join('');

      wrap.innerHTML = `
        <div class="lg-title">🔍 ${grp.title}</div>
        <div class="lg-trick">💡 みわけかた：${grp.secretTrick}</div>
        <div class="lg-items-row">${itemsHtml}</div>
      `;

      wrap.querySelectorAll<HTMLElement>('.lg-item-box').forEach((box) => {
        box.addEventListener('click', () => {
          const cd = box.dataset.cCode || '';
          const note = box.dataset.cNote || '';
          const c = COUNTRY_BY_CODE[cd];
          if (c) this.openCountryDetail(c, true, note);
        });
      });

      grid.appendChild(wrap);
    }
  }

  private openCountryDetail(c: CountryData, autoSpeak = true, extraKenteiNote?: string): void {
    this.activeDetailCountry = c;
    const modal = document.getElementById('country-detail-modal')!;
    const host = document.getElementById('detail-content')!;
    const rank = this.engine.getStarRank(c.code);

    // モチーフ図鑑に該当エントリがあれば検定メモも併記する
    const foundMotifNotes = MOTIF_CATEGORIES.flatMap((mc) =>
      mc.entries.filter((e) => e.code === c.code).map((e) => `${mc.icon} <strong>${e.badge}：</strong>${e.point}`)
    );
    const kenteiNotesHtml =
      extraKenteiNote || foundMotifNotes.length > 0
        ? `
          <div class="fact-highlight" style="width:100%; background:#fff9db; border-color:#fcc419; font-size:14.5px; font-weight:800; line-height:1.55">
            <div style="color:#b05c00; margin-bottom:3px">🏅 こっきけんてい ポイント！</div>
            ${foundMotifNotes.length > 0 ? foundMotifNotes.map((n) => `<div>${n}</div>`).join('') : `<div>${extraKenteiNote}</div>`}
          </div>
        `
        : '';

    host.innerHTML = `
      <div class="detail-body">
        <div class="flag-frame" style="width:240px; height:156px">
          <img src="./flags/${c.code}.svg" alt="${c.name}" />
        </div>
        <div class="country-big-name">${c.name}</div>
        <div style="font-size:18px; color:#f59f00; font-weight:900">${starString(rank)}</div>
        <div class="detail-capital-pill">🏛️ しゅと：${c.capital}</div>

        <div class="fact-highlight" style="width:100%; font-size:16px; font-weight:800; line-height:1.6">
          <div>${c.icon} <strong>ゆうめいな もの：</strong>${c.feature}</div>
          <div style="margin-top:4px">💡 ${c.fact}</div>
        </div>

        ${kenteiNotesHtml}
        ${renderMiniWorldMapHtml(c)}

        <div style="width:100%; display:flex; gap:10px; flex-wrap:wrap">
          <button id="btn-detail-speak" class="giant-next-btn secondary" style="flex:1" type="button">
            🔊 こえで きく
          </button>
          <button id="btn-detail-quiz" class="giant-next-btn" style="flex:1" type="button">
            🎯 クイズで れんしゅう！
          </button>
        </div>
      </div>
    `;

    const readAloud = () => {
      this.sound.speak(countryExplainSpeech(c));
    };

    host.querySelector('#btn-detail-speak')!.addEventListener('click', readAloud);
    host.querySelector('#btn-detail-quiz')!.addEventListener('click', () => {
      const q = this.engine.createCountryQuiz(c);
      this.openQuizModal(q, true);
    });

    modal.classList.remove('hidden');
    this.sound.preload([
      `${c.speechName}に とうちゃく！`,
      `${c.speechName}で ゆうめいな ものは どれかな？`,
      countryExplainSpeech(c)
    ]);
    if (autoSpeak) {
      readAloud();
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new FlagSugorokuApp();
});
