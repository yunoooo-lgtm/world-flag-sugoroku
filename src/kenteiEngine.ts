import { ALL_COUNTRIES, COUNTRY_BY_CODE } from './countries';
import { LOOKALIKE_GROUPS, MOTIF_CATEGORIES } from './kenteiEncyclopedia';
import { STATIC_KENTEI_QUESTIONS, StaticKenteiQuestion } from './kenteiQuestions';
import { CountryData, KenteiDrillId, KenteiGradeId } from './types';

export interface KenteiRuntimeQuestion {
  id: string;
  grade: KenteiGradeId;
  format: 'choice4' | 'written';
  promptFlagCode?: string;
  hintFlagCode?: string;
  question: string;
  speechQuestion: string | string[];
  choices?: Array<{
    label: string;
    flagCode?: string;
    isCorrect: boolean;
  }>;
  writtenAnswer?: string;
  writtenDisplayAnswer?: string;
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
  writtenRatio: number; // 0..0.5
  passRate: number;     // 0.8 (80%)
  themeColor: string;
}

export const KENTEI_GRADES: KenteiGradeMeta[] = [
  {
    id: '5',
    badgeIcon: '🌱',
    title: '5きゅう（入門）',
    subtitle: '4たく のみ！ ゆうめいな くに・きほんの デザイン',
    writtenRatio: 0,
    passRate: 0.8,
    themeColor: '#20c997'
  },
  {
    id: '4',
    badgeIcon: '🍀',
    title: '4きゅう（初級）',
    subtitle: '4たく のみ！ いろわけ・動植物モチーフ・中堅国',
    writtenRatio: 0,
    passRate: 0.8,
    themeColor: '#339af0'
  },
  {
    id: '3',
    badgeIcon: '🥉',
    title: '3きゅう（中級）',
    subtitle: '4たく＋きじゅつ（35%）！ こっきの 意味と れきし',
    writtenRatio: 0.35,
    passRate: 0.8,
    themeColor: '#ff922b'
  },
  {
    id: '2',
    badgeIcon: '🥈',
    title: '2きゅう（上級）',
    subtitle: '4たく＋きじゅつ（45%）！ 伝統シンボル・そっくり旗',
    writtenRatio: 0.45,
    passRate: 0.8,
    themeColor: '#845ef7'
  },
  {
    id: '1',
    badgeIcon: '👑',
    title: '1きゅう（マスター）',
    subtitle: '4たく50%＋きじゅつ50%！ 世界唯一・超難関ディテール',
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

function pickPlausibleDistractors(target: CountryData, count: number): CountryData[] {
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
  const distractorChars = distractors.map((d) => d.speechName).join('');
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
    writtenDisplayAnswer: `${country.name}（しゅと：${country.capital}）`,
    tilePool: buildKanaTilePool(country.speechName, distractorChars),
    answerFlagCode: country.code,
    explanation: `${country.name}（しゅと：${country.capital}）！ ${lookItem ? lookItem.note + ' ' : ''}${country.fact}`,
    speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
  };
}

/**
 * 指定された級（5級〜1級）と問題数（10 / 30 / 50）で、4択・記述の黄金比を守った試験セットを生成する
 */
export function buildKenteiExamQuestions(grade: KenteiGradeId, totalCount: number): KenteiRuntimeQuestion[] {
  const meta = KENTEI_GRADES.find((g) => g.id === grade) || KENTEI_GRADES[0];
  const targetWrittenCount = Math.round(totalCount * meta.writtenRatio);
  const targetChoiceCount = totalCount - targetWrittenCount;

  // 1. その級の厳選問題（足りなければ1つ下の級の良問も少し混ぜる）
  const exactStatic = shuffle(STATIC_KENTEI_QUESTIONS.filter((q) => q.grade === grade));
  const neighborGrade: KenteiGradeId | null =
    grade === '1' ? '2' : grade === '2' ? '3' : grade === '3' ? '4' : null;
  const subStatic = neighborGrade
    ? shuffle(STATIC_KENTEI_QUESTIONS.filter((q) => q.grade === neighborGrade))
    : [];

  const staticWritten = [
    ...exactStatic.filter((q) => q.format === 'written'),
    ...subStatic.filter((q) => q.format === 'written')
  ].map(toRuntimeFromStatic);

  const staticChoice = [
    ...exactStatic.filter((q) => q.format === 'choice4'),
    ...subStatic.filter((q) => q.format === 'choice4')
  ].map(toRuntimeFromStatic);

  const usedCountries = new Set<string>();
  const pickedWritten: KenteiRuntimeQuestion[] = [];
  const pickedChoice: KenteiRuntimeQuestion[] = [];

  for (const q of staticWritten) {
    if (pickedWritten.length >= targetWrittenCount) break;
    pickedWritten.push(q);
    usedCountries.add(q.answerFlagCode);
  }

  for (const q of staticChoice) {
    if (pickedChoice.length >= targetChoiceCount) break;
    pickedChoice.push(q);
    usedCountries.add(q.answerFlagCode);
  }

  // 2. 残りの枠を198か国＆そっくり国旗・モチーフから動的生成して毎回新鮮な試験にする！
  const dynamicCandidates = shuffle(
    getCountryPoolForGrade(grade).filter((c) => !usedCountries.has(c.code))
  );

  // 記述用は12文字以内の組み立てやすい国名を優先
  const writtenCandidates = dynamicCandidates.filter((c) => c.speechName.length <= 12);
  let wIdx = 0;
  while (pickedWritten.length < targetWrittenCount && wIdx < writtenCandidates.length) {
    const c = writtenCandidates[wIdx++];
    usedCountries.add(c.code);
    // そっくり国旗（チャドvsルーマニア等）は画像だけだと見分け不能にならないよう公式ヒントを添える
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

  // 本物の検定らしく「前半に4択、後半に記述」（またはシャッフル）→ 5歳児が飽きないよう適度にミックスしつつ前半やや4択多めに配置
  return shuffle([...pickedChoice, ...pickedWritten]);
}

/**
 * モチーフ＆そっくり国旗 テーマ別特訓ドリル（10問）を生成する
 */
export function buildKenteiDrillQuestions(drillId: KenteiDrillId, totalCount = 10): KenteiRuntimeQuestion[] {
  const staticMatches = shuffle(
    STATIC_KENTEI_QUESTIONS.filter((q) => q.drillTag === drillId)
  ).map(toRuntimeFromStatic);

  const result: KenteiRuntimeQuestion[] = staticMatches.slice(0, totalCount);
  const usedCodes = new Set(result.map((r) => r.answerFlagCode));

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

  return shuffle(result);
}
