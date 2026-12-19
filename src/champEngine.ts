import { buildChampExtraKnowledgeRuntime } from './champKnowledgeBank';
import { ALL_COUNTRIES, COUNTRY_BY_CODE } from './countries';
import { LOOKALIKE_GROUPS, MOTIF_CATEGORIES } from './kenteiEncyclopedia';
import { KenteiRuntimeQuestion, MotifZoomView, pickPlausibleDistractors } from './kenteiEngine';
import { STATIC_KENTEI_QUESTIONS, StaticKenteiQuestion } from './kenteiQuestions';
import { ChampCategoryId, ChampCourseId, CountryData } from './types';

export interface ChampCourseMeta {
  id: ChampCourseId;
  icon: string;
  title: string;
  subtitle: string;
  questionCount: number;
  timeLimitSec: number | null;
  themeColor: string;
}

export const CHAMP_COURSES: ChampCourseMeta[] = [
  {
    id: 'sprint30',
    icon: '⚡',
    title: 'スピード特訓 30問',
    subtitle: '30点満点チャレンジ！ 毎日の瞬発力ウォーミングアップ',
    questionCount: 30,
    timeLimitSec: 5 * 60,
    themeColor: '#20c997'
  },
  {
    id: 'half100',
    icon: '🔥',
    title: 'ハーフ選手権 100問',
    subtitle: '15分タイマー・100点満点！ 本番ペース（1問9秒）を体で覚える',
    questionCount: 100,
    timeLimitSec: 15 * 60,
    themeColor: '#ff922b'
  },
  {
    id: 'official300',
    icon: '👑',
    title: '公式ほんばん 国旗選手権 300問',
    subtitle: '40分タイマー・オール4択300点満点！ 全198か国・地域フル出題！',
    questionCount: 300,
    timeLimitSec: 40 * 60,
    themeColor: '#e03131'
  }
];

export interface ChampCategoryMeta {
  id: Exclude<ChampCategoryId, 'all_mix'>;
  icon: string;
  title: string;
  subtitle: string;
  questionCount: number;
}

export const CHAMP_DRILL_CATEGORIES: ChampCategoryMeta[] = [
  {
    id: 'flag_to_name',
    icon: '🏳️',
    title: '① 国旗 → 国名 スピード25問',
    subtitle: '国旗を見て瞬時に国名を選ぶ！ そっくり国旗の紛らわしい4択つき',
    questionCount: 25
  },
  {
    id: 'name_to_flag',
    icon: '🗺️',
    title: '② 国名 → 国旗 スピード25問',
    subtitle: '首都ヒントなし！ 国名だけを見て4枚の国旗から正しい1枚を選ぶ',
    questionCount: 25
  },
  {
    id: 'motif_to_name',
    icon: '🔍',
    title: '③ 部分モチーフ拡大 → 国名 25問',
    subtitle: '太陽・月・星・動植物・王冠・武器の切り抜き拡大＆特徴から国名を当てる！',
    questionCount: 25
  },
  {
    id: 'origin_knowledge',
    icon: '📜',
    title: '④ 国旗の由来・デザイン知識 25問',
    subtitle: '色の意味・歴史エピソード・旗章学知識をオール4択で完全制覇！',
    questionCount: 25
  }
];

type MotifGroupTag = 'sun_moon_star' | 'animal_bird' | 'plant_tree' | 'crown_weapon_emblem';

interface MotifZoomEntry extends MotifZoomView {
  code: string;
  group: MotifGroupTag;
  motifLabel: string;
}

/**
 * 全SVG（viewBox 640x480）の実座標を検証した72か国・地域の「部分モチーフ切り抜き拡大」定義
 */
