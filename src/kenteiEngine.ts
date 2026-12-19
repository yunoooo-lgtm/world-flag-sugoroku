import { ALL_COUNTRIES, COUNTRY_BY_CODE } from './countries';
import { LOOKALIKE_GROUPS, MOTIF_CATEGORIES } from './kenteiEncyclopedia';
import { STATIC_KENTEI_QUESTIONS, StaticKenteiQuestion } from './kenteiQuestions';
import { CountryData, KenteiDrillId, KenteiGradeId } from './types';

export interface MotifZoomView {
  xPct: number;
  yPct: number;
  scale: number;
}

export interface KenteiRuntimeQuestion {
  id: string;
  grade: KenteiGradeId;
  format: 'choice4' | 'written';
  champCategory?: 'flag_to_name' | 'name_to_flag' | 'motif_to_name' | 'origin_knowledge';
  promptFlagCode?: string;
  hintFlagCode?: string;
  zoomSpec?: MotifZoomView;
  question: string;
  speechQuestion: string | string[];
  choices?: Array<{
    label: string;
    flagCode?: string;
    isCorrect: boolean;
  }>;
  writtenAnswer?: string;
  writtenDisplayAnswer?: string;
  acceptedWrittenAnswers?: string[];
  tilePool?: Array<{ id: number; char: string }>;
  answerFlagCode: string;
  explanation: string;
  speechExplanation: string | string[];
}

export interface KenteiGradeMeta {
  id: KenteiGradeId;
  badgeIcon: string;
  title: string;
  subtitle: string;
  officialCount: number; // 公式本番問題数 (40 / 50 / 60 / 80 / 100)
  writtenRatio: number;  // 公式記述比率 (0 / 0 / 20/60 / 35/80 / 50/100)
  passRate: number;      // 公式合格基準 (0.70 / 0.70 / 0.75 / 0.80 / 0.80)
  themeColor: string;
}

export const KENTEI_GRADES: KenteiGradeMeta[] = [
  {
    id: '5',
    badgeIcon: '🌱',
    title: '5きゅう（入門）',
    subtitle: '4たく のみ！ 公式合格ライン 70%（本番40問）',
    officialCount: 40,
    writtenRatio: 0,
    passRate: 0.7,
    themeColor: '#20c997'
  },
  {
    id: '4',
    badgeIcon: '🍀',
    title: '4きゅう（初級）',
    subtitle: '4たく のみ！ 公式合格ライン 70%（本番50問）',
    officialCount: 50,
    writtenRatio: 0,
    passRate: 0.7,
    themeColor: '#339af0'
  },
  {
    id: '3',
    badgeIcon: '🥉',
    title: '3きゅう（中級）',
    subtitle: '4たく＋きじゅつ（33%）！ 公式合格ライン 75%（本番60問）',
    officialCount: 60,
    writtenRatio: 20 / 60,
    passRate: 0.75,
    themeColor: '#ff922b'
  },
  {
    id: '2',
    badgeIcon: '🥈',
    title: '2きゅう（上級）',
    subtitle: '4たく＋きじゅつ（44%）！ 公式合格ライン 80%（本番80問）',
    officialCount: 80,
    writtenRatio: 35 / 80,
    passRate: 0.8,
    themeColor: '#845ef7'
  },
  {
    id: '1',
    badgeIcon: '👑',
    title: '1きゅう（マスター）',
    subtitle: '4たく50%＋きじゅつ50%！ 公式合格ライン 80%（本番100問）',
    officialCount: 100,
    writtenRatio: 0.5,
    passRate: 0.8,
    themeColor: '#f03e3e'
  }
];

export const KENTEI_DRILLS: Array<{
  id: KenteiDrillId;
  icon: string;
  title: string;
  subtitle: string;
}> = [
  {
    id: 'sky_celestial',
    icon: '☀️',
    title: 'たいよう・つき・ほし ドリル',
    subtitle: '南十字星の向き・満月ひっかけ・五月の太陽など'
  },
  {
    id: 'living_nature',
    icon: '🦁',
    title: 'どうぶつ・とり・植物 ドリル',
    subtitle: 'カエデ・レバノン杉・紫のオウム・白い龍など'
  },
  {
    id: 'weapon_crown_cross',
    icon: '⚔️',
    title: 'ぶき・おうかん・十字 ドリル',
    subtitle: '短剣ハンジャル・AK-47・北欧十字・勲章など'
  },
  {
    id: 'lookalikes',
    icon: '⚠️',
    title: 'そっくり こっき みわけドリル',
    subtitle: 'チャドvsルーマニア・モナコvsインドネシアなど集中特訓！'
  },
  {
    id: 'history_master',
    icon: '📜',
    title: '1級・世界記録＆歴史 ドリル',
    subtitle: '表裏ちがい・雨乞いの旗・赤白青ゼロの旗など'
  }
];

