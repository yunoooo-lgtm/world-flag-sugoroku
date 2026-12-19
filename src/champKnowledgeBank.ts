import { ALL_COUNTRIES, COUNTRY_BY_CODE } from './countries';
import { KenteiRuntimeQuestion } from './kenteiEngine';

export interface ChampExtraKnowledgeSpec {
  id: string;
  answerFlagCode: string;
  /** 特定国ではなく旗章学・国際儀礼の一般問題の場合は固有トピックキーを指定 */
  generalTopicKey?: string;
  /** 問題表示時から国旗を見せる場合のみ true（由来や意味を問う問題） */
  showFlag?: boolean;
  question: string;
  correctLabel: string;
  distractors: [string, string, string];
  explanation: string;
}

/**
 * 既存の級別バンクで未カバーだった64か国すべて＋旗章学重要知識を網羅する
 * 国旗選手権専用の厳選「由来・デザイン知識」4択バンク（全72問・記述ゼロ）
 */
export const CHAMP_EXTRA_KNOWLEDGE: ChampExtraKnowledgeSpec[] = [
  // ===== アジア・中東・コーカサス =====
  {
    id: 'ck_kp_star_circle',
    answerFlagCode: 'kp',
    question: 'きたちょうせんの こっきで、上下の あおい おびと まんなかの あかい おびの あいだに ひかれた 2本の ほそい しろい 線は なにを あらわす？',
    correctLabel: '純粋（じゅんすい）さと ひとつの 民族',
    distractors: ['国を ながれる 2本の おおきな 川', '北と 南に そびえる 雪の 山並み', '海と 空を わける 水平線'],
    explanation: 'あかは 愛国心、あおは 平和への 願い、しろい 線と 丸は 純粋さと 単一民族の 伝統を あらわしているよ！'
  },
  {
    id: 'ck_id_majapahit',
    answerFlagCode: 'id',
    showFlag: true,
    question: 'うえが あか・したが しろの インドネシアの こっき「紅白旗（サカ・メラ・プティ）」は、13世紀ごろの 王国から つづく 伝統色です。あかと しろの 組み合わせの 意味は？',
    correctLabel: '太陽（あか）と 月（しろ）／勇気と 純潔',
    distractors: ['火山の マグマ（あか）と サンゴの 砂浜（しろ）', '赤道（あか）と インド洋の 白波（しろ）', 'スパイスの 実（あか）と お米（しろ）'],
    explanation: 'むかしの マジャパヒト王国の 旗に 由来し、太陽と 月や、人間の 体（勇気）と 魂（純粋な心）を あらわしているよ！'
  },
  {
    id: 'ck_mv_crescent_no_star',
    answerFlagCode: 'mv',
    question: 'インド洋の しまぐに「モルディブ」の こっきは、あかい 太い 外わくの なかに みどりの 四角が あり、まんなかに なにだけが ひとつ えがかれている？',
    correctLabel: 'しろい 三日月（ほしは ない）',
    distractors: ['しろい 三日月と 5つの ほし', 'ヤシの 木と しろい ほし', 'きんいろの 太陽と 波の もよう'],
    explanation: 'トルコや パキスタンなどと ちがって、ほしは つかず「しろい 三日月だけ」が みどりの まんなかに えがかれているのが 見分けポイントだよ！'
  },
  {
    id: 'ck_af_mosque_wheat',
    answerFlagCode: 'af',
    question: 'アフガニスタンの 三色旗（黒・赤・緑）の まんなかに えがかれている しろい 国章では、礼拝堂（モスク）の まわりを なにの 植物が まるく かこんでいる？',
    correctLabel: '麦（むぎ）の 穂（ほ）の 束',
    distractors: ['オリーブの 枝の 輪', 'ナツメヤシの 葉の 輪', 'サトウキビと 綿の花'],
    explanation: '農業国である ゆたかさを あらわす「麦の 穂」が モスクと 説教壇を まるく 囲んでいる デザインだよ！'
  },
  {
    id: 'ck_iq_kufic_script',
    answerFlagCode: 'iq',
    showFlag: true,
    question: 'イラクの こっき（あか・しろ・くろ）の まんなかに みどりいろで 書かれている アラビア文字は、角ばった 直線的な 伝統書体で デザインされています。この書体を なんと よぶ？',
    correctLabel: 'クーフィー体（たい）',
    distractors: ['ヒエログリフ体（たい）', 'ゴシック体（たい）', 'サンスクリット体（たい）'],
    explanation: '「アッラーフ・アクバル（神は偉大なり）」という 言葉が、歴史ある 角ばった 書道スタイル「クーフィー体」で 書かれているよ！'
  },
  {
    id: 'ck_kw_black_trapezoid',
    answerFlagCode: 'kw',
    question: 'パン・アラブ4色（緑・白・赤・黒）を つかう こっきの うち、ポール側（左側）が 三角形ではなく「くろい 台形（だいけい）」に なっている 中東の くには？',
    correctLabel: 'クウェート',
    distractors: ['ヨルダン', 'アラブしゅちょうこくれんぽう', 'スーダン'],
    explanation: '左端が 赤い三角なら パレスチナや ヨルダン、緑の三角なら スーダン、唯一の「くろい 台形」が クウェートだよ！'
  },
  {
    id: 'ck_bh_five_serrations',
    answerFlagCode: 'bh',
    showFlag: true,
    question: 'バーレーンの こっきは 左が しろ・右が あかで、境目が 5つの しろい ギザギザ（三角形）に なっています。この「5」という 数字は なにを あらわす？',
    correctLabel: 'イスラム教で 大切にする「5つの 務め（五行）」',
    distractors: ['国を つくる 5つの おおきな 島', '独立を かちとった 5人の 英雄', 'ペルシャ湾に 吹く 5つの 季節風'],
    explanation: 'ギザギザが「5つ」で 赤いのが バーレーン（五行の意味）、ギザギザが「9つ」で えび茶色で 細長いのが カタールだよ！'
  },
  {
    id: 'ck_ae_arab_poem',
    answerFlagCode: 'ae',
    showFlag: true,
    question: 'アラブしゅちょうこくれんぽうの こっき（左に赤い縦帯＋緑・白・黒の横3段）では、7つの 首長国の 団結を 4つの 色で あらわしています。この4色の うち「しろ」に こめられた 意味は？',
    correctLabel: 'きよい 心と 善い 行い（平和・慈善）',
    distractors: ['ペルシャ湾に うかぶ 真珠の 島々', '砂漠に ふる めずらしい 冬の 雪', '油田から たちのぼる 白い 蒸気'],
    explanation: 'アラブの 古い 詩に もとづき、緑＝豊かな国土、白＝清い行いと平和、黒＝強い心、赤＝先人の勇気と 団結を あらわしているよ！'
  },
  {
    id: 'ck_ye_north_south_unity',
    answerFlagCode: 'ye',
    question: '1990年に「北」と「南」に わかれていた 2つの 国が ひとつに 統一して 誕生した、上から「あか・しろ・くろ」の シンプルな 横三色旗の アラビア半島の くには？',
    correctLabel: 'イエメン',
    distractors: ['シリア', 'エジプト', 'オマーン'],
    explanation: 'かつて 北イエメンは 星つき、南イエメンは 水色三角つきだったけれど、統一の ときに どちらも 外して 平等な「赤・白・黒」一本の 旗に したんだよ！'
  },
  {
    id: 'ck_am_apricot_orange',
    answerFlagCode: 'am',
    showFlag: true,
    question: 'アルメニアの 横三色旗は 上から「あか・あお・オレンジ」です。いちばん 下の あたたかい オレンジいろは、創造する 力と この国 ゆかりの「ある くだもの」の 色と 呼ばれます。なんの 果物？',
    correctLabel: 'アンズ（アプリコット）',
    distractors: ['ザクロ', 'イチジク', 'マンゴー'],
    explanation: 'アルメニアの 学名が つくほど 有名な 特産フルーツ「アンズ（アプリコット色）」で、国民の 働く 力と 実りを あらわしているよ！'
  },
  {
    id: 'ck_az_eight_pointed_star',
    answerFlagCode: 'az',
    showFlag: true,
    question: 'アゼルバイジャンの こっき（水色・赤・緑）の まんなかには、しろい 三日月と ほしが あります。この ほしの とがり（角）は いくつ ある？',
    correctLabel: '8つ（八稜星）',
    distractors: ['5つ（五稜星）', '6つ（六芒星）', '7つ（七稜星）'],
    explanation: '伝統的な アラビア文字で 国名を 書いたときの 8文字や、テュルク系 8つの 民族の 枝わかれを あらわす「8つの 角の ほし」だよ！'
  },

  // ===== ヨーロッパ =====
  {
    id: 'ck_is_fire_and_ice',
    answerFlagCode: 'is',
    showFlag: true,
    question: 'アイスランドの こっきは 青地に 白ふちの あかい スカンジナビア十字です。青は 海と山、白は 氷河や雪を あらわしますが、まんなかの「あか」は この島の なにを あらわす？',
    correctLabel: '火山の 炎・マグマ',
    distractors: ['夏の 夜空の オーロラ', '海を わたった バイキングの 船', '北極圏に 咲く 赤い コケの花'],
    explanation: '「火と 氷の 島」と よばれる アイスランドらしく、氷河の「しろ」の なかに 火山の マグマの「あか」が 燃えている デザインだよ！'
  },
  {
    id: 'ck_no_mother_of_flags',
    answerFlagCode: 'no',
    showFlag: true,
    question: 'ノルウェーの こっき（赤地に白ふちの紺色十字）は、デンマークの 赤白旗に ある国の 三色旗ゆかりの「自由を あらわす 青」を 重ねて 1821年に 生まれました。お手本にした 三色旗の 国は？',
    correctLabel: 'フランス（トリコロール）',
    distractors: ['イタリア', 'ドイツ', 'アイルランド'],
    explanation: 'デンマークの 赤と白に、フランス革命などの 自由の シンボルだった「青」を 重ねて 3色の 北欧十字が 誕生したんだよ！'
  },
  {
    id: 'ck_ee_winter_landscape',
    answerFlagCode: 'ee',
    showFlag: true,
    question: 'エストニアの こっきは 上から「あお・くろ・しろ」の 美しい 3色です。この 3色は そのまま エストニアの「冬の ある景色」に 見立てられます。どんな 景色？',
    correctLabel: 'あおい 空・くろい 森の 木々・しろい 雪の大地',
    distractors: ['あおい 湖・くろい お城の 屋根・しろい 雲', 'あおい 海・くろい 岩場・しろい カモメの 群れ', 'あおい 氷河・くろい 火山・しろい 温泉の 湯気'],
    explanation: '実際に 冬の エストニアで 雪原から 森と 空を 見上げると、こっきと そっくり そのままの「青・黒・白」の 景色が 広がるよ！'
  },
  {
    id: 'ck_lt_amber_yellow',
    answerFlagCode: 'lt',
    showFlag: true,
    question: 'バルト三国の いちばん 南にある リトアニアの こっきは、上から「きいろ・みどり・あか」です。いちばん 上の「きいろ」が あらわす ものは？',
    correctLabel: '光りかがやく たいようと 麦畑の ゆたかさ',
    distractors: ['バルト海の 砂漠の 砂嵐', '王さまが かぶる 黄金の かんむり', '地下から ほりだす 金鉱石'],
    explanation: 'きいろ＝太陽と実り、みどり＝美しい森と自然、あか＝国を愛する人々の勇気と 情熱を あらわしているよ！'
  },
  {
    id: 'ck_be_13_to_15_ratio',
    answerFlagCode: 'be',
    showFlag: true,
    question: 'ベルギーの こっきは 左から「くろ・きいろ・あか」の 縦三色旗です。ふだんは 2:3 も 使われますが、憲法で 定められた 正式な 縦横の 比率は どれ？',
    correctLabel: '13 : 15（正方形に かなり ちかい比率）',
    distractors: ['1 : 2（横に とても 細長い比率）', '1 : 1（完全な 正方形）', '11 : 28（世界で いちばん 細長い比率）'],
    explanation: '正式比率「たて13：よこ15」という、正方形に とても 近い 珍しい バランスが 法律で 決められているよ！'
  },
  {
    id: 'ck_hu_st_stephen_colors',
    answerFlagCode: 'hu',
    showFlag: true,
    question: 'ハンガリーの 横三色旗は 上から「あか（力強さ）・しろ（誠実さ）・みどり（希望）」です。同じ 3色を「縦」に 左から「みどり・しろ・あか」に 並べると どこの 国の こっきになる？',
    correctLabel: 'イタリア',
    distractors: ['ブルガリア', 'アイルランド', 'イラン'],
    explanation: '横の「赤・白・緑」が ハンガリー、縦の「緑・白・赤」が イタリア、横の「白・緑・赤」が ブルガリアだよ！'
  },
  {
    id: 'ck_ba_cut_stars',
    answerFlagCode: 'ba',
    showFlag: true,
    question: 'ボスニア・ヘルツェゴビナの こっきでは、きいろい 三角形の ななめの 辺に そって しろい ほしが ならび、上下の はしの ほしが「半分に 切れた 形」で 描かれています。なぜ 半分に 切れている？',
    correctLabel: 'ほしが「無限（むげん）に つづいている」ことを あらわすため',
    distractors: ['独立した ときに 2つの 地域が 半分ずつ 持ち寄ったため', '印刷するときに まちがえて 切れた デザインが 人気になったため', '三日月と ほしを 合体させた 特別な 形だから'],
    explanation: '上下の はみ出した 半分の 星まで ふくめて「数えきれない 未来へ ほしが 無限に つづく」という 素敵な 願いが こめられているよ！'
  },
  {
    id: 'ck_rs_pan_slavic_order',
    answerFlagCode: 'rs',
    showFlag: true,
    question: 'セルビアの こっきは 双頭の ワシの 国章が ついた 横三色旗です。ロシア（白・青・赤）とは 上下が まったく ぎゃくに なっています。セルビアの 上からの 色の 順番は？',
    correctLabel: 'あか・あお・しろ',
    distractors: ['あお・しろ・あか', 'しろ・あか・あお', 'あか・しろ・あお'],
    explanation: 'ロシアを 上下ひっくり返した「あか・あお・しろ」に、左寄りの 王冠つき 双頭の ワシの 紋章が ついているのが セルビアだよ！'
  },
  {
    id: 'ck_me_golden_border',
    answerFlagCode: 'me',
    question: 'まっかな こっきの まんなかに 金色の「双頭の ワシ」が あり、さらに 旗の まわり 4辺すべてが「金色の 太い わく（ふちどり）」で ぐるりと 囲まれている ヨーロッパの くには？',
    correctLabel: 'モンテネグロ',
    distractors: ['アルバニア', 'スペイン', 'オーストリア'],
    explanation: '同じ 赤地の 双頭の ワシでも、黒いワシで 枠なしなら アルバニア、金色のワシ＋金色の 外枠つきなら モンテネグロだよ！'
  },
  {
    id: 'ck_bg_green_replaced_blue',
    answerFlagCode: 'bg',
    showFlag: true,
    question: 'ブルガリアの こっきは、汎スラブ色（白・青・赤）の まんなかの「あお」を、ゆたかな 農業と 森を あらわす「ある色」に かえて「しろ・〇〇・あか」に しています。何色？',
    correctLabel: 'みどり',
    distractors: ['きいろ', 'オレンジ', 'みずいろ'],
    explanation: 'ロシアの「白・青・赤」の 青を、豊かな 大地と 自然の「みどり」に 変えた「しろ・みどり・あか」が ブルガリアだよ！'
  },
  {
    id: 'ck_ro_1989_hole_flag',
    answerFlagCode: 'ro',
    question: '1989年の 民主化運動の ときに 市民たちが こっきの まんなかに あった 旧体制の 紋章を 切り抜いて「穴あき国旗」を 振り、そのあと 紋章なしの「青・黄・赤」になった ヨーロッパの くには？',
    correctLabel: 'ルーマニア',
    distractors: ['チャド', 'ベルギー', 'フランス'],
    explanation: '紋章を 外して 自由な「青・黄・赤」に 戻した結果、先に 同じ 配色を 使っていた アフリカの チャドと 世界一 そっくりな 国旗に なったんだよ！'
  },
  {
    id: 'ck_md_aurochs_eagle',
    answerFlagCode: 'md',
    showFlag: true,
    question: 'モルドバの こっきは ルーマニアと おなじ「あお・きいろ・あか」の まんなかに 国章が あります。ワシの 胸の 盾に えがかれている、角の ある 動物の 顔は なに？',
    correctLabel: 'オーロックス（むかしの 野生の ウシ）',
    distractors: ['トナカイ（おおきな 角の シカ）', 'ムフロン（野生の ヒツジ）', 'アイベックス（岩山の ヤギ）'],
    explanation: '歴史ある モルダビア公国の 紋章で、十字を くわえた ワシの 胸に 伝説の 野牛「オーロックス」と 星・月・花が 描かれているよ！'
  },
  {
    id: 'ck_by_rushnyk_pattern',
    answerFlagCode: 'by',
    showFlag: true,
    question: 'ベラルーシの こっき（上が赤・下が緑）の ポール側（左端）に たてに 入っている、白地に 赤い ひし形のような 美しい 幾何学模様は なにに 由来する？',
    correctLabel: '伝統的な 刺しゅう・織物（ルシュニク）の 文様',
    distractors: ['雪の 結晶を ならべた 冬の カレンダー', 'むかしの 王さまの 城壁の レンガ模様', '森の 白樺（シラカバ）の 樹皮の もよう'],
    explanation: '1917年に 農村の 女性が 織った 伝統タペストリー「ルシュニク」の 植物文様が こっきの デザインに 採用されているんだよ！'
  },
  {
    id: 'ck_ru_peter_dutch_inspiration',
    answerFlagCode: 'ru',
    showFlag: true,
    question: 'ロシアの「しろ・あお・あか」の 横三色旗は、約300年前に ピョートル大帝が 造船術を 学びに行った「ある ヨーロッパの国」の 三色旗を お手本に 色の 順番を 入れ替えたと いわれます。どこの国？',
    correctLabel: 'オランダ（赤・白・青）',
    distractors: ['ドイツ（黒・赤・黄）', 'スウェーデン（青と黄の十字）', 'ポルトガル（緑と赤）'],
    explanation: '世界最古の 三色旗である オランダの「赤・白・青」に 学んで「白・青・赤」を つくり、これが のちに スラブ諸国の「汎スラブ色」の 元祖になったよ！'
  },

  // ===== アフリカ =====
  {
    id: 'ck_sd_green_triangle_nile',
    answerFlagCode: 'sd',
    question: 'パン・アラブ4色を つかった こっきの うち、横3段が 上から「あか・しろ・くろ」で、左側の 三角形が「みどりいろ」に なっている アフリカの くには？',
    correctLabel: 'スーダン',
    distractors: ['パレスチナ', 'ヨルダン', 'クウェート'],
    explanation: 'パレスチナは 左の三角が「赤」で 横3段が「黒・白・緑」だけれど、スーダンは 左の三角が「みどり」で 横3段が「赤・白・黒」だよ！'
  },
  {
    id: 'ck_dj_afar_issa',
    answerFlagCode: 'dj',
    showFlag: true,
    question: 'アフリカ北東部の「ジブチ」の こっきは、上が みずいろ・下が みどりで、左の しろい 三角の なかに「あかい 星」が 1つ あります。みずいろと みどりは 空と大地の ほかに 何を あらわす？',
    correctLabel: '国を つくる 2つの 主な 民族と、団結の 赤い星',
    distractors: ['紅海と インド洋の 2つの 海と、灯台の 赤い光', '昼の 青空と 夜の オーロラ、太陽の 赤い星', '2本の 大きな 運河と、首都の 港の 印'],
    explanation: 'イッサ系（水色）と アファル系（緑）の 2つの 人々が 平和（白い三角）の なかで ひとつに 団結（赤い星）する 願いが こめられているよ！'
  },
  {
    id: 'ck_so_un_light_blue',
    answerFlagCode: 'so',
    question: '独立を サポートしてくれた「国際連合（国連）」への 感謝から、国連の 旗と おなじ「あかるい 水色地」に おおきな しろい 五稜星を 1つだけ えがいた アフリカの くには？',
    correctLabel: 'ソマリア',
    distractors: ['ミクロネシアれんぽう', 'カザフスタン', 'ルワンダ'],
    explanation: '国連旗ゆかりの さわやかな 水色に、ソマリア人が 暮らす 5つの 地域を あらわす「5つの 角の 白い星」が 1つ 輝いているよ！'
  },
  {
    id: 'ck_ml_vs_gn_hoist_green',
    answerFlagCode: 'ml',
    question: '星が つかない パン・アフリカ3色の 縦三色旗で、ポール側（いちばん左）が「みどり」で「みどり・きいろ・あか」の 順に ならんでいる 西アフリカの くには？',
    correctLabel: 'マリ',
    distractors: ['ギニア', 'セネガル', 'カメルーン'],
    explanation: '「マリの M＝みどり から始まる！」と おぼえよう！ ぎゃくに 左が「あか」なら ギニア、まんなかに 緑の星が つけば セネガルだよ！'
  },
  {
    id: 'ck_ne_orange_sun_disc',
    answerFlagCode: 'ne',
    showFlag: true,
    question: 'ニジェールの こっきは 上から「オレンジ・しろ・みどり」で、まんなかに オレンジいろの まるが あります（インドと すこし 似ています）。上の オレンジの 帯は なにを あらわす？',
    correctLabel: '北に ひろがる サハラ砂漠（さばく）の 大地',
    distractors: ['特産の オレンジ畑の 実り', '夕焼けに そまる 大西洋の 海', '銅山から とれる 赤銅の 鉱石'],
    explanation: '上の オレンジは サハラ砂漠、まんなかの 白は 清らかさと ニジェール川、丸は 太陽、下の 緑は 豊かな 草原を あらわしているよ！'
  },
  {
    id: 'ck_sn_green_star_center',
    answerFlagCode: 'sn',
    question: '左から「みどり・きいろ・あか」の 縦三色旗で、おとなりの マリと 区別するため まんなかの きいろい 帯に「みどりいろの 五稜星」が 1つ えがかれている 西アフリカの くには？',
    correctLabel: 'セネガル',
    distractors: ['カメルーン', 'ガーナ', 'ギニア'],
    explanation: '縦の「緑・黄・赤」＋「緑の星」が セネガル！ 縦の「緑・赤・黄」＋「黄色の星」が カメルーンだよ！'
  },
  {
    id: 'ck_gm_river_blue_stripe',
    answerFlagCode: 'gm',
    showFlag: true,
    question: '細長い 国土を もつ「ガンビア」の こっきでは、上の あかと 下の みどりの あいだに、しろい ふちどりの「あおい 横帯」が 通っています。この 青い帯は なにを あらわす？',
    correctLabel: '国の まんなかを 流れる 大河「ガンビア川」',
    distractors: ['赤道の すぐ 上を 通る 空の 道', '大西洋から 吹く さわやかな 海風', 'サバンナの 真ん中にある 大きな 湖'],
    explanation: '国の まんなかを 西へ 流れる「ガンビア川」に そって 細長く 国が できている 地形を、そのまま 青い帯で あらわしているよ！'
  },
  {
    id: 'ck_gw_black_star_red_band',
    answerFlagCode: 'gw',
    showFlag: true,
    question: 'ギニアビサウの こっきは、左側に あかい 縦帯（黒い星つき）、右側に 上きいろ・下みどりの 横2段です。この デザインや 黒い星は 西アフリカの どの国の こっきと 同じ 独立運動ゆかり？',
    correctLabel: 'ガーナ（パン・アフリカ色と アフリカの黒い星）',
    distractors: ['エジプト（アラブの ワシと 三色旗）', '南アフリカ（6色の Y字デザイン）', 'リベリア（11本の 縞と 一つ星）'],
    explanation: 'ガーナから 広まった パン・アフリカ3色と、アフリカの 自由と 統一を 導く「ブラックスター（黒い星）」を 受けついでいるよ！'
  },
  {
    id: 'ck_gn_red_yellow_green_vertical',
    answerFlagCode: 'gn',
    question: '星や 紋章が つかない 縦三色旗で、ポール側（左）から「あか（労働の汗）・きいろ（太陽と金）・みどり（豊かな植物）」の 順に ならんでいる 西アフリカの くには？',
    correctLabel: 'ギニア',
    distractors: ['マリ', 'ボリビア', 'コートジボワール'],
    explanation: '左が「あか」なら ギニア、左右ぎゃくで 左が「みどり」なら マリ！ 横3段の「赤・黄・緑」なら 南米の ボリビアだよ！'
  },
  {
    id: 'ck_sl_green_white_blue',
    answerFlagCode: 'sl',
    question: 'パン・アフリカ色の 赤や黄を つかわず、上から「みどり（農業と山）・しろ（平和と正義）・あお（フリータウンの天然の良港と海）」の 横三色旗を もつ 西アフリカの くには？',
    correctLabel: 'シエラレオネ',
    distractors: ['ガボン', 'ナイジェリア', 'レソト'],
    explanation: '横3段で「緑・白・青」なら シエラレオネ！ まんなかが 白ではなく「黄色（緑・黄・青）」なら ガボンだよ！'
  },
  {
    id: 'ck_lr_eleven_stripes',
    answerFlagCode: 'lr',
    showFlag: true,
    question: 'アメリカの 解放奴隷たちが 建国した 歴史から 星条旗に そっくりな「リベリア」の こっきですが、左上の 星は「1つ」です。では 赤と白の しましまは 全部で 何本？',
    correctLabel: '11本（独立宣言に サインした 11人を あらわす）',
    distractors: ['13本（アメリカと まったく 同じ 本数）', '9本（建国した 9つの 海岸の 村）', '15本（アフリカの 15の 友好国）'],
    explanation: 'アメリカは 星50個・縞13本、マレーシアは 月星・縞14本、リベリアは「白い星1つ・赤白の縞11本」だよ！'
  },
  {
    id: 'ck_bf_red_green_yellow_star',
    answerFlagCode: 'bf',
    question: '上が「あか」、下が「みどり」の 横2段の まんなかに、きいろい 五稜星が 1つ ピカッと 光っている 西アフリカの くに（「高潔な人々の国」という意味）は？',
    correctLabel: 'ブルキナファソ',
    distractors: ['ベナン', 'トーゴ', 'モーリタニア'],
    explanation: '国土を 潤す ヴォルタ川の 3つの 支流の 恵みや 豊かな 自然（緑）と 情熱（赤）、革命を 導く 光（黄色い星）を あらわしているよ！'
  },
  {
    id: 'ck_tg_golden_ratio',
    answerFlagCode: 'tg',
    showFlag: true,
    question: 'トーゴの こっき（緑と黄の5本の横縞＋左上に赤地と白い星）は、縦と 横の 長さの 比率が 美術や 自然界で「もっとも 美しい バランス」と いわれる 特別な 比率で 作られています。なんという 比率？',
    correctLabel: '黄金比（おうごんひ：およそ 1 : 1.618）',
    distractors: ['白銀比（はくぎんひ：およそ 1 : 1.414）', '正方形比（1 : 1）', '三倍比（1 : 3）'],
    explanation: '世界の 国旗の なかでも 非常に めずらしい「黄金比（1 : 1.618）」が 公式の 縦横比として 採用されている 美しい 国旗だよ！'
  },
  {
    id: 'ck_bj_vertical_green_fly_yellow_red',
    answerFlagCode: 'bj',
    question: 'ポール側（左）に「みどりの 縦帯」が あり、右半分が 上が「きいろ」・下が「あか」の 横2段に わかれている（星なし）西アフリカの くには？',
    correctLabel: 'ベナン',
    distractors: ['マダガスカル', 'ギニアビサウ', 'カメルーン'],
    explanation: '同じ 形（左1本＋右2段）で、左が「白」＋右が「赤・緑」なら マダガスカル、左が「緑」＋右が「黄・赤」なら ベナンだよ！'
  },
  {
    id: 'ck_ng_green_white_green',
    answerFlagCode: 'ng',
    showFlag: true,
    question: 'アフリカ最大の 人口を もつ「ナイジェリア」の こっきは、左から「みどり・しろ・みどり」の シンプルな 縦三色旗です。まんなかの「しろ」は 平和と ともに 何を あらわす？',
    correctLabel: '国を 潤す 大河「ニジェール川」',
    distractors: ['赤道直下に つもる キリマンジャロの 雪', '特産品である 白い 綿花（コットン）畑', 'サハラ砂漠の 白い 岩塩'],
    explanation: '独立前の コンテストで 大学生が デザインした 国旗で、豊かな 森・農業（両側の緑）の まんなかを 流れる「ニジェール川」と 平和（白）を あらわすよ！'
  },
  {
    id: 'ck_cm_unity_star',
    answerFlagCode: 'cm',
    question: '左から「みどり・あか・きいろ」の 縦三色旗で、まんなかの「あかい 帯」の 中央に 国の 統一を あらわす「きいろい 星」が 1つ ある 中部アフリカの くには？',
    correctLabel: 'カメルーン',
    distractors: ['セネガル', 'ガーナ', 'コンゴきょうわこく'],
    explanation: '以前は 2つの 星が あったけれど、イギリス領だった 地域と フランス領だった 地域が 完全に ひとつに まとまった 印として 中央の「1つ星（統一の星）」に なったよ！'
  },
  {
    id: 'ck_cf_five_colors_pillar',
    answerFlagCode: 'cf',
    showFlag: true,
    question: 'ちゅうおうアフリカの こっきは、横4段（青・白・緑・黄）の どまんなかを「あかい 縦帯」が つらぬく 5色の めずらしい デザインです。この5色は なにと なにを 合体させた 色？',
    correctLabel: 'フランスの 三色旗（青白赤）と パン・アフリカ色（緑黄赤）',
    distractors: ['オリンピックの 五輪マークの 5つの 色', '5つの 隣国の こっきから 1色ずつ 集めた 色', '虹の 7色から 両端の 2色を のぞいた 5色'],
    explanation: 'アフリカの人々と ヨーロッパ（旧宗主国フランス）の人々が 仲良く 敬意を もって 結ばれるようにと、2組の 伝統色を 赤い帯で ひとつに 束ねた デザインだよ！'
  },
  {
    id: 'ck_ga_equator_yellow',
    answerFlagCode: 'ga',
    showFlag: true,
    question: '赤道直下の くに「ガボン」の こっきは 上から「みどり・きいろ・あお」の 横三色旗です。豊かな 森（緑）と 大西洋（青）の あいだにある まんなかの「きいろ」は なにを あらわす？',
    correctLabel: '国の まんなかを 通る「赤道（せきどう）」と 太陽',
    distractors: ['海岸に どこまでも つづく バナナ農園', '川底から とれる 砂金（さきん）', 'サバンナを 走る ライオンの たてがみ'],
    explanation: 'ちょうど ガボンの 国土の まんなかを「赤道」が 横切っているため、森林（緑）と 海（青）の あいだに 太陽と 赤道の「黄色い帯」が 走っているんだよ！'
  },
  {
    id: 'ck_cg_diagonal_pan_african',
    answerFlagCode: 'cg',
    question: '星や 紋章を つかわず、パン・アフリカ3色（みどり・きいろ・あか）が 左下から 右上へ「ななめ」に わかれている 中部アフリカの くには？',
    correctLabel: 'コンゴきょうわこく',
    distractors: ['コンゴみんしゅきょうわこく', 'タンザニア', 'ナミビア'],
    explanation: 'パン・アフリカ3色の 斜め帯が「コンゴきょうわこく」、水色地に 大きな 黄色い星と 赤黄の 斜め帯が おとなりの「コンゴみんしゅきょうわこく」だよ！'
  },
  {
    id: 'ck_cd_sky_blue_star',
    answerFlagCode: 'cd',
    showFlag: true,
    question: 'コンゴみんしゅきょうわこくの こっきは、あかるい 水色地に きいろで 縁取られた「あかい 斜め帯」が 走り、左上に おおきな きいろい 星が あります。水色地が あらわす 願いは？',
    correctLabel: '平和（へいわ）',
    distractors: ['ダイヤモンドの 鉱山', '赤道の スコール（大雨）', '氷河から とけだす 湖'],
    explanation: '水色は「平和」、赤は 国を 守った 人々の 尊い 犠牲、黄色は 豊かな 国土の 富、左上の 大きな 星は 輝く 未来と 団結を あらわしているよ！'
  },
  {
    id: 'ck_st_two_black_stars',
    answerFlagCode: 'st',
    showFlag: true,
    question: '赤道ちかくの「サントメ・プリンシペ」の こっき（緑・黄・緑＋左に赤い三角）には、まんなかの きいろい 帯に「くろい 星が 2つ」ならんでいます。なぜ 2つ？',
    correctLabel: '国を つくる「サントメ島」と「プリンシペ島」の 2つの 主な島',
    distractors: ['北半球と 南半球の 2つの 夜空', '独立を 助けた 2人の 大統領', '1日に 2回 やってくる 満潮の 海'],
    explanation: '国の 名前にも なっている「サントメ島」と「プリンシペ島」の 2つの 島が アフリカの 一員（黒い星）として 仲良く 並んでいる 印だよ！'
  },
  {
    id: 'ck_bi_three_motto_stars',
    answerFlagCode: 'bi',
    showFlag: true,
    question: 'ブルンジの こっきは 白い ナナメ十字の まんなかの 白い丸に、緑ふちの「あかい 六角星が 3つ」三角形に ならんでいます。この3つの 星が あらわす 国の モットー（合言葉）は？',
    correctLabel: '統一（とういつ）・労働（ろうどう）・進歩（しんぽ）',
    distractors: ['自由（じゆう）・平等（びょうどう）・博愛（はくあい）', '太陽（たいよう）・大地（だいち）・大河（たいが）', '過去（かこ）・現在（げんざい）・未来（みらい）'],
    explanation: '国の 3つの 合言葉「統一・労働・進歩」と、国内で ともに 暮らす 3つの 民族が 力を 合わせる 願いを 3つの 六角星で あらわしているよ！'
  },
  {
    id: 'ck_mu_four_bands',
    answerFlagCode: 'mu',
    question: 'インド洋の しまぐにで、上から「あか・あお・きいろ・みどり」の カラフルな 4段の 横じまだけで できている（「インド洋の貴婦人」とも呼ばれる）くには？',
    correctLabel: 'モーリシャス',
    distractors: ['コモロ', 'セーシェル', 'カーボベルデ'],
    explanation: 'あか＝独立への情熱、あお＝インド洋、きいろ＝輝く太陽の光、みどり＝一年中ゆたかな島の植物を あらわす 美しい 4色旗だよ！'
  },
  {
    id: 'ck_zm_flying_eagle_corner',
    answerFlagCode: 'zm',
    showFlag: true,
    question: 'ザンビアの こっきは 全体の 大部分が「みどり」で、右下だけに 赤・黒・オレンジの 縦帯と、その上に オレンジの ワシが います。右下の「オレンジ色」は この国の どんな 豊かな 資源を あらわす？',
    correctLabel: '銅（どう）などの 豊かな 鉱物資源',
    distractors: ['ビクトリアの 滝に かかる 夕焼けの 虹', 'サバンナ一面に 実る マンゴーや オレンジ', '砂漠の 砂丘の 色'],
    explanation: 'ザンビアは 世界有数の「銅（コッパー）」の 産地！ 銅の かがやきを「オレンジ色」で あらわし、その上を 自由の ワシが 高く 飛んでいるよ！'
  },
  {
    id: 'ck_mw_rising_red_sun',
    answerFlagCode: 'mw',
    showFlag: true,
    question: 'マラウイの こっき（黒・赤・緑の横3段）の いちばん 上の くろい 帯には、あかい「のぼりかけの 太陽（朝日）」が 描かれています。この 朝日は なにを あらわす？',
    correctLabel: 'アフリカ大陸全体に 訪れた 自由と 希望の「夜明け」',
    distractors: ['マラウイ湖に 沈んでいく 夕日', '火山の 噴火口から 見える 赤い 炎', '1年の うち 半年間 沈まない 白夜の 太陽'],
    explanation: '独立した ときに、アフリカ大陸全体に あたらしい 自由と 希望の 朝が やってきたことを 31本光の「のぼる 赤い太陽」で あらわしたんだよ！'
  },
  {
    id: 'ck_na_red_diagonal_people',
    answerFlagCode: 'na',
    showFlag: true,
    question: 'ナミビアの こっきでは、左上の 青（空と海・雨の恵み＋金の太陽）と 右下の 緑（植物・農業）の あいだを、白ふちの「あかい 斜め帯」が 走っています。まんなかの 赤と白は なにを あらわす？',
    correctLabel: 'もっとも 大切な 宝である「国民（ひとびと）」と 平和',
    distractors: ['世界で いちばん 古い ナミブ砂漠の 赤い砂と 塩', '国を ななめに 縦断する 高速鉄道', '独立記念日に 打ち上げた 花火の光'],
    explanation: '自然の 青と 緑の まんなかに、いちばん 大切な「ナミビアの 人々（赤）」と「平和・団結（白）」が 堂々と 位置する デザインだよ！'
  },

  // ===== 北中米・カリブ・南米 =====
  {
    id: 'ck_sv_dios_union_libertad',
    answerFlagCode: 'sv',
    showFlag: true,
    question: '中米の エルサルバドルの こっき（青・白・青）の まんなかの 紋章には、5つの 火山と 虹、自由の 帽子が 描かれています。5つの 火山が あらわす ものは？',
    correctLabel: 'かつて 連邦を つくっていた 中米5か国の 兄弟国',
    distractors: ['首都を 囲む 5つの 温泉地', '500年に 1度だけ 噴火する 伝説の山', '5つの 大陸すべてとの 友好'],
    explanation: '旧・中央アメリカ連邦の 5つの 国（エルサルバドル・グアテマラ・ホンジュラス・ニカラグア・コスタリカ）の つながりを 太平洋と 大西洋の 間の 5つの 火山で あらわしているよ！'
  },
  {
    id: 'ck_cr_thai_reverse_colors',
    answerFlagCode: 'cr',
    showFlag: true,
    question: '中米の「コスタリカ」の こっきは 5本の 横帯（青・白・太い赤・白・青）です。この 色の 配置と「あかと あおが ちょうど 入れ替わった そっくり配置」の アジアの くには どこ？',
    correctLabel: 'タイ（赤・白・太い紺色・白・赤）',
    distractors: ['ラオス（赤・太い青に白丸・赤）', 'カンボジア（青・太い赤に寺院・青）', 'きたちょうせん（青・白・太い赤に星・白・青）'],
    explanation: 'まんなかの 太い帯が「あか」なのが コスタリカ、まんなかの 太い帯が「紺色（あお）」なのが タイ！ 検定・選手権の 超定番ペアだよ！'
  },
  {
    id: 'ck_do_open_bible',
    answerFlagCode: 'do',
    question: '青と赤に 四分割された まんなかを 白い十字が つらぬき、その 中心の 紋章に 世界で ただひとつ「開いた 聖書（せいしょ）」が 描かれている カリブ海の くには？',
    correctLabel: 'ドミニカきょうわこく',
    distractors: ['ドミニカこく', 'ハイチ', 'パナマ'],
    explanation: 'モザンビークの 国旗にも「開いた本（教育）」が あるけれど、「開いた聖書」が 描かれている 国旗は「ドミニカきょうわこく」だけだよ！（紫のオウムが いるのは ドミニカこく！）'
  },
  {
    id: 'ck_kn_hope_and_liberty_stars',
    answerFlagCode: 'kn',
    showFlag: true,
    question: '「セントクリストファー・ネービス」の こっきには、くろい 斜め帯の なかに 2つの しろい 星が あります。国の 名前も 2つの 島ですが、公式な この 2つの 星の 意味は？',
    correctLabel: '2つの 島ではなく「希望（きぼう）」と「自由（じゆう）」',
    distractors: ['カリブ海と 大西洋の 2つの 海', '太陽と 月の 2つの 光', '夏と 冬の 2つの 季節'],
    explanation: 'これぞ 国旗検定・選手権の 有名ひっかけポイント！ 2つの 島を あらわすと 思われがちだけれど、公式の 意味は「希望と 自由」なんだよ！'
  },
  {
    id: 'ck_tt_elements_fire_earth_water',
    answerFlagCode: 'tt',
    showFlag: true,
    question: 'トリニダード・トバゴの こっきは、まっかな 地に 左上から 右下へ「白ふちの くろい 斜め帯」が 走っています。赤・黒・白の 3色は 自然の 3つの 力を あらわします。その 組み合わせは？',
    correctLabel: '太陽の「火（あか）」・ゆたかな「大地（くろ）」・きれいな「海の水（しろ）」',
    distractors: ['火山の「溶岩（あか）」・夜の「星空（くろ）」・朝の「雲（しろ）」', '情熱の「花（あか）」・石油の「アスファルト（くろ）」・砂糖の「結晶（しろ）」', 'カリブの「夕日（あか）」・ジャングルの「影（くろ）」・カモメの「翼（しろ）」'],
    explanation: '赤＝太陽と火のような活力、黒＝豊かな大地と献身、白＝島を囲む清らかな海の水と 平等を あらわす 力強い デザインだよ！'
  },
  {
    id: 'ck_co_double_yellow_band',
    answerFlagCode: 'co',
    showFlag: true,
    question: '南米の コロンビア（および エクアドル）の 横三色旗は 上から「きいろ・あお・あか」ですが、3本の 太さが 同じでは ありません。どういう バランスに なっている？',
    correctLabel: 'いちばん 上の「きいろ」だけが 半分（2 : 1 : 1）を しめる',
    distractors: ['まんなかの「あお」だけが 半分（1 : 2 : 1）を しめる', 'いちばん 下の「あか」だけが 半分（1 : 1 : 2）を しめる', '上から 順番に 3 : 2 : 1 と 少しずつ 細くなる'],
    explanation: '金や 豊かな 大地・太陽を あらわす「きいろ」が 上半分（2/4）の 太さで、海と空（青 1/4）・独立の勇気（赤 1/4）が つづく「2:1:1」比率だよ！（ベネズエラは 1:1:1 の均等！）'
  },
  {
    id: 'ck_ve_eight_stars_arch',
    answerFlagCode: 've',
    showFlag: true,
    question: 'ベネズエラの こっきは 均等な「きいろ・あお・あか」の まんなかに、しろい 星が アーチ（半円）状に ならんでいます。2006年に 1つ 増やされて いま 何個の 星が ならんでいる？',
    correctLabel: '8こ（独立宣言の7州＋英雄ボリバルゆかりのギアナ地方）',
    distractors: ['7こ（独立宣言に 参加した 最初の 7州のみ）', '10こ（南米大陸の 10の 友好国）', '12こ（1年 12か月の 太陽の 動き）'],
    explanation: 'かつては 7つの 星だったけれど、2006年に 解放者シモン・ボリバルの 願いに ちなんで ギアナ州の 星を 1つ 足し、「8つの 星」の アーチに なったよ！'
  },
  {
    id: 'ck_sr_smallest_south_america',
    answerFlagCode: 'sr',
    showFlag: true,
    question: '南米で いちばん 面積が 小さな くに「スリナム」の こっきは、緑・白・赤・白・緑の 帯の まんなかに「きいろい 五稜星」が 1つ あります。この 黄色い星が あらわす 意味は？',
    correctLabel: '多様な ルーツを もつ すべての 民族の 団結と 黄金の 未来',
    distractors: ['アマゾン川の 源流で 見つかった 伝説の 金塊', '赤道の 真上に のぼる 真昼の 太陽', '独立した 日に 見えた ハレー彗星'],
    explanation: 'アジア・アフリカ・ヨーロッパ・先住民など いろんな ルーツの 人々が 暮らす スリナムで、みんなが ひとつに 協力して 輝く 未来へ 進む 願いが こめられているよ！'
  },
  {
    id: 'ck_pe_flamingo_dream',
    answerFlagCode: 'pe',
    showFlag: true,
    question: 'ペルーの こっきは 左から「あか・しろ・あか」の 縦三色旗です。独立の 英雄 サン・マルティン将軍が 海岸で 空を 飛ぶ「ある 鳥の 群れ」を 見て この 2色を 思いついたという 伝説があります。なんの 鳥？',
    correctLabel: '胸が 白く 翼が 赤い「フラミンゴ」の 群れ',
    distractors: ['アンデスの 雪山を 飛ぶ「コンドル」の 群れ', '赤い 実を くわえた「白い ハト」の 群れ', 'アマゾン川の「赤い コンゴウインコ」の 群れ'],
    explanation: 'パラカス湾に 上陸したとき、白い 胸と 赤い 翼を もつ フラミンゴ（パリワナ）が 大空へ 飛び立つのを 見て「自由の 旗の色だ！」と ひらめいたと 伝えられているよ！'
  },

  // ===== オセアニア・太平洋の島々 =====
  {
    id: 'ck_sb_five_stars_diagonal',
    answerFlagCode: 'sb',
    showFlag: true,
    question: '太平洋の「ソロモンしょとう」の こっきは、きいろい 斜め線で 左上の「あお（海と雨）」と 右下の「みどり（大地と森）」に わかれ、左上に しろい 星が X字に ならんでいます。星は いくつ？',
    correctLabel: '5つ（独立した ときの 5つの 主な 島の グループ）',
    distractors: ['4つ（東西南北の 4つの 海）', '6つ（南十字星に 北極星を 足した 数）', '9つ（9つの サンゴの 環礁）'],
    explanation: '左上の 青い 三角の なかに、5つの 白い 星が サイコロの「5」の 目の ように きれいに 並んでいるのが ソロモンしょとう だよ！'
  },
  {
    id: 'ck_vu_boar_tusk_fern',
    answerFlagCode: 'vu',
    showFlag: true,
    question: '南太平洋の「バヌアツ」の こっきは 横向きの「Y字」デザインで、左の くろい 三角の なかに くるりと 丸まった 金色の わっかと 2枚の シダの 葉が あります。この まるい わっかは 何？',
    correctLabel: '富と 繁栄の シンボルである「イノシシの 牙（きば）」',
    distractors: ['海で とれる 光る 巻き貝の 殻', '太陽の 日食（金環日食）の リング', 'カヌーを つなぐ ヤシの ロープの 輪'],
    explanation: 'バヌアツで 古くから 豊かさと 力・平和の お守りとして 大切に されてきた「丸く 育った イノシシの 牙」と、平和の「ナメレ（シダの葉）」が 描かれているよ！'
  },
  {
    id: 'ck_ws_five_southern_cross',
    answerFlagCode: 'ws',
    showFlag: true,
    question: 'ポリネシアの しまぐに「サモア」の こっきは、あか地の 左上に 紺色の 四角が あり、その なかに「みなみじゅうじせい（南十字星）」が 白い星で 描かれています。大小あわせて いくつの 星？',
    correctLabel: '5つ（おおきな星4つ ＋ ちいさな5等星1つ）',
    distractors: ['4つ（おなじ 大きさの 星4つだけ）', '6つ（南十字星5つ ＋ 一番星1つ）', '7つ（北斗七星と おなじ 7つ）'],
    explanation: 'ニュージーランドの 南十字星は「赤い星4つ」だけれど、サモア（や オーストラリア・パプアニューギニア）の 南十字星は 小さな エプシロン星も 入れた「白い星5つ」だよ！'
  },
  {
    id: 'ck_nu_yellow_union_jack',
    answerFlagCode: 'nu',
    question: '左上に イギリスの「ユニオン・ジャック」が 入っている 世界の 国旗の なかで、ただひとつ 旗全体が あざやかな「きいろ地」で、ユニオン・ジャックの 上にも 5つの 黄色い星が 描かれている 太平洋の くには？',
    correctLabel: 'ニウエ',
    distractors: ['クックしょとう', 'ツバル', 'フィジー'],
    explanation: 'ユニオン・ジャック付きの 国旗は 青地や 水色地が ほとんどだけれど、ニウエだけは 輝く 太陽と ニュージーランドとの 温かい 友情を あらわす「黄色地」なんだよ！'
  },

  // ===== さらに選手権で差がつく重要国＆旗章学・国際プロトコル新問（8問） =====
  {
    id: 'ck_nr_equator_12star',
    answerFlagCode: 'nr',
    showFlag: true,
    question: '世界で 3番目に 小さな くに「ナウル」の こっきは、紺色の 海の まんなかに ほそい きいろい 横線が 1本 あり、その すぐ 下に 12角の 白い星が あります。この デザインが あらわす 意味は？',
    correctLabel: '黄色い線＝「赤道」の すぐ 南の 太平洋に 浮かぶ 島の 位置！',
    distractors: ['水平線から まさに 沈んだ 直後の 夕日と 一番星', '島の 地下を 横切る リン鉱石の 地層と ダイヤモンド', '日付変更線を またいで 進む 船の 航路'],
    explanation: 'きいろい 横線が 地球の「赤道（せきどう）」！ 赤道の すぐ 南（下）に ナウル島が ぽつんと あることを 地図のように おしゃれに あらわしているよ！（12角は元の12部族！）'
  },
  {
    id: 'ck_mh_rising_diagonal_rays',
    answerFlagCode: 'mh',
    showFlag: true,
    question: '太平洋の「マーシャルしょとう」の こっきでは、左上に 24本の 光の 白い星が あり、左下から 右上へ「オレンジと しろ」の 2本の 帯が だんだん 太くなりながら のびています。2本の 帯が 並ぶ 意味の ひとつは？',
    correctLabel: '国の 主な 2つの 島列「ラタック列島（日の出）」と「ラリック列島（日没）」',
    distractors: ['飛行機が とぶ 2本の 長い 滑走路', '1年に 2回 やってくる クジラの 通り道', '太平洋と 大西洋を むすぶ 2本の 海流'],
    explanation: '赤道から 右上へ のびる 帯は 国力の 発展と、平行に ならぶ 2つの サンゴ礁の 列（ラタック＝日の出と ラリック＝日没）を あらわしているよ！'
  },
  {
    id: 'ck_ck_fifteen_star_ring',
    answerFlagCode: 'ck',
    showFlag: true,
    question: '南太平洋の「クックしょとう」の こっきは、左上に ユニオン・ジャック、右側に「15個の しろい 星」が きれいな 円（リング）に なって ならんでいます。なぜ 輪っかの 形？',
    correctLabel: '15の 島々の 人々が すべて 平等に 力を 合わせ 団結しているから',
    distractors: ['丸い サンゴ礁（環礁）の 形を そのまま 写したから', '南半球の 星空が 1日で ぐるりと 回転する 軌跡だから', 'イギリスの 円卓の 騎士に ちなんだ 勲章だから'],
    explanation: '北から 南まで 広い 海に 散らばる 15の 島々が、どれが 上でも 下でも なく 平等に 手を つないで ひとつに まとまる 姿を「15個の 星の輪」で あらわしているよ！'
  },
  {
    id: 'ck_to_never_change_flag',
    answerFlagCode: 'to',
    showFlag: true,
    question: '南太平洋の 王国「トンガ」の こっき（赤地の左上の白四角に赤い十字）には、国の 憲法（けんぽう）で 定められた とても 特別な ルールが あります。どんな ルール？',
    correctLabel: '「この こっきを 永遠（えいえん）に 絶対 変更しては ならない」という ルール',
    distractors: ['「日曜日は 国じゅう どこでも こっきを 掲げては ならない」という ルール', '「王さま 以外の 人は こっきに さわっては ならない」という ルール', '「10年ごとに 十字の 大きさを 少しずつ 変える」という ルール'],
    explanation: '最初 赤十字と 紛らわしくて 1875年に 今の デザインに 変えたとき、憲法に「トンガの 国旗は 永遠に 変えては ならない」と 書きこまれたんだよ！'
  },
  {
    id: 'ck_fj_light_blue_dove',
    answerFlagCode: 'fj',
    showFlag: true,
    question: 'フィジーの こっきは あかるい 水色地の 右側に 盾の 紋章が あります。盾の 4つの 部屋には サトウキビ・ヤシの木・バナナと、左下に「オリーブの 小枝を くわえた 白い鳥」が います。なんの鳥？',
    correctLabel: '平和の シンボル「白い ハト」',
    distractors: ['海を わたる「白い カモメ」', 'フィジーの 森の「白い オウム」', '王さまの 使いの「白い ワシ」'],
    explanation: 'むかしの フィジー王国の 旗にも 描かれていた、オリーブを くわえた「平和の 白いハト」と 島の 特産フルーツ・植物が 描かれているよ！'
  },
  {
    id: 'ck_gen_hoist_and_fly',
    answerFlagCode: 'gb',
    generalTopicKey: 'vex_hoist_fly',
    question: '【旗章学（きしょうがく）用語】こっきを ポール（旗ざお）に つけたとき、ポールに 結ぶ「旗ざお側」を「ホイスト」と よびます。では 反対の「風になびく 先端側」を 英語で なんと よぶ？',
    correctLabel: 'フライ（Fly）',
    distractors: ['ウイング（Wing）', 'テイル（Tail）', 'セイル（Sail）'],
    explanation: 'ポール側＝「ホイスト（Hoist：引き上げる側）」、風に ひらひら 飛ぶ 先端側＝「フライ（Fly）」！ 国旗博士の 基本用語だよ！'
  },
  {
    id: 'ck_gen_canton_name',
    answerFlagCode: 'us',
    generalTopicKey: 'vex_canton',
    question: '【旗章学（きしょうがく）用語】アメリカの 50個の 星や、オーストラリアの ユニオン・ジャックが 入っている「こっきの 左上（ポール側の 上半分）の 四角い 区画」を 専門用語で なんと よぶ？',
    correctLabel: 'カントン（Canton）',
    distractors: ['エンブレム（Emblem）', 'コーナー（Corner）', 'ポケット（Pocket）'],
    explanation: '旗が 風に なびかなくても いちばん 目立つ 左上の 一等地を「カントン」と よび、星や 十字、紋章を 入れる 国が たくさん あるよ！'
  },
  {
    id: 'ck_gen_half_mast_rule',
    answerFlagCode: 'sa',
    generalTopicKey: 'vex_half_mast',
    question: '【こっきの 国際マナー】悲しい 出来事や 追悼（ついとう）の 気持ちを あらわす「半旗（はんき＝ポールの少し下に掲げる）」に するとき、正しい 掲げ方の 手順は どれ？',
    correctLabel: 'いちど ポールの「いちばん てっぺん」まで 上げてから、少し おろす',
    distractors: ['最初から 真ん中の 高さまで だけ 上げて 止める', 'こっきを 上下さかさまに して てっぺんまで 上げる', 'こっきを 半分に 折りたたんで てっぺんに 結ぶ'],
    explanation: '半旗に するときも まず「てっぺんまで 引き上げて 敬意を 示してから」3分の1ほど 下げるのが 世界共通の マナー！（※サウジアラビアなどは聖句があるため半旗にしません）'
  },
  {
    id: 'ck_gen_olympic_five_colors',
    answerFlagCode: 'gr',
    generalTopicKey: 'vex_olympic_colors',
    question: '【こっきと 五輪の ひみつ】オリンピックの 旗は「白地に 青・黄・黒・緑・赤の 5つの 輪」です。近代五輪の 父 クーベルタン男爵が 1913年に この「白＋5色」を 選んだ 理由は？',
    correctLabel: '当時の 世界中の すべての 国旗が、この 6色の どれかを 必ず 1色以上 使っていたから',
    distractors: ['古代ギリシャの 神殿が この 6色の 絵の具で 塗られていたから', '太陽の プリズムで 見える 6つの 光を 順番に 並べたから', '第1回大会に 参加した 6か国の 代表カラーを 1色ずつ 取ったから'],
    explanation: '「白地＋青・黄・黒・緑・赤の 6色が あれば、当時の 世界中の どの国の 国旗にも 必ず どれかの 色が ふくまれる！」という 世界平和と 団結の アイデアから 生まれたんだよ！'
  }
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildChampExtraKnowledgeRuntime(): Array<KenteiRuntimeQuestion & { generalTopicKey?: string }> {
  return CHAMP_EXTRA_KNOWLEDGE.map((spec) => {
    const country = COUNTRY_BY_CODE[spec.answerFlagCode] || ALL_COUNTRIES[0];
    const choices = shuffle([
      { label: spec.correctLabel, isCorrect: true },
      ...spec.distractors.map((d) => ({ label: d, isCorrect: false }))
    ]);

    return {
      id: spec.id,
      grade: '1',
      format: 'choice4',
      champCategory: 'origin_knowledge',
      generalTopicKey: spec.generalTopicKey,
      promptFlagCode: spec.showFlag ? spec.answerFlagCode : undefined,
      hintFlagCode: !spec.showFlag ? spec.answerFlagCode : undefined,
      question: spec.question,
      speechQuestion: 'この デザインと 特徴を もつ こっきは どれかな？',
      choices,
      answerFlagCode: spec.answerFlagCode,
      explanation: spec.explanation,
      speechExplanation: `${country.speechName}の しゅとは、${country.capital}！ ${country.fact}`
    };
  });
}