export const MOTIF_ZOOM_ENTRIES: MotifZoomEntry[] = [
  // ☀️🌙⭐ 太陽・月・星モチーフ
  { code: 'ar', xPct: 50, yPct: 50, scale: 3.2, group: 'sun_moon_star', motifLabel: '32本の光をだす顔つきの「五月の太陽」' },
  { code: 'uy', xPct: 21, yPct: 28, scale: 2.9, group: 'sun_moon_star', motifLabel: '左上の16本の光をだす「五月の太陽」' },
  { code: 'tw', xPct: 28, yPct: 25, scale: 2.8, group: 'sun_moon_star', motifLabel: '青い空に12本の白い光を放つ太陽（青天白日）' },
  { code: 'ag', xPct: 50, yPct: 28, scale: 2.7, group: 'sun_moon_star', motifLabel: '黒い空から昇る7つの光線の金色の太陽' },
  { code: 'ph', xPct: 19, yPct: 50, scale: 2.8, group: 'sun_moon_star', motifLabel: '白い三角の中の8本光の太陽と星' },
  { code: 'rw', xPct: 80, yPct: 26, scale: 3.0, group: 'sun_moon_star', motifLabel: '右上に輝く24本光の金色の太陽' },
  { code: 'na', xPct: 20, yPct: 27, scale: 2.9, group: 'sun_moon_star', motifLabel: '青い三角の中で輝く12本光の金の太陽' },
  { code: 'kg', xPct: 50, yPct: 50, scale: 2.9, group: 'sun_moon_star', motifLabel: '40本光の太陽と移動式住居ユルトの天井模様' },
  { code: 'my', xPct: 25, yPct: 27, scale: 2.7, group: 'sun_moon_star', motifLabel: '紺色のカントンに輝く三日月と14角の星' },
  { code: 'np', xPct: 32, yPct: 52, scale: 2.4, group: 'sun_moon_star', motifLabel: '上下に並んだ白い月と太陽のシンボル' },
  { code: 'br', xPct: 50, yPct: 50, scale: 2.6, group: 'sun_moon_star', motifLabel: '27個の星と白い帯が描かれた青い天球' },
  { code: 'il', xPct: 50, yPct: 50, scale: 2.8, group: 'sun_moon_star', motifLabel: '2つの正三角形を重ねた青い六芒星（ダビデの星）' },
  { code: 'et', xPct: 50, yPct: 50, scale: 2.7, group: 'sun_moon_star', motifLabel: '青い円盤に描かれた黄金の五芒星と光線' },
  { code: 'ma', xPct: 50, yPct: 50, scale: 3.0, group: 'sun_moon_star', motifLabel: '赤地に一筆書きで描かれた緑の五芒星' },
  { code: 'bi', xPct: 50, yPct: 50, scale: 2.8, group: 'sun_moon_star', motifLabel: '白い円の中に並ぶ緑ふちの赤い六角星3つ' },
  { code: 'tn', xPct: 50, yPct: 50, scale: 2.8, group: 'sun_moon_star', motifLabel: '白い円の中に描かれた赤い三日月と五稜星' },
  { code: 'uz', xPct: 24, yPct: 20, scale: 2.8, group: 'sun_moon_star', motifLabel: '水色の空に浮かぶ白い三日月と12個の星' },
  { code: 'km', xPct: 18, yPct: 50, scale: 2.7, group: 'sun_moon_star', motifLabel: '緑の三角形の中の白い三日月と縦に並ぶ4つの星' },

  // 🦁🦅🐉 動物・鳥・竜モチーフ
  { code: 'bt', xPct: 50, yPct: 50, scale: 2.4, group: 'animal_bird', motifLabel: '4本の足で宝玉をつかむ白い雷龍（ドゥルク）' },
  { code: 'lk', xPct: 66, yPct: 50, scale: 2.4, group: 'animal_bird', motifLabel: '右前足で剣を握る金色のライオンと菩提樹の葉' },
  { code: 'ug', xPct: 50, yPct: 50, scale: 3.2, group: 'animal_bird', motifLabel: '片足を前に上げた国鳥ホオジロカンムリヅル' },
  { code: 'dm', xPct: 50, yPct: 50, scale: 2.9, group: 'animal_bird', motifLabel: '紫色の胸をもつ国鳥ミカドボウシインコ（シスロウオウム）' },
  { code: 'mx', xPct: 50, yPct: 50, scale: 3.0, group: 'animal_bird', motifLabel: 'サボテンの上でヘビをくわえるワシ' },
  { code: 'eg', xPct: 50, yPct: 50, scale: 3.1, group: 'animal_bird', motifLabel: '胸に盾をつけた黄金の「サラディンの鷲」' },
  { code: 'al', xPct: 50, yPct: 50, scale: 2.6, group: 'animal_bird', motifLabel: '赤地に翼を広げる黒い「双頭の鷲」' },
  { code: 'me', xPct: 50, yPct: 50, scale: 2.6, group: 'animal_bird', motifLabel: '王冠をいただき王笏と宝珠を持つ金色の「双頭の鷲」' },
  { code: 'pg', xPct: 72, yPct: 34, scale: 2.6, group: 'animal_bird', motifLabel: '飾り羽を広げて飛ぶ黄色のゴクラクチョウ（極楽鳥）' },
  { code: 'ec', xPct: 50, yPct: 48, scale: 2.8, group: 'animal_bird', motifLabel: '盾の上で大きく翼を広げるアンデスコンドル' },
  { code: 'gt', xPct: 50, yPct: 50, scale: 2.9, group: 'animal_bird', motifLabel: '独立の巻物にとまる緑の美しい国鳥ケツァール' },
  { code: 'zw', xPct: 17, yPct: 50, scale: 2.9, group: 'animal_bird', motifLabel: '赤い星の上に立つ古代石像「ジンバブエ・バード」' },
  { code: 'zm', xPct: 82, yPct: 24, scale: 2.9, group: 'animal_bird', motifLabel: '右上の空を羽ばたくオレンジ色のサンショクウミワシ' },
  { code: 'ki', xPct: 50, yPct: 30, scale: 2.6, group: 'animal_bird', motifLabel: '昇る朝日の上を飛ぶ金色の海鳥グンカンドリ' },
  { code: 'kz', xPct: 50, yPct: 53, scale: 2.6, group: 'animal_bird', motifLabel: '32本光の太陽の下を大きく翼を広げて飛ぶステップワシ' },
  { code: 'md', xPct: 50, yPct: 50, scale: 2.8, group: 'animal_bird', motifLabel: '十字をくわえたワシと胸のオーロックス（野牛）の盾' },
  { code: 'rs', xPct: 33, yPct: 50, scale: 2.5, group: 'animal_bird', motifLabel: '金色の王冠と白い「双頭の鷲」の国章' },
  { code: 'fj', xPct: 75, yPct: 50, scale: 2.6, group: 'animal_bird', motifLabel: '金のライオン・サトウキビ・ヤシ・白いハトの盾紋章' },

  // 🌲🍁🌿 植物・木・スパイスモチーフ
  { code: 'ca', xPct: 50, yPct: 50, scale: 2.4, group: 'plant_tree', motifLabel: '11個の突起をもつ赤いサトウカエデ（メープル）の葉' },
  { code: 'lb', xPct: 50, yPct: 50, scale: 2.7, group: 'plant_tree', motifLabel: '白い帯の中央に大きくそびえる緑のレバノン杉' },
  { code: 'gd', xPct: 15, yPct: 50, scale: 3.4, group: 'plant_tree', motifLabel: '緑の三角の中に描かれた特産スパイス「ナツメグ」の実' },
  { code: 'cy', xPct: 50, yPct: 52, scale: 2.4, group: 'plant_tree', motifLabel: '銅色の島の地図シルエットと2本のオリーブの枝' },
  { code: 'er', xPct: 22, yPct: 50, scale: 2.7, group: 'plant_tree', motifLabel: '赤い三角の中の金色のオリーブのリース（輪）と枝' },
  { code: 'gq', xPct: 50, yPct: 50, scale: 2.9, group: 'plant_tree', motifLabel: '歴史ある「パンヤの木（絹綿の木）」の盾と6つの星' },
  { code: 'ht', xPct: 50, yPct: 50, scale: 3.1, group: 'plant_tree', motifLabel: 'てっぺんに自由の帽子をのせたヤシの木と大砲' },
  { code: 'bz', xPct: 50, yPct: 50, scale: 2.5, group: 'plant_tree', motifLabel: 'マホガニーの大木と斧・オールを持つ2人の木こり' },

  // ⚔️👑🛡️ 王冠・武器・盾・伝統シンボル・建物モチーフ
  { code: 'om', xPct: 13, yPct: 22, scale: 3.0, group: 'crown_weapon_emblem', motifLabel: '左上に描かれた伝統の短剣「ハンジャル」と2本の剣' },
  { code: 'mz', xPct: 19, yPct: 50, scale: 2.8, group: 'crown_weapon_emblem', motifLabel: '自動小銃AK-47・農具のクワ・開いた本が重なるシンボル' },
  { code: 'ao', xPct: 50, yPct: 50, scale: 2.7, group: 'crown_weapon_emblem', motifLabel: '半分の歯車（工業）と山刀マチェーテ（農業）と星' },
  { code: 'sa', xPct: 50, yPct: 52, scale: 2.3, group: 'crown_weapon_emblem', motifLabel: 'アラビア語の聖なる文字（シャハーダ）と白い剣' },
  { code: 'ke', xPct: 50, yPct: 50, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: 'マサイ族の赤・白・黒の盾とクロスした2本の白い槍' },
  { code: 'sz', xPct: 50, yPct: 50, scale: 2.4, group: 'crown_weapon_emblem', motifLabel: '白と黒の牛皮の盾と槍、青い羽根かざり' },
  { code: 'li', xPct: 22, yPct: 22, scale: 3.1, group: 'crown_weapon_emblem', motifLabel: '五輪をきっかけに左上へ追加された金色の王冠' },
  { code: 'tj', xPct: 50, yPct: 50, scale: 2.9, group: 'crown_weapon_emblem', motifLabel: '金色の王冠とアーチ状に並ぶ7つの星' },
  { code: 'bb', xPct: 50, yPct: 50, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '先端だけ描かれた海の神の三叉の矛「トライデント」' },
  { code: 'ls', xPct: 50, yPct: 50, scale: 3.0, group: 'crown_weapon_emblem', motifLabel: '黒いシルエットの伝統的なわら帽子「モコロトロ」' },
  { code: 'mt', xPct: 14, yPct: 20, scale: 3.1, group: 'crown_weapon_emblem', motifLabel: '左上に描かれた銀色の勇気の勲章「ジョージ・クロス」' },
  { code: 'va', xPct: 69, yPct: 50, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: '交差する金と銀の「天国のカギ」と三重の教皇冠' },
  { code: 'pt', xPct: 39, yPct: 50, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '大航海時代の金色の天体観測器具「渾天儀」と赤白の盾' },
  { code: 'es', xPct: 33, yPct: 50, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '王冠をいただいた盾と左右の「ヘラクレスの柱」' },
  { code: 'kh', xPct: 50, yPct: 50, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '赤い帯の中央にそびえる3つの塔の「アンコール・ワット」' },
  { code: 'sm', xPct: 50, yPct: 50, scale: 2.7, group: 'crown_weapon_emblem', motifLabel: '山の上の3つの塔と王冠・「LIBERTAS（自由）」のリボン' },
  { code: 'ad', xPct: 50, yPct: 50, scale: 2.7, group: 'crown_weapon_emblem', motifLabel: '司教冠や2頭の赤い牛が描かれた四分割の伝統紋章' },
  { code: 'hr', xPct: 50, yPct: 48, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '赤白25マスのチェック模様の盾と5つの歴史地域紋章の冠' },
  { code: 'si', xPct: 25, yPct: 28, scale: 3.2, group: 'crown_weapon_emblem', motifLabel: '青い盾に描かれた3つの峰の最高峰「トリグラウ山」と3つ星' },
  { code: 'sk', xPct: 31, yPct: 50, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '青い3つの山の上に立つ白い「複十字（ダブルクロス）」' },
  { code: 'lc', xPct: 50, yPct: 52, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: '水色の海にそびえる黒と金の双子の火山「ピトン山」' },
  { code: 'xk', xPct: 50, yPct: 50, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: '青地に描かれた金色の国土シルエットと6つの白い星' },
  { code: 'kr', xPct: 50, yPct: 50, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: '赤と青の「太極」と四隅の黒い棒模様「卦（け）」' },
  { code: 'in', xPct: 50, yPct: 50, scale: 3.1, group: 'crown_weapon_emblem', motifLabel: '24本のスポークをもつ紺色の「アショーカ王の法輪（チャクラ）」' },
  { code: 'mn', xPct: 17, yPct: 52, scale: 2.6, group: 'crown_weapon_emblem', motifLabel: '火・太陽・月・陰陽を組み合わせた金色の伝統シンボル「ソヨンボ」' },
  { code: 'tm', xPct: 21, yPct: 50, scale: 2.5, group: 'crown_weapon_emblem', motifLabel: '縦に5つ並んだ世界一緻密な絨毯（じゅうたん）伝統文様「ギュル」' },
  { code: 'ir', xPct: 50, yPct: 50, scale: 3.0, group: 'crown_weapon_emblem', motifLabel: '剣と4つの三日月を組み合わせた赤いチューリップ型の国章' },
  { code: 'py', xPct: 50, yPct: 50, scale: 3.1, group: 'crown_weapon_emblem', motifLabel: '表と裏で図柄が変わる円形紋章（表：五月の星とオリーブ・ヤシ）' },
  { code: 'do', xPct: 50, yPct: 50, scale: 3.2, group: 'crown_weapon_emblem', motifLabel: '白い十字の中央に置かれた「開いた聖書」と金の十字架の紋章' }
];