const TIER_5_CODES = new Set([
  'jp', 'kr', 'cn', 'tw', 'us', 'ca', 'br', 'gb', 'fr', 'de', 'it', 'es',
  'ch', 'se', 'au', 'nz', 'in', 'th', 'vn', 'sg', 'eg', 'ke', 'za', 'mx',
  'ar', 'tr', 'gr', 'nl', 'be', 'pt', 'fi', 'no', 'dk', 'ph', 'id'
]);

const TIER_4_CODES = new Set([
  'ag', 'ua', 'pl', 'ie', 'at', 'hu', 'cz', 'sa', 'ae', 'qa', 'np', 'bt',
  'lk', 'my', 'kh', 'mn', 'pe', 'cl', 'co', 'cu', 'jm', 'pa', 'cr', 'ma',
  'ng', 'gh', 'tz', 'mg', 'fj', 'pw', 'ws', 'pg', 'is', 'va', 'bd', 'pk',
  'il', 'ir', 'ro', 'bg', 'hr', 'rs', 'uy', 'py', 'ec', 've', 'bo', 'et'
]);

const DEFAULT_KATAKANA_POOL = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワンーガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポァィゥェォャュョッ';
const DEFAULT_HIRAGANA_POOL = 'あいうえおかきくけこさしすせそたちつてとなにのねのはひふへほまみむめもやゆよらりるれろわんがぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽゃゅょっ';

// 連続プレイ時に直前に出た問題ばかり続けて出ないよう履歴を記憶して未出題を優先する
const recentQuestionIds: string[] = [];
const MAX_RECENT_HISTORY = 45;

function prioritizeFresh<T extends { id: string }>(items: T[]): T[] {
  const recentSet = new Set(recentQuestionIds);
  const fresh = shuffle(items.filter((x) => !recentSet.has(x.id)));
  const seen = shuffle(items.filter((x) => recentSet.has(x.id)));
  return [...fresh, ...seen];
}

