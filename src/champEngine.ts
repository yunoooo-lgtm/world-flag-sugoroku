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
 * 既存の記述問題（written）のうち、既存4択とテーマ重複するIDは除外し、
 * 非国名の専門用語問題には同ジャンルのリアルな紛らわしいダミー選択肢3つを定義する
 */
const DUPLICATE_WRITTEN_IDS = new Set([
  'k3_w_kaede',
  'k3_w_nisshoki',
  'k3_wt_seijoki',
  'k3_wt_unionjack',
  'k2_wt_dannebrog'
]);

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
const MAX_CHAMP_RECENT = 150;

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

    return {
      id: `champ_f2n_${country.code}`,
      grade: '1',
      format: 'choice4',
      champCategory: 'flag_to_name',
      promptFlagCode: country.code,
      question: 'この こっきは どこの くに（ちいき）かな？',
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

    return {
      id: `champ_n2f_${country.code}`,
      grade: '1',
      format: 'choice4',
      champCategory: 'name_to_flag',
      question: `「${country.name}」の こっきは 次の 4つの うち どれかな？`,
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

/**
 * 同じモチーフグループ（太陽・月星同士、鳥・動物同士、植物同士、王冠・武器同士）を優先してダミー国を選ぶ
 */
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
      question: '【部分モチーフ拡大】こっきの 一部分を クローズアップしたよ！ この デザインが えがかれている くに（ちいき）は どこかな？',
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

      // 同じモチーフ章の国をダミーに優先採用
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

      // 説明文の中に国名自体が入っていたら伏せ字にする安全策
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

/**
 * 既存の記述問題（StaticKenteiQuestion）を記述なしの本格4択問題へ自動変換する
 * （音声は元の sq.question / sq.explanation をそのまま渡すため既存の東北きりたんMP3が100%再生される）
 */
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

  // 国名が答えの記述問題 → 同地域・そっくり国旗から厳選ダミー3か国を自動編成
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

/**
 * ④ 国旗の由来・デザインの知識問題（オール4択・約225問プール）
 */
function buildOriginKnowledgePool(): KenteiRuntimeQuestion[] {
  const pool: KenteiRuntimeQuestion[] = [];

  for (const sq of STATIC_KENTEI_QUESTIONS) {
    if (sq.format === 'choice4' && sq.choices) {
      pool.push({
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
      });
    } else if (sq.format === 'written') {
      const converted = convertWrittenStaticToChoice4(sq);
      if (converted) pool.push(converted);
    }
  }

  return pool;
}

/**
 * 国旗選手権モード用の出題セットを生成する（全問オール4択・記述ゼロ！）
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
    const out = f2nPool.slice(0, totalCount);
    recordChampAsked(out);
    return out;
  }
  if (category === 'name_to_flag') {
    const out = n2fPool.slice(0, totalCount);
    recordChampAsked(out);
    return out;
  }
  if (category === 'motif_to_name') {
    // 視覚クローズアップ問題を優先（約70%）＋モチーフ特徴問題（約30%）、同一国重複なし
    const zoomTarget = Math.min(motifZoomFresh.length, Math.ceil(totalCount * 0.72));
    const picked: KenteiRuntimeQuestion[] = [];
    const usedCodes = new Set<string>();
    for (const q of motifZoomFresh) {
      if (picked.length >= zoomTarget) break;
      usedCodes.add(q.answerFlagCode);
      picked.push(q);
    }
    for (const q of [...motifTextFresh, ...motifZoomFresh]) {
      if (picked.length >= totalCount) break;
      if (picked.some((p) => p.id === q.id)) continue;
      if (usedCodes.has(q.answerFlagCode) && picked.length < motifZoomFresh.length) continue;
      usedCodes.add(q.answerFlagCode);
      picked.push(q);
    }
    const out = shuffle(picked);
    recordChampAsked(out);
    return out;
  }
  if (category === 'origin_knowledge') {
    const picked: KenteiRuntimeQuestion[] = [];
    const usedCodes = new Set<string>();
    // まずは国が被らないように優先ピックし、足りない分は別切り口の知識問題を追加
    for (const q of knowledgeFresh) {
      if (picked.length >= totalCount) break;
      if (usedCodes.has(q.answerFlagCode)) continue;
      usedCodes.add(q.answerFlagCode);
      picked.push(q);
    }
    for (const q of knowledgeFresh) {
      if (picked.length >= totalCount) break;
      if (!picked.some((p) => p.id === q.id)) picked.push(q);
    }
    const out = shuffle(picked);
    recordChampAsked(out);
    return out;
  }

  // ===== 総合モード（all_mix: 30問 / 100問 / 公式ほんばん300問） =====
  // 黄金配分：
  // ① 国旗→国名: ~32% (300問時 96問)
  // ② 国名→国旗: ~28% (300問時 84問)
  // ③ 部分モチーフ→国名: ~20% (300問時 60問: うち拡大クローズアップ42問＋モチーフ特徴18問)
  // ④ 国旗の由来・デザイン知識: ~20% (300問時 60問)
  const targetKnow = Math.round(totalCount * 0.2);
  const targetMotif = Math.round(totalCount * 0.2);
  const targetN2F = Math.round(totalCount * 0.28);
  const targetF2N = totalCount - targetKnow - targetMotif - targetN2F;

  const picked: KenteiRuntimeQuestion[] = [];
  const pickedIds = new Set<string>();
  const addQ = (q: KenteiRuntimeQuestion) => {
    if (!pickedIds.has(q.id)) {
      pickedIds.add(q.id);
      picked.push(q);
      return true;
    }
    return false;
  };

  // 1) 由来・デザイン知識
  let knowCount = 0;
  const knowUsedCountries = new Set<string>();
  for (const q of knowledgeFresh) {
    if (knowCount >= targetKnow) break;
    if (knowUsedCountries.has(q.answerFlagCode) && totalCount <= 100) continue;
    if (addQ(q)) {
      knowUsedCountries.add(q.answerFlagCode);
      knowCount++;
    }
  }

  // 2) 部分モチーフ → 国名（クローズアップ拡大優先！）
  const targetZoom = Math.min(motifZoomFresh.length, Math.ceil(targetMotif * 0.72));
  let motifCount = 0;
  const motifUsedCountries = new Set<string>();
  for (const q of motifZoomFresh) {
    if (motifCount >= targetZoom) break;
    if (addQ(q)) {
      motifUsedCountries.add(q.answerFlagCode);
      motifCount++;
    }
  }
  for (const q of [...motifTextFresh, ...motifZoomFresh]) {
    if (motifCount >= targetMotif) break;
    if (motifUsedCountries.has(q.answerFlagCode)) continue;
    if (addQ(q)) {
      motifUsedCountries.add(q.answerFlagCode);
      motifCount++;
    }
  }

  // 3) 国名 → 国旗 ＆ 4) 国旗 → 国名
  // 30問や100問のときは同じ国が両方に出ないよう分散し、300問フル本番では全198か国・地域すべてが必ず1回以上登場するように編成！
  const n2fUsed = new Set<string>();
  let n2fCount = 0;
  // まずまだ使われていない国を優先
  const n2fOrdered = [
    ...n2fPool.filter((q) => !knowUsedCountries.has(q.answerFlagCode) && !motifUsedCountries.has(q.answerFlagCode)),
    ...n2fPool.filter((q) => knowUsedCountries.has(q.answerFlagCode) || motifUsedCountries.has(q.answerFlagCode))
  ];
  for (const q of n2fOrdered) {
    if (n2fCount >= targetN2F) break;
    if (addQ(q)) {
      n2fUsed.add(q.answerFlagCode);
      n2fCount++;
    }
  }

  // 4) 国旗 → 国名（まだ一度も登場していない国を最優先で入れて全198か国網羅率を最大化！）
  const f2nOrdered = [
    ...f2nPool.filter(
      (q) =>
        !n2fUsed.has(q.answerFlagCode) &&
        !motifUsedCountries.has(q.answerFlagCode) &&
        !knowUsedCountries.has(q.answerFlagCode)
    ),
    ...f2nPool.filter((q) => !n2fUsed.has(q.answerFlagCode)),
    ...f2nPool.filter((q) => n2fUsed.has(q.answerFlagCode))
  ];
  let f2nCount = 0;
  for (const q of f2nOrdered) {
    if (f2nCount >= targetF2N) break;
    if (addQ(q)) {
      f2nCount++;
    }
  }

  // 万一端数があれば残りのユニーク問題でぴったり totalCount に満たす
  const allRemainder = shuffle([...knowledgeFresh, ...motifZoomFresh, ...f2nPool, ...n2fPool]);
  for (const q of allRemainder) {
    if (picked.length >= totalCount) break;
    addQ(q);
  }

  const finalSet = shuffle(picked.slice(0, totalCount));
  recordChampAsked(finalSet);
  return finalSet;
}

/**
 * 間違えた問題だけをシャッフル＆選択肢並び替えして「満点リベンジ特訓」用に再構築する
 */
export function rebuildChampRevengeQuestions(missed: KenteiRuntimeQuestion[]): KenteiRuntimeQuestion[] {
  return shuffle(missed).map((q) => ({
    ...q,
    choices: q.choices ? shuffle(q.choices) : undefined
  }));
}