/**
 * 既存の記述問題（written）のうち既存4択と完全重複するIDは除外
 */
const DUPLICATE_WRITTEN_IDS = new Set([
  'k3_w_kaede',
  'k3_w_nisshoki',
  'k3_wt_seijoki',
  'k3_wt_unionjack',
  'k2_wt_dannebrog'
]);

/**
 * 特定国ではなく国際マナー・一般旗章学を問う問題ID（国の出現枠を消費しない独立トピック）
 */
const GENERAL_PROTOCOL_STATIC_IDS = new Set([
  'k5_most_popular_color_red',
  'k4_protocol_rainy_day',
  'k3_protocol_guest_left',
  'k3_protocol_alphabet_order'
]);

/**
 * 国コードが異なっても実質「同じ系統・同じ専門用語・同じ比較ペア」を問う横断トピックマップ
 * 1回の試験では同じトピックグループから最大1問しか出題しない！
 */
function resolveCrossTopicGroup(rawId: string, questionText: string): string | null {
  const id = rawId.replace(/^champ_(?:know|conv)_/, '');
  if (id === 'k4_nordic_cross' || id === 'k2_wt_scandinavia' || questionText.includes('スカンジナビア十字')) {
    return 'cross:nordic_cross';
  }
  if (questionText.includes('パン・アフリカ') || questionText.includes('汎アフリカ') || id === 'k2_wt_panafrica') {
    return 'cross:pan_african';
  }
  if (questionText.includes('パン・アラブ') || questionText.includes('汎アラブ') || id === 'k2_wt_panarab') {
    return 'cross:pan_arab';
  }
  if (questionText.includes('汎スラブ')) {
    return 'cross:pan_slavic';
  }
  if (id === 'k5_southerncross' || id === 'k3_wt_minamijujisei') {
    return 'cross:southern_cross_name';
  }
  if (questionText.includes('五月の太陽') || id === 'k1_wt_sunofmay') {
    return 'cross:sun_of_may';
  }
  if (questionText.includes('正方形') && (questionText.includes('スイス') || questionText.includes('バチカン'))) {
    return 'cross:square_two_flags';
  }
  if (questionText.includes('地図') && (questionText.includes('キプロス') || questionText.includes('コソボ'))) {
    return 'cross:map_two_flags';
  }
  if (questionText.includes('チャド') && questionText.includes('ルーマニア')) {
    return 'cross:chad_romania';
  }
  if (questionText.includes('アイルランド') && questionText.includes('コートジボワール')) {
    return 'cross:ireland_cotedivoire';
  }
  if (questionText.includes('インドネシア') && (questionText.includes('モナコ') || questionText.includes('ポーランド'))) {
    return 'cross:id_mc_pl';
  }
  return null;
}