function recordAskedIds(questions: Array<{ id: string }>): void {
  for (const q of questions) {
    const idx = recentQuestionIds.indexOf(q.id);
    if (idx >= 0) recentQuestionIds.splice(idx, 1);
    recentQuestionIds.push(q.id);
  }
  while (recentQuestionIds.length > MAX_RECENT_HISTORY) {
    recentQuestionIds.shift();
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 記述回答用の「もじパネル」配列を生成する（「・」はスロット側に自動固定されるため除外）
 */
export function buildKanaTilePool(answer: string, hintDistractors = ''): Array<{ id: number; char: string }> {
  const answerChars = [...answer].filter((ch) => ch !== '・');
  const isMostlyHiragana = answerChars.filter((c) => c >= 'ぁ' && c <= 'ん').length > answerChars.length / 2;
  const fallbackPool = isMostlyHiragana ? DEFAULT_HIRAGANA_POOL : DEFAULT_KATAKANA_POOL;

  // 正解が短いときはダミー4〜5文字、長いときはダミー3文字にして合計8〜14枚に収める
  const targetTotal = Math.max(8, Math.min(14, answerChars.length + (answerChars.length <= 5 ? 5 : 3)));
  const neededDistractors = Math.max(2, targetTotal - answerChars.length);

  const usedSet = new Set(answerChars);
  const candidates = [...hintDistractors, ...shuffle([...fallbackPool])].filter(
    (ch) => ch !== '・' && ch.trim().length > 0 && !usedSet.has(ch)
  );

  const pickedDistractors: string[] = [];
  for (const ch of candidates) {
    if (pickedDistractors.length >= neededDistractors) break;
    if (!pickedDistractors.includes(ch)) {
      pickedDistractors.push(ch);
    }
  }

  const combined = shuffle([...answerChars, ...pickedDistractors]);
  return combined.map((char, idx) => ({ id: idx, char }));
}

function toRuntimeFromStatic(sq: StaticKenteiQuestion): KenteiRuntimeQuestion {
  return {
    id: sq.id,
    grade: sq.grade,
    format: sq.format,
    promptFlagCode: sq.promptFlagCode,
    hintFlagCode: sq.hintFlagCode || (!sq.promptFlagCode ? sq.answerFlagCode : undefined),
    question: sq.question,
    speechQuestion: sq.question,
    choices: sq.choices ? shuffle(sq.choices) : undefined,
    writtenAnswer: sq.writtenAnswer,
    writtenDisplayAnswer: sq.writtenDisplayAnswer || sq.writtenAnswer,
    acceptedWrittenAnswers: sq.acceptedWrittenAnswers,
    tilePool:
      sq.format === 'written' && sq.writtenAnswer
        ? buildKanaTilePool(sq.writtenAnswer, sq.distractorChars)
        : undefined,
    answerFlagCode: sq.answerFlagCode,
    explanation: sq.explanation,
    speechExplanation: sq.explanation
  };
}

function getCountryPoolForGrade(grade: KenteiGradeId): CountryData[] {
  if (grade === '5') {
    return ALL_COUNTRIES.filter((c) => TIER_5_CODES.has(c.code));
  }
  if (grade === '4') {
    return ALL_COUNTRIES.filter((c) => TIER_4_CODES.has(c.code) || TIER_5_CODES.has(c.code));
  }
  if (grade === '3') {
    return ALL_COUNTRIES.filter((c) => !TIER_5_CODES.has(c.code));
  }
  // 2級・1級はマイナー国・そっくり国を中心に全域
  return ALL_COUNTRIES.filter((c) => !TIER_5_CODES.has(c.code));
}

export function pickPlausibleDistractors(target: CountryData, count: number): CountryData[] {
  // まずそっくり国旗グループに属していれば最優先でダミーに入れる（検定らしい良問になる！）
  const lookGroup = LOOKALIKE_GROUPS.find((g) => g.items.some((it) => it.code === target.code));
  const lookCodes = lookGroup
    ? lookGroup.items.map((it) => it.code).filter((cd) => cd !== target.code)
    : [];
  const lookCountries = lookCodes.map((cd) => COUNTRY_BY_CODE[cd]).filter(Boolean);

  const sameRegion = shuffle(
    ALL_COUNTRIES.filter(
      (c) => c.code !== target.code && c.region === target.region && !lookCodes.includes(c.code)
    )
  );
  const others = shuffle(
    ALL_COUNTRIES.filter(
      (c) => c.code !== target.code && c.region !== target.region && !lookCodes.includes(c.code)
    )
  );

  return [...lookCountries, ...sameRegion, ...others].slice(0, count);
}

function createDynamicChoiceQuestion(country: CountryData, grade: KenteiGradeId, modeIdx: number): KenteiRuntimeQuestion {
  const distractors = pickPlausibleDistractors(country, 3);
  const lookGroup = LOOKALIKE_GROUPS.find((g) => g.items.some((it) => it.code === country.code));
  const lookNote = lookGroup ? `（みわけポイント：${lookGroup.secretTrick}）` : '';
  const baseExplainSpeech = `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`;

  if (modeIdx % 3 === 0) {
    // パターンA：4枚の国旗画像から正しい国旗を選ぶ
    return {
      id: `dyn_pickflag_${grade}_${country.code}`,
      grade,
      format: 'choice4',
      question: `「${country.name}」（しゅと：${country.capital}）の こっきは 次の 4つの うち どれかな？`,
      speechQuestion: `${country.speechName}の こっきは どれかな？`,
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: lookGroup ? 'この こっき！' : `こっき を えらぶ`,
        flagCode: c.code,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `せいかいは「${country.name}」（しゅと：${country.capital}）！ ${country.fact} ${lookNote}`,
      speechExplanation: baseExplainSpeech
    };
  } else if (modeIdx % 3 === 1) {
    // パターンB：国旗を見て4つの国名から選ぶ
    return {
      id: `dyn_flag2name_${grade}_${country.code}`,
      grade,
      format: 'choice4',
      promptFlagCode: country.code,
      question: 'この こっきは どこの くに（ちいき）かな？',
      speechQuestion: 'この こっきは どこの くに（ちいき）かな？',
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: c.name,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `「${country.name}」（しゅと：${country.capital}）の こっきだよ！ ${country.fact} ${lookNote}`,
      speechExplanation: baseExplainSpeech
    };
  } else {
    // パターンC：特徴＆首都ヒントから国名を当てる（国旗は最初は隠し、ヒントボタンで見られる！）
    return {
      id: `dyn_feat_${grade}_${country.code}`,
      grade,
      format: 'choice4',
      hintFlagCode: country.code,
      question: `しゅとが「${country.capital}」で、「${country.feature}」で しられる くには どれかな？`,
      speechQuestion: `しゅとが ${country.capital} の くには どの こっき かな？`,
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: c.name,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `${country.name}（しゅと：${country.capital}）！ ${country.fact}`,
      speechExplanation: baseExplainSpeech
    };
  }
}

function createDynamicWrittenQuestion(country: CountryData, grade: KenteiGradeId, askWithHint: boolean): KenteiRuntimeQuestion {
  const distractors = pickPlausibleDistractors(country, 2);
  const isStKitts = country.code === 'kn';
  const distractorChars = (isStKitts ? 'イ' : '') + distractors.map((d) => d.speechName).join('');
  const lookGroup = LOOKALIKE_GROUPS.find((g) => g.items.some((it) => it.code === country.code));
  const lookItem = lookGroup?.items.find((it) => it.code === country.code);

  const extraClue = lookItem
    ? `（ヒント：${lookItem.badge} ／ しゅとは ${country.capital}）`
    : `（しゅと：${country.capital}）`;

  const question = askWithHint
    ? `【きじゅつ】この こっきの くにの なまえを こたえよう！ ${extraClue}`
    : `【きじゅつ】この こっきは どこの くにかな？ もじを ならべて こたえよう！`;

  return {
    id: `dyn_written_${grade}_${country.code}`,
    grade,
    format: 'written',
    promptFlagCode: country.code,
    question,
    speechQuestion: 'この こっきの くにの なまえを こたえよう！',
    writtenAnswer: country.speechName,
    writtenDisplayAnswer: isStKitts
      ? `${country.name}（ネイビスもOK ／ しゅと：${country.capital}）`
      : `${country.name}（しゅと：${country.capital}）`,
    acceptedWrittenAnswers: isStKitts
      ? ['セントクリストファー・ネービス', 'セントクリストファー・ネイビス']
      : undefined,
    tilePool: buildKanaTilePool(country.speechName, distractorChars),
    answerFlagCode: country.code,
    explanation: `${country.name}（しゅと：${country.capital}）！ ${lookItem ? lookItem.note + ' ' : ''}${country.fact}`,
    speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
  };
}

/**
 * 指定された級（5級〜1級）と問題数で、4択・記述の公式比率を守った試験セットを生成する
 * （その級限定の専門知識問題を最優先で採用し、残りの枠を級レベルに応じた198か国の国旗識別・記述で編成）
 */
export function buildKenteiExamQuestions(grade: KenteiGradeId, totalCount: number): KenteiRuntimeQuestion[] {
  const meta = KENTEI_GRADES.find((g) => g.id === grade) || KENTEI_GRADES[0];
  const targetWrittenCount = Math.round(totalCount * meta.writtenRatio);
  const targetChoiceCount = totalCount - targetWrittenCount;

  // 1. その級限定の厳選知識問題（直近に出ていない新鮮な問題を最優先でピック！）
  const exactStatic = prioritizeFresh(STATIC_KENTEI_QUESTIONS.filter((q) => q.grade === grade));
  const staticWritten = exactStatic.filter((q) => q.format === 'written').map(toRuntimeFromStatic);
  const staticChoice = exactStatic.filter((q) => q.format === 'choice4').map(toRuntimeFromStatic);

  const usedCountries = new Set<string>();
  const pickedWritten: KenteiRuntimeQuestion[] = [];
  const pickedChoice: KenteiRuntimeQuestion[] = [];

  for (const q of staticWritten) {
    if (pickedWritten.length >= targetWrittenCount) break;
    if (usedCountries.has(q.answerFlagCode)) continue;
    pickedWritten.push(q);
    usedCountries.add(q.answerFlagCode);
  }

  for (const q of staticChoice) {
    if (pickedChoice.length >= targetChoiceCount) break;
    if (usedCountries.has(q.answerFlagCode)) continue;
    pickedChoice.push(q);
    usedCountries.add(q.answerFlagCode);
  }

  // 2. 本番フル模試（40〜100問）の残りの枠を、級レベルに応じた198か国の国旗識別＆国名記述で埋める
  const primaryPool = shuffle(
    getCountryPoolForGrade(grade).filter((c) => !usedCountries.has(c.code))
  );
  const fallbackPool = shuffle(
    ALL_COUNTRIES.filter((c) => !usedCountries.has(c.code) && !primaryPool.some((p) => p.code === c.code))
  );
  const dynamicCandidates = [...primaryPool, ...fallbackPool];

  const writtenCandidates = dynamicCandidates.filter((c) => c.speechName.length <= 12);
  let wIdx = 0;
  while (pickedWritten.length < targetWrittenCount && wIdx < writtenCandidates.length) {
    const c = writtenCandidates[wIdx++];
    usedCountries.add(c.code);
    const isTwin = LOOKALIKE_GROUPS.some((g) => g.items.some((it) => it.code === c.code));
    pickedWritten.push(createDynamicWrittenQuestion(c, grade, isTwin || grade === '3'));
  }

  const choiceCandidates = dynamicCandidates.filter((c) => !usedCountries.has(c.code));
  let cIdx = 0;
  while (pickedChoice.length < targetChoiceCount && cIdx < choiceCandidates.length) {
    const c = choiceCandidates[cIdx++];
    usedCountries.add(c.code);
    pickedChoice.push(createDynamicChoiceQuestion(c, grade, cIdx));
  }

  const finalExam = shuffle([...pickedChoice, ...pickedWritten]);
  recordAskedIds(finalExam);
  return finalExam;
}

/**
 * モチーフ＆そっくり国旗 テーマ別特訓ドリル（10問）を生成する
 */
export function buildKenteiDrillQuestions(drillId: KenteiDrillId, totalCount = 10): KenteiRuntimeQuestion[] {
  const staticMatches = prioritizeFresh(
    STATIC_KENTEI_QUESTIONS.filter((q) => q.drillTag === drillId)
  ).map(toRuntimeFromStatic);

  const result: KenteiRuntimeQuestion[] = [];
  const usedCodes = new Set<string>();
  for (const sq of staticMatches) {
    if (result.length >= totalCount) break;
    if (usedCodes.has(sq.answerFlagCode)) continue;
    usedCodes.add(sq.answerFlagCode);
    result.push(sq);
  }

  if (result.length < totalCount && drillId === 'lookalikes') {
    const groups = shuffle(LOOKALIKE_GROUPS);
    for (const g of groups) {
      if (result.length >= totalCount) break;
      const targetItem = g.items[Math.floor(Math.random() * g.items.length)];
      const country = COUNTRY_BY_CODE[targetItem.code];
      if (!country || usedCodes.has(country.code)) continue;
      usedCodes.add(country.code);
      result.push(createDynamicChoiceQuestion(country, '2', 0));
    }
  }

  if (result.length < totalCount) {
    const catMap: Record<KenteiDrillId, string[]> = {
      sky_celestial: ['sun', 'moon_star'],
      living_nature: ['animals', 'plants'],
      weapon_crown_cross: ['crown_weapon', 'cross'],
      lookalikes: ['pan_colors'],
      history_master: ['unique_records', 'pan_colors']
    };
    const catIds = catMap[drillId] || [];
    const entries = shuffle(
      MOTIF_CATEGORIES.filter((mc) => catIds.includes(mc.id)).flatMap((mc) => mc.entries)
    );

    for (const ent of entries) {
      if (result.length >= totalCount) break;
      const country = COUNTRY_BY_CODE[ent.code];
      if (!country || usedCodes.has(country.code)) continue;
      usedCodes.add(country.code);
      const distractors = pickPlausibleDistractors(country, 3);
      result.push({
        id: `drill_motif_${ent.code}`,
        grade: '2',
        format: 'choice4',
        hintFlagCode: country.code,
        question: `【モチーフ特訓】「${ent.badge}（${ent.point.slice(0, 26)}…）」という 特徴を もつ こっきは どこの くにかな？`,
        speechQuestion: 'この デザインと 特徴を もつ こっきは どれかな？',
        choices: shuffle([country, ...distractors]).map((c) => ({
          label: c.name,
          isCorrect: c.code === country.code
        })),
        answerFlagCode: country.code,
        explanation: `${country.name}！ ${ent.point}`,
        speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
      });
    }
  }

  const finalDrill = shuffle(result);
  recordAskedIds(finalDrill);
  return finalDrill;
}
