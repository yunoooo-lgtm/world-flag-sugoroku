import { ALL_COUNTRIES, COURSE_LABELS } from './countries';
import { AVATARS, SugorokuEngine } from './gameEngine';
import { KidSoundEngine } from './sound';
import { AvatarDef, BoardTile, CountryData, CourseId, QuizQuestion, RegionId } from './types';
import { renderMiniWorldMapHtml } from './worldMapSvg';

// 7列×5行グリッドの外周20マス時計回り配置 (row 1..5, col 1..7)
const GRID_POS_20: Array<{ col: number; row: number }> = [
  // 上辺 7マス
  { col: 1, row: 1 },
  { col: 2, row: 1 },
  { col: 3, row: 1 },
  { col: 4, row: 1 },
  { col: 5, row: 1 },
  { col: 6, row: 1 },
  { col: 7, row: 1 },
  // 右辺 3マス
  { col: 7, row: 2 },
  { col: 7, row: 3 },
  { col: 7, row: 4 },
  // 下辺 7マス
  { col: 7, row: 5 },
  { col: 6, row: 5 },
  { col: 5, row: 5 },
  { col: 4, row: 5 },
  { col: 3, row: 5 },
  { col: 2, row: 5 },
  { col: 1, row: 5 },
  // 左辺 3マス
  { col: 1, row: 4 },
  { col: 1, row: 3 },
  { col: 1, row: 2 }
];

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

  // 図鑑フィルター＆詳細表示中の国状態
  private dexFilter: 'all' | RegionId = 'all';
  private dexPeekAll = false;
  private activeDetailCountry: CountryData | null = null;

  constructor() {
    this.sound.voiceEnabled = this.engine.save.voiceEnabled;
    this.sound.sfxEnabled = this.engine.save.sfxEnabled;

    this.checkIncomingSaveHash();
    this.bindHeaderEvents();
    this.initSetupScreen();
    this.bindBoardEvents();
    this.bindModalEvents();
    this.updateDexCounter();
  }

  /**
   * 別端末から共有された #save=... 付きURLで開かれた場合、図鑑データを自動合算して引き継ぐ
   */
  private checkIncomingSaveHash(): void {
    const hash = window.location.hash || '';
    const m = hash.match(/[#&]save=([A-Za-z0-9_-]+)/);
    if (!m) return;

    const res = this.engine.importAndMergeSaveCode(m[1]);
    // 引き継ぎ後はURLからハッシュを消してクリーンな状態に戻す
    history.replaceState(null, '', window.location.pathname + window.location.search);
    if (res.ok) {
      setTimeout(() => {
        this.openDexModal();
        const sub = document.getElementById('dex-subtitle');
        if (sub) {
          sub.textContent = `🎉 ずかんデータを ひきつぎました！（あつめた くに：${this.engine.getVisitedCount()} / ${ALL_COUNTRIES.length} かこく）`;
        }
      }, 150);
    }
  }

  private bindHeaderEvents(): void {
    const voiceBtn = document.getElementById('btn-toggle-voice')!;
    const syncVoiceBtn = () => {
      const label =
        this.sound.activeVoiceName === 'きりたん' ? 'きりたん' : 'こえ';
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

    document.getElementById('btn-back-title')!.addEventListener('click', () => {
      this.sound.stopSpeech();
      this.showSetupScreen();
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

  // ===== ① セットアップ画面 =====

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

  private showSetupScreen(): void {
    document.getElementById('screen-setup')!.classList.remove('hidden');
    document.getElementById('screen-board')!.classList.add('hidden');
    document.getElementById('btn-back-title')!.classList.add('hidden');
    this.updateDexCounter();
  }

  // ===== ② すごろくボード画面 =====

  private startNewBoardGame(course: CourseId): void {
    // 2人プレイで同じコマだったら2Pを自動でずらして見分けやすくする
    if (this.playerCount === 2 && this.p1Avatar.id === this.p2Avatar.id) {
      this.p2Avatar = AVATARS.find((a) => a.id !== this.p1Avatar.id) || AVATARS[1];
    }

    this.engine.startMatch(course, this.playerCount, this.p1Avatar, this.p2Avatar, 3);
    this.isRolling = false;

    document.getElementById('screen-setup')!.classList.add('hidden');
    document.getElementById('screen-board')!.classList.remove('hidden');
    document.getElementById('btn-back-title')!.classList.remove('hidden');

    this.renderBoard();
    this.updateDexCounter();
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

      // マスをタッチしたらその国の名前を教えてくれる親切機能（移動中でないとき）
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

    // プレイヤーコマの配置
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

    // 目的地バナー更新
    const goalCountry = this.engine.tiles[this.engine.goalTileIdx].country;
    (document.getElementById('goal-flag-img') as HTMLImageElement).src = `./flags/${goalCountry.code}.svg`;
    document.getElementById('goal-country-name')!.textContent = goalCountry.name;
    document.getElementById('lbl-goal-progress')!.textContent = `${Math.min(
      this.engine.totalGoalsThisMatch + 1,
      this.engine.targetGoalCount
    )} / ${this.engine.targetGoalCount}`;

    // プレイヤースコアバー更新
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
      this.handleRollDice();
    });
  }

  private async handleRollDice(): Promise<void> {
    this.isRolling = true;
    this.extraTurnGranted = false;
    const diceBtn = document.getElementById('btn-roll-dice') as HTMLButtonElement;
    const diceFace = document.getElementById('dice-face')!;
    diceBtn.disabled = true;

    // サイコロがコロコロ回るアニメーション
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

      // 通過した国も「出会った国」として★1図鑑オープン（旅するほどどんどん国旗が集まる喜び！）
      const currentTile = this.engine.tiles[player.pos];
      this.engine.markCountryVisited(currentTile.country.code);
      this.updateDexCounter();

      // 目的地に到達または通過したらゴールボーナス！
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
        // 移動途中の楽しいミニハプニング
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

    // 止まったマスのイベントを発動！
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
      // どうぶつダッシュマス：国の生き物・乗り物と一緒にさらに2〜3マス進む！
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

    // 通常の国マス：首都クイズ または 特徴クイズ
    const q = this.engine.createCountryQuiz(tile.country);
    this.openQuizModal(q, false);
  }

  // ===== ③ クイズ＆イベントモーダル =====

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
      // 選択肢に国旗が並ぶので上の単体国旗は隠す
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
    // 回答クリック時にゼロ遅延で再生できるよう解説音声を先行デコードしておく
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

    // ズームアップしていた国旗を全体表示に戻し、飛行機クイズでも正解国旗を見せる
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
      // 間違えても絶対に減点せず、優しく正解を教えて国旗スタンプ＋1スターあげる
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
        this.renderDexGrid();
        // 個別の国詳細カードを開いたまま最新の★ランク表示に更新する
        if (
          this.activeDetailCountry &&
          !document.getElementById('country-detail-modal')!.classList.contains('hidden')
        ) {
          this.openCountryDetail(this.activeDetailCountry, false);
        }
        return;
      }

      // 規定ゴール回数に達していたら表彰式を表示！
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

    // 表彰式ボタン
    document.getElementById('btn-award-continue')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      // さらに+3ゴール延長してそのまま旅を続けられる
      this.engine.targetGoalCount += 3;
      this.engine.advanceTurn();
      this.renderBoard();
    });

    document.getElementById('btn-award-dex')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      this.engine.targetGoalCount += 3;
      this.openDexModal();
    });

    document.getElementById('btn-award-title')!.addEventListener('click', () => {
      document.getElementById('award-modal')!.classList.add('hidden');
      this.showSetupScreen();
    });

    // 図鑑閉じる・引き継ぎURLコピー・練習全表示トグル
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
        window.prompt('このURLをコピーして、スマホやタブレットで開くと図鑑が引き継がれます：', shareUrl);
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
        ? '🔍 197かこく ぜんぶ みる：ON'
        : '🔍 197かこく ぜんぶ みる：OFF';
      peekBtn.classList.toggle('active', this.dexPeekAll);
      this.renderDexGrid();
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
        今回の たびで あたらしく <strong>${newCnt} かこく</strong> みつけたよ！（ずかん 合計 ${totalVisited} / 197 かこく）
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
      // 2人とも素敵な賞がもらえて笑顔で終われる表彰！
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

  // ===== ⑤ しゃべる197か国図鑑 =====

  private openDexModal(): void {
    this.renderDexTabs();
    this.renderDexGrid();
    document.getElementById('dex-modal')!.classList.remove('hidden');
  }

  private renderDexTabs(): void {
    const tabsHost = document.getElementById('dex-tabs')!;
    tabsHost.innerHTML = '';

    const tabs: Array<{ id: 'all' | RegionId; label: string }> = [
      { id: 'all', label: `🌍 ぜんぶ (${ALL_COUNTRIES.length})` },
      { id: 'asia', label: '🐼 アジア (47)' },
      { id: 'europe', label: '🏰 ヨーロッパ (45)' },
      { id: 'africa', label: '🦁 アフリカ (54)' },
      { id: 'north_america', label: '🏝️ きたアメリカ・カリブ (23)' },
      { id: 'south_oceania', label: '🦘 みなみアメリカ・オセアニア (28)' }
    ];

    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dex-tab-btn ${this.dexFilter === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.dexFilter = t.id;
        this.renderDexTabs();
        this.renderDexGrid();
      });
      tabsHost.appendChild(btn);
    }
  }

  private renderDexGrid(): void {
    const grid = document.getElementById('dex-grid')!;
    grid.innerHTML = '';

    const list =
      this.dexFilter === 'all'
        ? ALL_COUNTRIES
        : ALL_COUNTRIES.filter((c) => c.region === this.dexFilter);

    const visitedInFilter = list.filter((c) => this.engine.getCountryProgress(c.code).visited).length;
    document.getElementById('dex-subtitle')!.textContent =
      `このエリアの あつめた くに：${visitedInFilter} / ${list.length} かこく（こっきを タッチすると こえで おしえてくれるよ！）`;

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

  private openCountryDetail(c: CountryData, autoSpeak = true): void {
    this.activeDetailCountry = c;
    const modal = document.getElementById('country-detail-modal')!;
    const host = document.getElementById('detail-content')!;
    const rank = this.engine.getStarRank(c.code);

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
      // 個別の国画面は閉じずに開いたまま、最前面にクイズをポップアップさせる
      const q = this.engine.createCountryQuiz(c);
      this.openQuizModal(q, true);
    });

    modal.classList.remove('hidden');
    // 「クイズで れんしゅう！」を押した瞬間にもゼロ遅延で鳴るよう先行デコード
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