const WRITTEN_TERM_DISTRACTORS: Record<string, { correctLabel: string; distractors: [string, string, string]; cleanQuestion?: string }> = {
  k2_w_taegukgi: {
    correctLabel: 'たいきょくき（太極旗）',
    distractors: ['ごせいこうき（五星紅旗）', 'にっしょうき（日章旗）', 'せいじょうき（星条旗）'],
    cleanQuestion: 'かんこく（韓国）の こっきの 正式な よびなは、まんなかの あかと あおの まるから なんと よばれる？'
  },
  k2_w_khanjar: {
    correctLabel: 'ハンジャル',
    distractors: ['マチェーテ', 'トライデント', 'ククリ刀']
  },
  k3_wt_tricolore: {
    correctLabel: 'トリコロール',
    distractors: ['スカンジナビア', 'ユニオン・ジャック', 'バイカラー']
  },
  k3_wt_minamijujisei: {
    correctLabel: 'みなみじゅうじせい（南十字星）',
    distractors: ['ほくとしちせい（北斗七星）', 'オリオンざ（オリオン座）', 'ごがつのたいよう（五月の太陽）']
  },
  k3_wt_angkorwat: {
    correctLabel: 'アンコール・ワット',
    distractors: ['タージ・マハル', 'ボロブドゥール', 'パルテノン神殿']
  },
  k3_wt_gokurakucho: {
    correctLabel: 'ゴクラクチョウ（極楽鳥）',
    distractors: ['ケツァール', 'ホオジロカンムリヅル', 'グンカンドリ']
  },
  k2_wt_soyombo: {
    correctLabel: 'ソヨンボ',
    distractors: ['チャクラ（法輪）', 'ギュル', 'たいきょく（太極）']
  },
  k2_wt_quetzal: {
    correctLabel: 'ケツァール',
    distractors: ['ゴクラクチョウ', 'シスロウオウム', 'アンデスコンドル']
  },
  k2_wt_nutmeg: {
    correctLabel: 'ナツメグ',
    distractors: ['カカオ', 'シナモン', 'オリーブ']
  },
  k2_wt_machete: {
    correctLabel: 'マチェーテ',
    distractors: ['ハンジャル', 'トライデント', 'ハルバード']
  },
  k2_wt_mokorotlo: {
    correctLabel: 'モコロトロ',
    distractors: ['ソンブレロ', 'ユルト', 'ターバン']
  },
  k2_wt_scandinavia: {
    correctLabel: 'スカンジナビア十字',
    distractors: ['聖ゲオルギウス十字', 'ジョージ・クロス', 'マルタ十字'],
    cleanQuestion: '北欧の こっきに 共通する、たての 線が すこし ポール側（左）に よった 十字を なんと よぶ？'
  },
  k2_wt_panafrica: {
    correctLabel: 'パン・アフリカしょく（汎アフリカ色）',
    distractors: ['パン・アラブしょく（汎アラブ色）', 'はんスラブしょく（汎スラブ色）', 'トリコロールしょく'],
    cleanQuestion: 'エチオピアの こっきが お手本になった「みどり・きいろ・あか」の 組み合わせを なんと よぶ？'
  },
  k2_wt_panarab: {
    correctLabel: 'パン・アラブしょく（汎アラブ色）',
    distractors: ['パン・アフリカしょく（汎アフリカ色）', 'はんスラブしょく（汎スラブ色）', 'イスラムグリーンしょく'],
    cleanQuestion: 'ヨルダンや クウェートなどに 共通する「あか・しろ・くろ・みどり」の 4色を なんと よぶ？'
  },
  k1_wt_georgecross: {
    correctLabel: 'ジョージ・クロス',
    distractors: ['ヴィクトリア・クロス', 'マルタ十字', 'サザンクロス']
  },
  k1_wt_yurt: {
    correctLabel: 'ユルト',
    distractors: ['ティピー', 'イグルー', 'モコロトロ']
  },
  k1_wt_gul: {
    correctLabel: 'ギュル',
    distractors: ['ソヨンボ', 'アラベスク', 'チャクラ']
  },
  k1_wt_triglav: {
    correctLabel: 'トリグラウ山',
    distractors: ['ピトン山', 'マッターホルン', 'モンブラン'],
    cleanQuestion: 'スロベニアの こっきの 左上の 青い盾に えがかれている、3つの 峰（みね）を もつ 最高峰の 山の なまえは？'
  },
  k1_wt_pitons: {
    correctLabel: 'ピトン山',
    distractors: ['トリグラウ山', 'キリマンジャロ', 'マウナケア山'],
    cleanQuestion: 'セントルシアの 水色の こっきの まんなかに 黒と金の 三角形で えがかれている、世界遺産の ふたごの 火山の なまえは？'
  },
  k1_wt_kontengi: {
    correctLabel: 'こんてんぎ（渾天儀）',
    distractors: ['らしんばん（羅針盤）', 'ろくぶんぎ（六分儀）', 'ひどけい（日時計）']
  },
  k1_wt_sunofmay: {
    correctLabel: 'ごがつのたいよう（五月の太陽）',
    distractors: ['じゅうにっこうのたいよう', 'アンデスのたいよう', 'インカのたいよう']
  },
  k1_wt_trident: {
    correctLabel: 'トライデント',
    distractors: ['ハンジャル', 'マチェーテ', 'ハルバード']
  },
  k1_wt_gunkandori: {
    correctLabel: 'グンカンドリ',
    distractors: ['ゴクラクチョウ', 'アホウドリ', 'アンデスコンドル']
  }
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const recentChampIds: string[] = [];
const MAX_CHAMP_RECENT = 220;

function prioritizeChampFresh<T extends { id: string }>(items: T[]): T[] {
  const recentSet = new Set(recentChampIds);
  const fresh = shuffle(items.filter((x) => !recentSet.has(x.id)));
  const seen = shuffle(items.filter((x) => recentSet.has(x.id)));
  return [...fresh, ...seen];
}

function recordChampAsked(questions: Array<{ id: string }>): void {
  for (const q of questions) {
    const idx = recentChampIds.indexOf(q.id);
    if (idx >= 0) recentChampIds.splice(idx, 1);
    recentChampIds.push(q.id);
  }
  while (recentChampIds.length > MAX_CHAMP_RECENT) {
    recentChampIds.shift();
  }
}

/**
 * ① 国旗 → 国名（全198か国・地域プール）
 */
function buildFlagToNamePool(): KenteiRuntimeQuestion[] {
  return ALL_COUNTRIES.map((country) => {
    const distractors = pickPlausibleDistractors(country, 3);
    const lookGroup = LOOKALIKE_GROUPS.find((g) => g.items.some((it) => it.code === country.code));
    const lookNote = lookGroup ? `（みわけポイント：${lookGroup.secretTrick}）` : '';
    const qPrompt = lookGroup
      ? '【そっくり旗に注意！】この こっきは どこの くに（ちいき）かな？'
      : 'この こっきは どこの くに（ちいき）かな？';

    return {
      id: `champ_f2n_${country.code}`,
      grade: '1',
      format: 'choice4',
      champCategory: 'flag_to_name',
      promptFlagCode: country.code,
      question: qPrompt,
      speechQuestion: 'この こっきは どこの くに（ちいき）かな？',
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: c.name,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `「${country.name}」（しゅと：${country.capital}）の こっきだよ！ ${country.fact} ${lookNote}`,
      speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
    };
  });
}

/**
 * ② 国名 → 国旗（首都ヒントなし・ガチ選手権仕様・全198か国・地域プール）
 */
function buildNameToFlagPool(): KenteiRuntimeQuestion[] {
  return ALL_COUNTRIES.map((country) => {
    const distractors = pickPlausibleDistractors(country, 3);
    const lookGroup = LOOKALIKE_GROUPS.find((g) => g.items.some((it) => it.code === country.code));
    const lookNote = lookGroup ? `（みわけポイント：${lookGroup.secretTrick}）` : '';
    const qPrompt = lookGroup
      ? `【そっくり旗に注意！】「${country.name}」の こっきは 次の 4つの うち どれかな？`
      : `「${country.name}」の こっきは 次の 4つの うち どれかな？`;

    return {
      id: `champ_n2f_${country.code}`,
      grade: '1',
      format: 'choice4',
      champCategory: 'name_to_flag',
      question: qPrompt,
      speechQuestion: `${country.speechName}の こっきは どれかな？`,
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: 'この こっき！',
        flagCode: c.code,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `せいかいは「${country.name}」（しゅと：${country.capital}）！ ${country.fact} ${lookNote}`,
      speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
    };
  });
}

function pickMotifPeerDistractors(entry: MotifZoomEntry, count: number): CountryData[] {
  const target = COUNTRY_BY_CODE[entry.code];
  const sameGroupCodes = shuffle(
    MOTIF_ZOOM_ENTRIES.filter((e) => e.group === entry.group && e.code !== entry.code).map((e) => e.code)
  );
  const peerCountries = sameGroupCodes.map((cd) => COUNTRY_BY_CODE[cd]).filter(Boolean);
  const fallback = target ? pickPlausibleDistractors(target, count) : [];

  const picked: CountryData[] = [];
  for (const c of [...peerCountries, ...fallback]) {
    if (picked.length >= count) break;
    if (c.code !== entry.code && !picked.some((p) => p.code === c.code)) {
      picked.push(c);
    }
  }
  return picked;
}

const ZOOM_GROUP_PROMPTS: Record<MotifGroupTag, string> = {
  sun_moon_star:
    '【部分モチーフ拡大】クローズアップされた この「たいよう・つき・ほし」が えがかれている こっきは どこの くに（ちいき）かな？',
  animal_bird:
    '【部分モチーフ拡大】クローズアップされた この「いきもの（とり・どうぶつ・りゅう）」が いる こっきは どこの くに（ちいき）かな？',
  plant_tree:
    '【部分モチーフ拡大】クローズアップされた この「き・はっぱ・植物」が えがかれている こっきは どこの くに（ちいき）かな？',
  crown_weapon_emblem:
    '【部分モチーフ拡大】クローズアップされた この「おうかん・ぶき・シンボル紋章」が ある こっきは どこの くに（ちいき）かな？'
};

/**
 * ③ 部分モチーフ（クローズアップ切り抜き視覚問題72問 ＋ モチーフ特徴→国名問題）プール
 */
function buildMotifToNamePool(): { zoomPool: KenteiRuntimeQuestion[]; textMotifPool: KenteiRuntimeQuestion[] } {
  const zoomPool: KenteiRuntimeQuestion[] = [];
  for (const z of MOTIF_ZOOM_ENTRIES) {
    const country = COUNTRY_BY_CODE[z.code];
    if (!country) continue;
    const distractors = pickMotifPeerDistractors(z, 3);

    zoomPool.push({
      id: `champ_zoom_${z.code}`,
      grade: '1',
      format: 'choice4',
      champCategory: 'motif_to_name',
      promptFlagCode: z.code,
      zoomSpec: { xPct: z.xPct, yPct: z.yPct, scale: z.scale },
      question: ZOOM_GROUP_PROMPTS[z.group],
      speechQuestion: 'この こっきの くにの なまえを こたえよう！',
      choices: shuffle([country, ...distractors]).map((c) => ({
        label: c.name,
        isCorrect: c.code === country.code
      })),
      answerFlagCode: country.code,
      explanation: `せいかいは「${country.name}」！ 拡大していた モチーフは「${z.motifLabel}」だよ！ ${country.fact}`,
      speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
    });
  }

  const textMotifPool: KenteiRuntimeQuestion[] = [];
  const seenTextCodes = new Set<string>();
  for (const cat of MOTIF_CATEGORIES) {
    for (const ent of cat.entries) {
      if (seenTextCodes.has(ent.code)) continue;
      const country = COUNTRY_BY_CODE[ent.code];
      if (!country) continue;
      seenTextCodes.add(ent.code);

      const chapterPeers = shuffle(
        cat.entries
          .filter((e) => e.code !== ent.code)
          .map((e) => COUNTRY_BY_CODE[e.code])
          .filter(Boolean)
      );
      const fallback = pickPlausibleDistractors(country, 3);
      const distractors: CountryData[] = [];
      for (const d of [...chapterPeers, ...fallback]) {
        if (distractors.length >= 3) break;
        if (d.code !== country.code && !distractors.some((x) => x.code === d.code)) {
          distractors.push(d);
        }
      }

      const safePoint = ent.point
        .replaceAll(country.name, 'このくに')
        .replaceAll(country.speechName, 'このくに');

      textMotifPool.push({
        id: `champ_mtxt_${cat.id}_${ent.code}`,
        grade: '1',
        format: 'choice4',
        champCategory: 'motif_to_name',
        hintFlagCode: country.code,
        question: `【モチーフ特徴】「${ent.badge}」— ${safePoint.replace(/だよ[。！!]?$/, '')} という モチーフ・特徴を もつ こっきは どこの くに（ちいき）かな？`,
        speechQuestion: 'この デザインと 特徴を もつ こっきは どれかな？',
        choices: shuffle([country, ...distractors]).map((c) => ({
          label: c.name,
          isCorrect: c.code === country.code
        })),
        answerFlagCode: country.code,
        explanation: `「${country.name}」！ ${ent.point}`,
        speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
      });
    }
  }

  return { zoomPool, textMotifPool };
}

function convertWrittenStaticToChoice4(sq: StaticKenteiQuestion): KenteiRuntimeQuestion | null {
  if (DUPLICATE_WRITTEN_IDS.has(sq.id)) return null;

  const baseDisplayQuestion = sq.question
    .replace(/^【[^】]*】\s*/, '')
    .replace(/（(?:カタカナ|ひらがな)\d+もじ）/g, '')
    .trim();

  const termSpec = WRITTEN_TERM_DISTRACTORS[sq.id];
  if (termSpec) {
    const qText = termSpec.cleanQuestion || baseDisplayQuestion;
    const choices = shuffle([
      { label: termSpec.correctLabel, isCorrect: true },
      ...termSpec.distractors.map((d) => ({ label: d, isCorrect: false }))
    ]);
    return {
      id: `champ_conv_${sq.id}`,
      grade: sq.grade,
      format: 'choice4',
      champCategory: 'origin_knowledge',
      promptFlagCode: sq.promptFlagCode,
      hintFlagCode: sq.hintFlagCode || (!sq.promptFlagCode ? sq.answerFlagCode : undefined),
      question: qText,
      speechQuestion: sq.question,
      choices,
      answerFlagCode: sq.answerFlagCode,
      explanation: sq.explanation,
      speechExplanation: sq.explanation
    };
  }

  const targetCountry =
    COUNTRY_BY_CODE[sq.answerFlagCode] ||
    ALL_COUNTRIES.find((c) => c.name === sq.writtenAnswer || c.speechName === sq.writtenAnswer);
  if (!targetCountry) return null;

  const distractors = pickPlausibleDistractors(targetCountry, 3);
  return {
    id: `champ_conv_${sq.id}`,
    grade: sq.grade,
    format: 'choice4',
    champCategory: 'origin_knowledge',
    promptFlagCode: sq.promptFlagCode,
    hintFlagCode: sq.hintFlagCode || (!sq.promptFlagCode ? sq.answerFlagCode : undefined),
    question: baseDisplayQuestion,
    speechQuestion: sq.question,
    choices: shuffle([targetCountry, ...distractors]).map((c) => ({
      label: c.name,
      isCorrect: c.code === targetCountry.code
    })),
    answerFlagCode: sq.answerFlagCode,
    explanation: sq.explanation,
    speechExplanation: sq.explanation
  };
}

interface EnrichedKnowledgeQuestion extends KenteiRuntimeQuestion {
  isGeneralTopic: boolean;
  primaryTopicKey: string;
  crossTopicKey: string | null;
}

/**
 * ④ 国旗の由来・デザインの知識問題（既存4択142問 ＋ 既存記述変換86問 ＋ 新規64未収録国&旗章学72問 ＝ 計300問プール！）
 */
function buildOriginKnowledgePool(): EnrichedKnowledgeQuestion[] {
  const pool: EnrichedKnowledgeQuestion[] = [];

  for (const sq of STATIC_KENTEI_QUESTIONS) {
    let rq: KenteiRuntimeQuestion | null = null;
    if (sq.format === 'choice4' && sq.choices) {
      rq = {
        id: `champ_know_${sq.id}`,
        grade: sq.grade,
        format: 'choice4',
        champCategory: 'origin_knowledge',
        promptFlagCode: sq.promptFlagCode,
        hintFlagCode: sq.hintFlagCode || (!sq.promptFlagCode ? sq.answerFlagCode : undefined),
        question: sq.question,
        speechQuestion: sq.question,
        choices: shuffle(sq.choices),
        answerFlagCode: sq.answerFlagCode,
        explanation: sq.explanation,
        speechExplanation: sq.explanation
      };
    } else if (sq.format === 'written') {
      rq = convertWrittenStaticToChoice4(sq);
    }

    if (rq) {
      const isGen = GENERAL_PROTOCOL_STATIC_IDS.has(sq.id);
      pool.push({
        ...rq,
        isGeneralTopic: isGen,
        primaryTopicKey: isGen ? `gen:${sq.id}` : `country:${sq.answerFlagCode}`,
        crossTopicKey: resolveCrossTopicGroup(rq.id, rq.question)
      });
    }
  }

  for (const eq of buildChampExtraKnowledgeRuntime()) {
    const isGen = Boolean(eq.generalTopicKey);
    pool.push({
      ...eq,
      isGeneralTopic: isGen,
      primaryTopicKey: isGen ? `gen:${eq.generalTopicKey}` : `country:${eq.answerFlagCode}`,
      crossTopicKey: resolveCrossTopicGroup(eq.id, eq.question)
    });
  }

  return pool;
}

/**
 * 同じ国（2回出る国）の出題間隔を100問前後に最大化し、同じカテゴリが連続しないようにスマート分散配置する
 */
function smartSpaceQuestions(items: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }>): KenteiRuntimeQuestion[] {
  // 2回登場する国を特定し、1回目（知識/モチーフ）を前半寄り、2回目（国旗識別）を後半寄りに初期配置してから最適化する
  const countByCountry = new Map<string, number>();
  for (const it of items) {
    if (!it.isGeneralTopic) {
      countByCountry.set(it.answerFlagCode, (countByCountry.get(it.answerFlagCode) || 0) + 1);
    }
  }

  const firstHalfPool: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }> = [];
  const secondHalfPool: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }> = [];
  const singlesPool: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }> = [];
  const seenPaired = new Set<string>();

  for (const it of shuffle(items)) {
    const cnt = it.isGeneralTopic ? 1 : countByCountry.get(it.answerFlagCode) || 1;
    if (cnt >= 2) {
      if (!seenPaired.has(it.answerFlagCode)) {
        seenPaired.add(it.answerFlagCode);
        firstHalfPool.push(it);
      } else {
        secondHalfPool.push(it);
      }
    } else {
      singlesPool.push(it);
    }
  }

  const midSingles = Math.ceil(singlesPool.length / 2);
  const remaining = [
    ...shuffle([...firstHalfPool, ...singlesPool.slice(0, midSingles)]),
    ...shuffle([...secondHalfPool, ...singlesPool.slice(midSingles)])
  ];

  const placed: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }> = [];
  const lastSeenIndexByCountry = new Map<string, number>();
  const minCountryGap = Math.max(10, Math.floor(items.length * 0.36));

  while (remaining.length > 0) {
    const pos = placed.length;
    const prev1Cat = pos >= 1 ? placed[pos - 1].champCategory : null;
    const prev2Cat = pos >= 2 ? placed[pos - 2].champCategory : null;

    let bestIdx = 0;
    let bestScore = -Infinity;

    const scanLimit = Math.min(remaining.length, 60);
    for (let i = 0; i < scanLimit; i++) {
      const cand = remaining[i];
      // 元の前後半順序をゆるやかに尊重しつつジャンル連続と国近接を回避
      let score = -i * 0.4;

      if (!cand.isGeneralTopic) {
        const lastPos = lastSeenIndexByCountry.get(cand.answerFlagCode);
        if (lastPos !== undefined) {
          const dist = pos - lastPos;
          if (dist < minCountryGap) {
            score -= (minCountryGap - dist) * 120;
          } else {
            score += Math.min(dist, 160) * 0.5;
          }
        }
      }

      if (cand.champCategory === prev1Cat && cand.champCategory === prev2Cat) {
        score -= 500;
      } else if (cand.champCategory === prev1Cat) {
        score -= 45;
      }

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const chosen = remaining.splice(bestIdx, 1)[0];
    if (!chosen.isGeneralTopic) {
      lastSeenIndexByCountry.set(chosen.answerFlagCode, pos);
    }
    placed.push(chosen);
  }

  return placed;
}

/**
 * 国旗選手権モード用の出題セットを生成する
 * - 全問オール4択・記述ゼロ
 * - 同一国・同一系統の知識／モチーフ重複は完全ゼロ
 * - 300問フル本番でも1か国の登場は最大2回（知識/モチーフで1回 ＋ 国旗識別で1回のみ、3回以上は0か国！）
 */
export function buildChampionshipQuestions(
  totalCount: number,
  category: ChampCategoryId = 'all_mix'
): KenteiRuntimeQuestion[] {
  const f2nPool = prioritizeChampFresh(buildFlagToNamePool());
  const n2fPool = prioritizeChampFresh(buildNameToFlagPool());
  const { zoomPool, textMotifPool } = buildMotifToNamePool();
  const motifZoomFresh = prioritizeChampFresh(zoomPool);
  const motifTextFresh = prioritizeChampFresh(textMotifPool);
  const knowledgeFresh = prioritizeChampFresh(buildOriginKnowledgePool());

  if (category === 'flag_to_name') {
    const out = smartSpaceQuestions(f2nPool.slice(0, totalCount));
    recordChampAsked(out);
    return out;
  }
  if (category === 'name_to_flag') {
    const out = smartSpaceQuestions(n2fPool.slice(0, totalCount));
    recordChampAsked(out);
    return out;
  }
  if (category === 'motif_to_name') {
    const zoomTarget = Math.min(motifZoomFresh.length, Math.ceil(totalCount * 0.72));
    const picked: KenteiRuntimeQuestion[] = [];
    const usedCodes = new Set<string>();
    for (const q of motifZoomFresh) {
      if (picked.length >= zoomTarget) break;
      if (usedCodes.has(q.answerFlagCode)) continue;
      usedCodes.add(q.answerFlagCode);
      picked.push(q);
    }
    for (const q of [...motifTextFresh, ...motifZoomFresh]) {
      if (picked.length >= totalCount) break;
      if (usedCodes.has(q.answerFlagCode)) continue;
      usedCodes.add(q.answerFlagCode);
      picked.push(q);
    }
    const out = smartSpaceQuestions(picked);
    recordChampAsked(out);
    return out;
  }
  if (category === 'origin_knowledge') {
    const picked: EnrichedKnowledgeQuestion[] = [];
    const usedPrimaryTopics = new Set<string>();
    const usedCrossTopics = new Set<string>();

    for (const q of knowledgeFresh) {
      if (picked.length >= totalCount) break;
      if (usedPrimaryTopics.has(q.primaryTopicKey)) continue;
      if (q.crossTopicKey && usedCrossTopics.has(q.crossTopicKey)) continue;
      usedPrimaryTopics.add(q.primaryTopicKey);
      if (q.crossTopicKey) usedCrossTopics.add(q.crossTopicKey);
      picked.push(q);
    }
    const out = smartSpaceQuestions(picked);
    recordChampAsked(out);
    return out;
  }

  // ===== 総合モード（all_mix: 30問 / 100問 / 公式ほんばん300問） =====
  // バラエティ重視の黄金配分（300問時）：
  // 📜 国旗の由来・デザイン知識: 95問（すべて別国・別トピック！）
  // 🔍 部分モチーフ拡大＆特徴→国名: 65問（知識問題と1か国も被らない別国65か国！）
  // 🏳️ 国旗 → 国名: 70問（国名→国旗とは1か国も被らない！）
  // 🗺️ 国名 → 国旗: 70問（国旗→国名とは1か国も被らない！）
  const targetKnow = Math.round(totalCount * (95 / 300));
  const targetMotif = Math.round(totalCount * (65 / 300));
  const targetN2F = Math.round((totalCount - targetKnow - targetMotif) / 2);
  const targetF2N = totalCount - targetKnow - targetMotif - targetN2F;

  const picked: Array<KenteiRuntimeQuestion & { isGeneralTopic?: boolean }> = [];
  const usedPrimaryTopics = new Set<string>();
  const usedCrossTopics = new Set<string>();
  const thematicCountrySet = new Set<string>(); // 知識またはモチーフで既に出た国
  const shownFlagImageInThemeSet = new Set<string>(); // 知識または拡大モチーフで既に国旗画像を見せた国

  // 1) 部分モチーフ → 国名（72か国のモチーフ枠から先に確保すると知識バンク200+トピックと衝突せず綺麗に棲み分けできる！）
  const targetZoom = Math.min(motifZoomFresh.length, Math.ceil(targetMotif * 0.78));
  let motifCount = 0;
  for (const q of motifZoomFresh) {
    if (motifCount >= targetZoom) break;
    const tKey = `country:${q.answerFlagCode}`;
    if (usedPrimaryTopics.has(tKey)) continue;
    usedPrimaryTopics.add(tKey);
    thematicCountrySet.add(q.answerFlagCode);
    shownFlagImageInThemeSet.add(q.answerFlagCode);
    picked.push(q);
    motifCount++;
  }
  for (const q of [...motifTextFresh, ...motifZoomFresh]) {
    if (motifCount >= targetMotif) break;
    const tKey = `country:${q.answerFlagCode}`;
    if (usedPrimaryTopics.has(tKey)) continue;
    usedPrimaryTopics.add(tKey);
    thematicCountrySet.add(q.answerFlagCode);
    if (q.promptFlagCode) shownFlagImageInThemeSet.add(q.answerFlagCode);
    picked.push(q);
    motifCount++;
  }

  // 2) 国旗の由来・デザイン知識（モチーフで出た国とも、同じ横断トピックとも100%重複させない！）
  let knowCount = 0;
  for (const q of knowledgeFresh) {
    if (knowCount >= targetKnow) break;
    if (usedPrimaryTopics.has(q.primaryTopicKey)) continue;
    if (q.crossTopicKey && usedCrossTopics.has(q.crossTopicKey)) continue;
    usedPrimaryTopics.add(q.primaryTopicKey);
    if (q.crossTopicKey) usedCrossTopics.add(q.crossTopicKey);
    if (!q.isGeneralTopic) {
      thematicCountrySet.add(q.answerFlagCode);
      if (q.promptFlagCode) shownFlagImageInThemeSet.add(q.answerFlagCode);
    }
    picked.push(q);
    knowCount++;
  }

  // 3) 「国旗→国名」＋「国名→国旗」（合計 targetN2F + targetF2N 問、最大140問 ≦ 198か国！）
  // ここでは各国の使用を最大1回（＝表裏かぶりゼロ）に厳守し、
  // 優先順位：①まだ知識・モチーフで1回も出ていない国 → ②画像を見せていない文章知識の国 → ③その他の国
  const tier1Unseen = shuffle(ALL_COUNTRIES.filter((c) => !thematicCountrySet.has(c.code)));
  const tier2NoImageYet = shuffle(
    ALL_COUNTRIES.filter((c) => thematicCountrySet.has(c.code) && !shownFlagImageInThemeSet.has(c.code))
  );
  const tier3Rest = shuffle(
    ALL_COUNTRIES.filter((c) => thematicCountrySet.has(c.code) && shownFlagImageInThemeSet.has(c.code))
  );

  const visualCandidates = [...tier1Unseen, ...tier2NoImageYet, ...tier3Rest].slice(
    0,
    targetN2F + targetF2N
  );

  // シャッフルして前半を「国名→国旗」、後半を「国旗→国名」に割り当てる（同じ国が両方に出ることは絶対ない！）
  const splitPool = shuffle(visualCandidates);
  const n2fByCode = new Map(n2fPool.map((q) => [q.answerFlagCode, q]));
  const f2nByCode = new Map(f2nPool.map((q) => [q.answerFlagCode, q]));

  for (let i = 0; i < splitPool.length; i++) {
    const code = splitPool[i].code;
    if (i < targetN2F) {
      const q = n2fByCode.get(code);
      if (q) picked.push(q);
    } else {
      const q = f2nByCode.get(code);
      if (q) picked.push(q);
    }
  }

  const finalSet = smartSpaceQuestions(picked.slice(0, totalCount));
  recordChampAsked(finalSet);
  return finalSet;
}

/**
 * 間違えた問題だけをシャッフル＆選択肢並び替えして「満点リベンジ特訓」用に再構築する
 */
export function rebuildChampRevengeQuestions(missed: KenteiRuntimeQuestion[]): KenteiRuntimeQuestion[] {
  return smartSpaceQuestions(
    missed.map((q) => ({
      ...q,
      choices: q.choices ? shuffle(q.choices) : undefined
    }))
  );
}
