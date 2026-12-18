import { KenteiDrillId, KenteiGradeId } from './types';

export interface StaticKenteiQuestion {
  id: string;
  grade: KenteiGradeId;
  drillTag: KenteiDrillId;
  format: 'choice4' | 'written';
  /** 問題表示時に見せる国旗コード（省略時は国旗を隠して出題し、回答後に answerFlagCode を表示） */
  promptFlagCode?: string;
  question: string;
  /** 4択問題の選択肢（シャッフルされて表示） */
  choices?: Array<{
    label: string;
    flagCode?: string;
    isCorrect: boolean;
  }>;
  /** 記述問題の正解文字列（カタカナ／ひらがな。「・」は自動入力扱い） */
  writtenAnswer?: string;
  /** 口頭モードや解説欄で見せるわかりやすい正解表記 */
  writtenDisplayAnswer?: string;
  /** もじパネルに混ぜるダミー文字候補 */
  distractorChars?: string;
  /** 回答後の解説カードに表示する代表国旗コード */
  answerFlagCode: string;
  /** 公式テキスト代わりに学べる詳しい解説 */
  explanation: string;
}

export const STATIC_KENTEI_QUESTIONS: StaticKenteiQuestion[] = [
  // ==================== 5級（入門・4択） ====================
  {
    id: 'k5_canada_leaf',
    grade: '5',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'ca',
    question: 'カナダの こっきの まんなかに えがかれている おおきな あかい はっぱは、なんの きの はっぱ かな？',
    choices: [
      { label: 'カエデ（サトウカエデ）', isCorrect: true },
      { label: 'サクラ', isCorrect: false },
      { label: 'スギ', isCorrect: false },
      { label: 'イチョウ', isCorrect: false }
    ],
    answerFlagCode: 'ca',
    explanation: 'カナダの こっきには、あまい メープルシロップが とれる「サトウカエデ（メープル）」の あかい はっぱが えがかれているよ！'
  },
  {
    id: 'k5_japan_nisshoki',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'jp',
    question: 'にほんの こっきは「ひのまる（日の丸）」と よばれるけれど、法律（ほうりつ）での 正式（せいしき）な よびかたは どれかな？',
    choices: [
      { label: 'にっしょうき（日章旗）', isCorrect: true },
      { label: 'たいようき（太陽旗）', isCorrect: false },
      { label: 'せいじょうき（星条旗）', isCorrect: false },
      { label: 'たいきょくき（太極旗）', isCorrect: false }
    ],
    answerFlagCode: 'jp',
    explanation: 'にほんの こっきの 正式な なまえは「にっしょうき（日章旗）」だよ。たてと よこの ながさの 比率（ひりつ）は 2たい3 と きまっているよ！'
  },
  {
    id: 'k5_usa_50stars',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'us',
    question: 'アメリカの こっき「せいじょうき（星条旗）」の 左上にある しろい ほしは、ぜんぶで いくつ あるかな？',
    choices: [
      { label: '50こ', isCorrect: true },
      { label: '13こ', isCorrect: false },
      { label: '30こ', isCorrect: false },
      { label: '100こ', isCorrect: false }
    ],
    answerFlagCode: 'us',
    explanation: 'しろい ほしは いまの アメリカの「50の 州（しゅう）」を あらわす 50こ だよ！'
  },
  {
    id: 'k5_china_stars',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'cn',
    question: 'ちゅうごく（中国）の まっかな こっきには、おおきな ほしと ちいさな ほしを あわせて ぜんぶで いくつの ほしが あるかな？',
    choices: [
      { label: '5つ（五星紅旗）', isCorrect: true },
      { label: '4つ', isCorrect: false },
      { label: '6つ', isCorrect: false },
      { label: '7つ', isCorrect: false }
    ],
    answerFlagCode: 'cn',
    explanation: 'おおきな ほし 1つと ちいさな ほし 4つの 合計5つで、「ごせいこうき（五星紅旗）」と よばれているよ！'
  },
  {
    id: 'k5_uk_unionjack',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'gb',
    question: '3つの じゅうじ（十字）を かさねて つくられた イギリスの こっきの ゆうめいな よびなは どれかな？',
    choices: [
      { label: 'ユニオン・ジャック', isCorrect: true },
      { label: 'トリコロール', isCorrect: false },
      { label: 'ダンネブロ', isCorrect: false },
      { label: 'サザンクロス', isCorrect: false }
    ],
    answerFlagCode: 'gb',
    explanation: 'イングランド・スコットランド・アイルランドの 3つの じゅうじを 合体（がったい）させた「ユニオン・ジャック」だよ！'
  },
  {
    id: 'k5_swiss_redcross',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'ch',
    question: 'スイスの こっきの「あか」と「しろ」の いろを ぎゃくにして つくられた、びょういんや きゅうきゅうしゃで おなじみの マークは？',
    choices: [
      { label: 'せきじゅうじ（赤十字）マーク', isCorrect: true },
      { label: 'オリンピックの マーク', isCorrect: false },
      { label: 'ゆうびんきょくの マーク', isCorrect: false },
      { label: 'ひじょうぐちの マーク', isCorrect: false }
    ],
    answerFlagCode: 'ch',
    explanation: '赤十字を つくった アンリ・デュナンの ふるさと スイスに 敬意（けいい）を はらって、しろ地に あかい じゅうじの「赤十字マーク」が うまれたよ！'
  },
  {
    id: 'k5_brazil_globe',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'br',
    question: 'ブラジルの こっきの まんなかにある あおい まるの なかには、なにが えがかれているかな？',
    choices: [
      { label: 'よぞらの ほしぞら（星座）', isCorrect: true },
      { label: 'サッカーボールの もよう', isCorrect: false },
      { label: 'うみを およぐ おさかな', isCorrect: false },
      { label: 'アマゾン川の ながれ', isCorrect: false }
    ],
    answerFlagCode: 'br',
    explanation: 'ブラジルが 共和国（きょうわこく）に なった 1889年11月15日の リオデジャネイロの ほしぞら（27個のほし）が えがかれているよ！'
  },
  {
    id: 'k5_southerncross',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'au',
    question: 'オーストラリアや サモアなどの こっきに えがかれている、南半球（みなみはんきゅう）の よぞらに みえる じゅうじの せいざは？',
    choices: [
      { label: 'みなみじゅうじせい（南十字星）', isCorrect: true },
      { label: 'ほくとしちせい（北斗七星）', isCorrect: false },
      { label: 'オリオンざ', isCorrect: false },
      { label: 'カシオペアざ', isCorrect: false }
    ],
    answerFlagCode: 'au',
    explanation: 'みなみの そらで じゅうじに かがやく「みなみじゅうじせい（サザンクロス）」は、南半球の くにの シンボルとして 大人気だよ！'
  },

  // ==================== 4級（初級〜中級・4択） ====================
  {
    id: 'k4_blue_yellow_ukraine',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    question: 'うえが「あおい そら」、したが「きいろい コムギばたけ」の 2しょくだけで できた こっきは どこの くにかな？',
    choices: [
      { label: 'ウクライナ', flagCode: 'ua', isCorrect: true },
      { label: 'ポーランド', flagCode: 'pl', isCorrect: false },
      { label: 'シエラレオネ', flagCode: 'sl', isCorrect: false },
      { label: 'ラトビア', flagCode: 'lv', isCorrect: false }
    ],
    answerFlagCode: 'ua',
    explanation: 'ウクライナの こっきは、どこまでも ひろがる「あおい そら」と ゆたかな「きいろい コムギ畑」の 2しょくだよ！（国旗検定4級の代表出題パターン！）'
  },
  {
    id: 'k4_antigua_sun',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'ag',
    question: 'アンティグア・バーブーダの こっきで、くろい そらと あおい うみの あいだに のぼっている きんいろの マークは なにかな？',
    choices: [
      { label: 'あたらしい 時代の たいよう', isCorrect: true },
      { label: 'おうさまの かんむり', isCorrect: false },
      { label: 'カリブ海の ウニ', isCorrect: false },
      { label: 'ひかる かいがら', isCorrect: false }
    ],
    answerFlagCode: 'ag',
    explanation: '7つの とがった ひかりを だす きんいろの「たいよう」！ Vの かたちは Victory（しょうり）を あらわしているよ！'
  },
  {
    id: 'k4_lebanon_cedar',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'lb',
    question: 'レバノンの こっきの まんなかに おおきく えがかれている みどりいろの きは、なんの き かな？',
    choices: [
      { label: 'レバノンズギ（杉の木）', isCorrect: true },
      { label: 'オリーブの木', isCorrect: false },
      { label: 'ヤシの木', isCorrect: false },
      { label: 'マツの木', isCorrect: false }
    ],
    answerFlagCode: 'lb',
    explanation: 'むかしから 神聖（しんせい）で じょうぶな 木として たいせつに されてきた「レバノンズギ（レバノン杉）」だよ！'
  },
  {
    id: 'k4_palau_fullmoon',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'pw',
    question: 'パラオの こっきは にほんの 日の丸に そっくりだけれど、あおい うみに うかぶ「きいろい まる」は なにを あらわしているかな？',
    choices: [
      { label: 'まんげつ（満月）', isCorrect: true },
      { label: 'たいよう（太陽）', isCorrect: false },
      { label: 'おおきな レモン', isCorrect: false },
      { label: 'しんじゅ（真珠）', isCorrect: false }
    ],
    answerFlagCode: 'pw',
    explanation: 'ひっかけ注意！ パラオの きいろい まるは たいようではなく、ゆたかな 収穫（しゅうかく）と 平和を あらわす「まんげつ（満月）」だよ！'
  },
  {
    id: 'k4_bhutan_jewel',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'bt',
    question: 'ブータンの こっきに いる しろい りゅう（雷龍ドゥルク）が、4ほんの あしで しっかり つかんでいる まるい ものは なにかな？',
    choices: [
      { label: 'ほうぎょく（宝玉・たからのたま）', isCorrect: true },
      { label: 'たいようの たま', isCorrect: false },
      { label: 'ドラゴンフルーツ', isCorrect: false },
      { label: 'たいこの バチ', isCorrect: false }
    ],
    answerFlagCode: 'bt',
    explanation: 'くにの ゆたかさと 安全を まもる「ほうぎょく（宝の珠）」を 4本の 足で ぎゅっと つかんでいるよ！'
  },
  {
    id: 'k4_mexico_snake',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'mx',
    question: 'メキシコの こっきの まんなかで、サボテンの うえに とまった ワシが くちばしで くわえている いきものは なにかな？',
    choices: [
      { label: 'ヘビ', isCorrect: true },
      { label: 'トカゲ', isCorrect: false },
      { label: 'サカナ', isCorrect: false },
      { label: 'カエル', isCorrect: false }
    ],
    answerFlagCode: 'mx',
    explanation: 'アステカの 伝説で「サボテンの 上で ヘビを くわえた ワシが いる 場所に 都（みやこ）を つくりなさい」という お告げが もとに なっているよ！'
  },
  {
    id: 'k4_pan_african_colors',
    grade: '4',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'et',
    question: 'エチオピアの こっきが お手本になり、ガーナや セネガルなど アフリカの こっきに たくさん つかわれている「みどり・きいろ・あか」を なんと よぶかな？',
    choices: [
      { label: 'パン・アフリカしょく（色）', isCorrect: true },
      { label: 'パン・アラブしょく（色）', isCorrect: false },
      { label: 'サバンナ・カラー', isCorrect: false },
      { label: 'スカンジナビア・カラー', isCorrect: false }
    ],
    answerFlagCode: 'et',
    explanation: 'アフリカで 独立を まもりぬいた エチオピアに あこがれて ひろまった「パン・アフリカしょく（汎アフリカ色）」だよ！'
  },
  {
    id: 'k4_nordic_cross',
    grade: '4',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'se',
    question: 'スウェーデンや デンマークのように、たての 線が すこし 左（ポール側）に よった じゅうじの デザインを なんと よぶかな？',
    choices: [
      { label: 'スカンジナビアじゅうじ', isCorrect: true },
      { label: 'サザンクロス', isCorrect: false },
      { label: 'ユニオン・クロス', isCorrect: false },
      { label: 'アルプスじゅうじ', isCorrect: false }
    ],
    answerFlagCode: 'se',
    explanation: '北欧（スカンジナビア）の くにぐにに 共通する「スカンジナビアじゅうじ（北欧十字）」と よばれる デザインだよ！'
  },
  {
    id: 'k4_srilanka_sword',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'lk',
    question: 'スリランカの こっきで、きんいろの ライオンが みぎの まえあしに もっている ものは なにかな？',
    choices: [
      { label: 'けん（剣）', isCorrect: true },
      { label: 'おうさまの カギ', isCorrect: false },
      { label: 'こうちゃの はっぱ', isCorrect: false },
      { label: 'たいまつ（火）', isCorrect: false }
    ],
    answerFlagCode: 'lk',
    explanation: 'きんいろの ライオンが 勇気と 正義を あらわす「けん（剣）」を もっていて、四隅には ボダイジュの 葉が 4枚 えがかれているよ！'
  },
  {
    id: 'k4_taiwan_rays',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'tw',
    question: 'たいわん（台湾）の はたの 左上に えがかれている しろい たいようからは、なんぼんの ひかりが でているかな？',
    choices: [
      { label: '12ほん', isCorrect: true },
      { label: '8ぽん', isCorrect: false },
      { label: '16ぽん', isCorrect: false },
      { label: '24ほん', isCorrect: false }
    ],
    answerFlagCode: 'tw',
    explanation: '1年12か月や むかしの 1日12刻（じこく）を あらわす「12ほん」の しろい ひかりが のびているよ！'
  },

  // ==================== 3級（中級・4択＋記述） ====================
  {
    id: 'k3_usa_49stars_1year',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'us',
    question: '1959年に アラスカが アメリカの 州になり、星条旗の ほしが「49こ」に なりました。この「ほし49この こっき」は なんねんかん つづいたかな？',
    choices: [
      { label: 'たった 1ねんかん（翌年ハワイが州になり50個に！）', isCorrect: true },
      { label: '10ねんかん', isCorrect: false },
      { label: '25ねんかん', isCorrect: false },
      { label: '50ねんかん', isCorrect: false }
    ],
    answerFlagCode: 'us',
    explanation: '国旗検定3級の 有名問題！ すぐ翌年の 1960年に ハワイが 50番目の 州になったため、49個の 星条旗は たった1年間しか つかわれなかったよ！'
  },
  {
    id: 'k3_usa_13stripes',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'us',
    question: 'アメリカの こっきの あかと しろの しましまは「13ぼん」あります。この 13 という 数字は なにの かずかな？',
    choices: [
      { label: 'イギリスから 独立（どくりつ）したときの 最初の 13州', isCorrect: true },
      { label: 'アメリカに ある おおきな 川の かず', isCorrect: false },
      { label: '最初の 大統領（だいとうりょう）たちの かず', isCorrect: false },
      { label: '独立した 日が 13日だったから', isCorrect: false }
    ],
    answerFlagCode: 'us',
    explanation: 'ほしの 数は 州が ふえるたびに 50個まで ふえたけれど、しましまの 13本は 独立したときの 最初の 13州を ずっと 記念しているよ！'
  },
  {
    id: 'k3_pan_arab_colors',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'jo',
    question: 'ヨルダン・クウェート・アラブ首長国連邦などに 共通して つかわれている「あか・しろ・くろ・みどり」の 4しょくを なんと よぶかな？',
    choices: [
      { label: 'パン・アラブしょく（汎アラブ色）', isCorrect: true },
      { label: 'パン・アフリカしょく', isCorrect: false },
      { label: 'パン・スラブしょく', isCorrect: false },
      { label: 'オアシス・カラー', isCorrect: false }
    ],
    answerFlagCode: 'jo',
    explanation: 'むかしの イスラム王朝ゆかりの 4色（ハーシム家の赤・ウマイヤ朝の白・アッバース朝の黒・ファーティマ朝の緑）で「パン・アラブ色」と よぶよ！'
  },
  {
    id: 'k3_philippines_war_flip',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'ph',
    question: 'フィリピンの こっきは ふだん「うえが あお・したが あか」だけれど、上下を ぎゃくにして「うえを あか」にして かかげるのは どんなとき？',
    choices: [
      { label: 'くにが 戦争（せんそう）や 非常事態の とき', isCorrect: true },
      { label: 'お正月（おしょうがつ）の お祝いの とき', isCorrect: false },
      { label: 'あたらしい 大統領が きまった とき', isCorrect: false },
      { label: '夜（よる）に かかげる とき', isCorrect: false }
    ],
    answerFlagCode: 'ph',
    explanation: 'あおは 平和、あかは 勇気を あらわしていて、戦争状態の ときだけ 赤を 上に ひっくり返して かかげる 世界でも めずらしい ルールが あるよ！'
  },
  {
    id: 'k3_square_vatican',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'ch',
    question: 'スイスと ならんで、せかいで 2つしか ない「正方形（たてと よこが おなじ ながさ）」の こっきは どこの くにかな？',
    choices: [
      { label: 'バチカン', flagCode: 'va', isCorrect: true },
      { label: 'モナコ', flagCode: 'mc', isCorrect: false },
      { label: 'サンマリノ', flagCode: 'sm', isCorrect: false },
      { label: 'マルタ', flagCode: 'mt', isCorrect: false }
    ],
    answerFlagCode: 'va',
    explanation: '世界で 正方形（1たい1）の こっきは「スイス」と「バチカン」の 2か国だけ！ ぜひ セットで おぼえよう！'
  },
  {
    id: 'k3_uganda_crane',
    grade: '3',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'ug',
    question: 'ウガンダの こっきの まんなかで、片足（かたあし）を あげて「前へ すすむ くに」を あらわしている とりは なにかな？',
    choices: [
      { label: 'ホオジロカンムリヅル（ツル）', isCorrect: true },
      { label: 'フラミンゴ', isCorrect: false },
      { label: 'ダチョウ', isCorrect: false },
      { label: 'クジャク', isCorrect: false }
    ],
    answerFlagCode: 'ug',
    explanation: 'あたまに 金色の かんむりのような 羽をもつ 国鳥「ホオジロカンムリヅル」が、元気よく 片足を 前に あげているよ！'
  },
  {
    id: 'k3_w_nepal',
    grade: '3',
    drillTag: 'history_master',
    format: 'written',
    promptFlagCode: 'np',
    question: '【きじゅつ】せかいで ただひとつ、四角形ではなく 2つの 三角形が かさなった かたちを している くにの なまえは？',
    writtenAnswer: 'ネパール',
    writtenDisplayAnswer: 'ネパール',
    distractorChars: 'ブータンインドチベ',
    answerFlagCode: 'np',
    explanation: '世界で ただひとつ 四角形ではない こっきは「ネパール」！ 上に 月、下に 太陽が えがかれ、ヒマラヤの 山並みも あらわしているよ。'
  },
  {
    id: 'k3_w_kaede',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    promptFlagCode: 'ca',
    question: '【きじゅつ】カナダの こっきの まんなかに おおきく えがかれている あかい はっぱは、なんの きの はっぱ？（カタカナ3もじ）',
    writtenAnswer: 'カエデ',
    writtenDisplayAnswer: 'カエデ（サトウカエデ）',
    distractorChars: 'サクラスギマツヤシ',
    answerFlagCode: 'ca',
    explanation: 'カナダの シンボル「カエデ（サトウカエデ）」の 葉！ はっぱの とがった 先端は 11か所 あるよ。'
  },
  {
    id: 'k3_w_cotedivoire',
    grade: '3',
    drillTag: 'lookalikes',
    format: 'written',
    promptFlagCode: 'ci',
    question: '【きじゅつ】アイルランドと 左右が ぎゃくで、左から「オレンジ・しろ・みどり」に ならんでいる アフリカの くには？',
    writtenAnswer: 'コートジボワール',
    writtenDisplayAnswer: 'コートジボワール',
    distractorChars: 'アイルランドナイジェ',
    answerFlagCode: 'ci',
    explanation: '左が みどりなら アイルランド、左が オレンジなら「コートジボワール」だよ！ カカオ豆でも 有名な 国だね。'
  },
  {
    id: 'k3_w_bangladesh',
    grade: '3',
    drillTag: 'lookalikes',
    format: 'written',
    promptFlagCode: 'bd',
    question: '【きじゅつ】ゆたかな みどり地に、すこし 左寄りの まっかな たいようが えがかれている 南アジアの くには？',
    writtenAnswer: 'バングラデシュ',
    writtenDisplayAnswer: 'バングラデシュ',
    distractorChars: 'パラオインドネパ',
    answerFlagCode: 'bd',
    explanation: '風に ひらひら なびいたときに 太陽が 真ん中に 見えるよう、すこしだけ ポール側（左）に 赤い丸が ずらしてある「バングラデシュ」だよ！'
  },
  {
    id: 'k3_w_cyprus',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    promptFlagCode: 'cy',
    question: '【きじゅつ】まっしろな こっきに、オレンジいろの「しまの 地図」と 2本の オリーブの 枝が えがかれている しまぐには？',
    writtenAnswer: 'キプロス',
    writtenDisplayAnswer: 'キプロス',
    distractorChars: 'マルタギリシャコソボ',
    answerFlagCode: 'cy',
    explanation: 'むかしから 銅（どう）が とれたので 銅色の オレンジで 島の 形を えがいた「キプロス」だよ！'
  },

  // ==================== 2級（上級・4択＋記述） ====================
  {
    id: 'k2_oman_khanjar',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'om',
    question: 'オマーンの こっきの 左上に えがかれている、先が まがった さやに はいった イスラム文化の 伝統的な たんけん（短剣）の なまえは？',
    choices: [
      { label: 'ハンジャル', isCorrect: true },
      { label: 'マチェーテ', isCorrect: false },
      { label: 'シャムシール', isCorrect: false },
      { label: 'ククリ', isCorrect: false }
    ],
    answerFlagCode: 'om',
    explanation: '国旗検定2級の 定番問題！ オマーンの 男性が 正装で 腰に つける 伝統の 短剣「ハンジャル」と 2本の 剣が クロスしているよ！'
  },
  {
    id: 'k2_dominica_purple_parrot',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    question: 'こっきでは とっても めずらしい「むらさきいろ」の むねを もつ オウム（シスロウオウム）が まんなかに いる カリブ海の くには？',
    choices: [
      { label: 'ドミニカこく', flagCode: 'dm', isCorrect: true },
      { label: 'ドミニカきょうわこく', flagCode: 'do', isCorrect: false },
      { label: 'セントビンセント・グレナディーン', flagCode: 'vc', isCorrect: false },
      { label: 'グレナダ', flagCode: 'gd', isCorrect: false }
    ],
    answerFlagCode: 'dm',
    explanation: '紫色の 染料は むかし とても 高価だったため 紫を つかう 国旗は 超レア！「ドミニカ国（dm）」の 国鳥シスロウオウムに 使われているよ！'
  },
  {
    id: 'k2_greece_9stripes',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'gr',
    question: 'ギリシャの こっきの あおと しろの しましまは「9ほん」あります。この 9ほんは なにを あらわしているかな？',
    choices: [
      { label: '「自由か 死か」という ギリシャ語の 合言葉の 9つの 音（音節）', isCorrect: true },
      { label: 'ギリシャに ある 9つの おおきな しま', isCorrect: false },
      { label: 'オリンポスの 9人の かみさま', isCorrect: false },
      { label: 'アテネの パルテノン神殿の 9本の 柱', isCorrect: false }
    ],
    answerFlagCode: 'gr',
    explanation: '独立戦争の 合言葉「エレフセリア・イ・サナトス（自由か、しからずんば死か）」が ギリシャ語で 9音節（9つの音）なことに 由来しているよ！'
  },
  {
    id: 'k2_grenada_nutmeg',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    promptFlagCode: 'gd',
    question: 'グレナダの こっきの 左側の みどりの 三角の なかに ちょこんと えがかれている、ハンバーグ料理などにも つかう この島の 名産スパイスは？',
    choices: [
      { label: 'ナツメグの 実', isCorrect: true },
      { label: 'カカオの 実', isCorrect: false },
      { label: 'コーヒー豆', isCorrect: false },
      { label: 'トウガラシ', isCorrect: false }
    ],
    answerFlagCode: 'gd',
    explanation: '「スパイスの島」グレナダは 世界有数の ナツメグ産地！ 黄色い 実が パカッと われて 赤い 種皮が のぞく ナツメグが えがかれているよ！'
  },
  {
    id: 'k2_saudi_never_halfmast',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'sa',
    question: 'サウジアラビアの こっきは、かなしい 出来事が あっても 絶対に ポールの 途中まで 下げる「半旗（はんき）」に しません。なぜかな？',
    choices: [
      { label: '神聖（しんせい）な 信仰の ことばが アラビア語で 書かれているから', isCorrect: true },
      { label: 'さばくの 風が つよくて 飛ばされてしまうから', isCorrect: false },
      { label: '白い 剣が 下を 向かないように するため', isCorrect: false },
      { label: '王さまの 名前が 書かれているから', isCorrect: false }
    ],
    answerFlagCode: 'sa',
    explanation: 'イスラム教の 神聖な 言葉「シャハーダ」が 書かれているため、半旗に したり サッカーボール等に プリントしたりすることが 禁じられているよ！'
  },
  {
    id: 'k2_uk_missing_wales',
    grade: '2',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'gb',
    question: 'イギリスの ユニオン・ジャックには イングランド・スコットランド・アイルランドの 十字が 入っていますが、デザインに 入っていない 4つ目の 地域は？',
    choices: [
      { label: 'ウェールズ（赤いドラゴンの旗をもつ地域）', isCorrect: true },
      { label: 'コーンウォール', isCorrect: false },
      { label: 'ロンドン', isCorrect: false },
      { label: 'ジブラルタル', isCorrect: false }
    ],
    answerFlagCode: 'gb',
    explanation: 'ユニオン・ジャックが できた 1606年より 前に ウェールズは すでに イングランドと 一緒に なっていたため、ウェールズの 赤い竜は 入っていないんだ！'
  },
  {
    id: 'k2_w_taegukgi',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    promptFlagCode: 'kr',
    question: '【きじゅつ】かんこく（韓国）の こっきの 正式な よびなは、まんなかの あかと あおの まるから「〇〇〇〇〇き（太極旗）」？（ひらがな6もじ）',
    writtenAnswer: 'たいきょくき',
    writtenDisplayAnswer: 'たいきょくき（太極旗）',
    distractorChars: 'にっしょうせいじょう',
    answerFlagCode: 'kr',
    explanation: '国旗検定2級の 記述問題でも おなじみ！ まんなかの 陰陽（いんよう）の 円を あらわす「たいきょくき（太極旗）」だよ！'
  },
  {
    id: 'k2_w_khanjar',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    promptFlagCode: 'om',
    question: '【きじゅつ】オマーンの こっきの 左上に えがかれている、伝統的な たんけん（短剣）の なまえは？（カタカナ5もじ）',
    writtenAnswer: 'ハンジャル',
    writtenDisplayAnswer: 'ハンジャル',
    distractorChars: 'マチェーテサーベルダ',
    answerFlagCode: 'om',
    explanation: 'オマーンの 国章でもある 伝統の 短剣「ハンジャル」！ 記述でも 書けるように しておくと 2級〜1級で 大活躍するよ！'
  },
  {
    id: 'k2_w_denmark',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    promptFlagCode: 'dk',
    question: '【きじゅつ】1219年に そらから 舞いおりた 伝説が あり、世界最古級の こっき「ダンネブロ」を もつ 北欧の くには？',
    writtenAnswer: 'デンマーク',
    writtenDisplayAnswer: 'デンマーク',
    distractorChars: 'ノルウェースイスフィ',
    answerFlagCode: 'dk',
    explanation: '「デーン人の 布（ダンネブロ）」と よばれる「デンマーク」国旗！ 北欧諸国の スカンジナビア十字の 元祖だよ！'
  },
  {
    id: 'k2_w_qatar',
    grade: '2',
    drillTag: 'lookalikes',
    format: 'written',
    promptFlagCode: 'qa',
    question: '【きじゅつ】バーレーンの ギザギザは 5つだけれど、えび茶色と しろの こまかい ギザギザが「9つ」ある ほそながい こっきの くには？',
    writtenAnswer: 'カタール',
    writtenDisplayAnswer: 'カタール',
    distractorChars: 'バーレーンオマーンク',
    answerFlagCode: 'qa',
    explanation: '5つの ギザギザが バーレーン、9つの 細かい ギザギザで 世界一 横に 細長いのが「カタール」だよ！'
  },
  {
    id: 'k2_w_ecuador',
    grade: '2',
    drillTag: 'lookalikes',
    format: 'written',
    promptFlagCode: 'ec',
    question: '【きじゅつ】コロンビアと おなじ「きいろ・あお・あか（2:1:1）」の まんなかに、アンデスコンドルの 国章が ついた 南米の くには？',
    writtenAnswer: 'エクアドル',
    writtenDisplayAnswer: 'エクアドル',
    distractorChars: 'コロンビアベネズエ',
    answerFlagCode: 'ec',
    explanation: 'マーク無しが コロンビア、8つ星アーチが ベネズエラ、コンドルの 紋章つきが 赤道（エクアドル）の 国「エクアドル」だよ！'
  },
  {
    id: 'k2_w_angola',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    promptFlagCode: 'ao',
    question: '【きじゅつ】うえが あか・したが くろで、まんなかに 半分の「はぐるま（歯車）」と 大きな なた「マチェーテ」が クロスしている アフリカの くには？',
    writtenAnswer: 'アンゴラ',
    writtenDisplayAnswer: 'アンゴラ',
    distractorChars: 'モザンビークケニアガー',
    answerFlagCode: 'ao',
    explanation: '工業の 歯車と 農業の マチェーテ、そして 社会主義ゆかりの 星を 組み合わせた「アンゴラ」の かっこいい こっきだよ！'
  },

  // ==================== 1級（マスタークラス・4択＋記述 50:50相当） ====================
  {
    id: 'k1_brazil_inverted_crux',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'choice4',
    question: 'みなみじゅうじせい（南十字星）を えがいた こっきの うち、「天球の 外側から 地球を 見通した 図」のため 実際の 夜空と【左右が ぎゃく】に なっているのは？',
    choices: [
      { label: 'ブラジル', flagCode: 'br', isCorrect: true },
      { label: 'オーストラリア', flagCode: 'au', isCorrect: false },
      { label: 'サモア', flagCode: 'ws', isCorrect: false },
      { label: 'パプアニューギニア', flagCode: 'pg', isCorrect: false }
    ],
    answerFlagCode: 'br',
    explanation: '国旗検定1級の 名物問題！ ブラジルの 星座球は 地球の 外（神さまの視点）から 眺めた 天球儀なので、地上から 見上げた 星空と 左右が 反転しているよ！'
  },
  {
    id: 'k1_jamaica_no_rwb',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    question: '2017年に モーリタニアが 赤い帯を 追加したことで、いま 世界の 国旗で ただひとつ「あか・しろ・あお の どの色も 使っていない」国旗になったのは？',
    choices: [
      { label: 'ジャマイカ（みどり・きいろ・くろ）', flagCode: 'jm', isCorrect: true },
      { label: 'スリランカ', flagCode: 'lk', isCorrect: false },
      { label: 'タンザニア', flagCode: 'tz', isCorrect: false },
      { label: 'バハマ', flagCode: 'bs', isCorrect: false }
    ],
    answerFlagCode: 'jm',
    explanation: '198か国すべての 国旗の なかで「あか・しろ・あお」が 1色も 入っていないのは、いまや「ジャマイカ（緑・黄・黒）」ただ1か国だけなんだ！'
  },
  {
    id: 'k1_malta_george_cross',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    promptFlagCode: 'mt',
    question: 'マルタの こっきの 左上に えがかれている 銀色の 十字メダルは、第二次世界大戦での 島民の 勇気を たたえて おくられた なんという 勲章（くんしょう）？',
    choices: [
      { label: 'ジョージ・クロス勲章', isCorrect: true },
      { label: 'ビクトリア・クロス勲章', isCorrect: false },
      { label: 'マルタ騎士団クロス', isCorrect: false },
      { label: 'ノーベル平和メダル', isCorrect: false }
    ],
    answerFlagCode: 'mt',
    explanation: '当時の イギリス国王 ジョージ6世から マルタ島全体の 人々の 勇気に おくられた「ジョージ・クロス」が そのまま 国旗に 刻まれているよ！'
  },
  {
    id: 'k1_sun_of_may',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'ar',
    question: 'アルゼンチンと ウルグアイの こっきに えがかれている「かおの ある たいよう」は、独立運動が はじまった 月にちなんで なんと よばれる？',
    choices: [
      { label: 'ごがつの たいよう（ソル・デ・マヨ）', isCorrect: true },
      { label: 'しちがつの たいよう', isCorrect: false },
      { label: 'アンデスの たいよう', isCorrect: false },
      { label: 'ミナミの たいよう', isCorrect: false }
    ],
    answerFlagCode: 'ar',
    explanation: '1810年5月の「五月革命」の ときに 雲の 切れ間から 差した 太陽と インカ帝国の 太陽神インティに 由来する「五月の太陽（ソル・デ・マヨ）」だよ！'
  },
  {
    id: 'k1_nauru_equator',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'choice4',
    promptFlagCode: 'nr',
    question: 'ナウルの こっきの まんなかを 横切る 細い きいろい ラインと、その すぐ下の 白い 12光線の 星は なにを あらわしている？',
    choices: [
      { label: '赤道（せきどう）の すぐ南（南緯0度32分）にある 自分の 島の 位置！', isCorrect: true },
      { label: '水平線から しずむ 夕日と 一番星', isCorrect: false },
      { label: '島を 一周する 道路と 空港', isCorrect: false },
      { label: 'サンゴ礁の ビーチと 真珠', isCorrect: false }
    ],
    answerFlagCode: 'nr',
    explanation: '青い 太平洋を 走る 黄色い 線は「赤道」！ 赤道の ほんの少し 南に ナウル島が あり、12の 部族が 1つに まとまったことを 12光線の 星で 示しているよ！'
  },
  {
    id: 'k1_chad_romania_diff',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'choice4',
    question: 'ヨーロッパの ルーマニアと ほとんど 見分けが つかない「左から 青・黄・赤」の 縦三色旗（青が少しだけ濃い紺色）を もつ アフリカの くには？',
    choices: [
      { label: 'チャド', flagCode: 'td', isCorrect: true },
      { label: 'マリ', flagCode: 'ml', isCorrect: false },
      { label: 'ギニア', flagCode: 'gn', isCorrect: false },
      { label: 'ガボン', flagCode: 'ga', isCorrect: false }
    ],
    answerFlagCode: 'td',
    explanation: '1989年に ルーマニアが 真ん中の 国章を 外したため、先に この3色を つかっていた アフリカの「チャド」が 国連に 相談したほど そっくりな 2枚だよ！'
  },
  {
    id: 'k1_monaco_indonesia_ratio',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'choice4',
    question: 'どちらも「上が赤・下が白」の インドネシアと モナコの こっき。正式な 縦横比率（たて：よこ）を くらべたとき、正しいのは どれ？',
    choices: [
      { label: 'インドネシア（2:3）の ほうが 横長で、モナコ（4:5）の ほうが 正方形に 近い', isCorrect: true },
      { label: 'モナコの ほうが 細長く、インドネシアは 正方形（1:1）である', isCorrect: false },
      { label: 'どちらも まったく 同じ 1:2 である', isCorrect: false },
      { label: 'モナコには 裏面だけに 王冠が 描かれている', isCorrect: false }
    ],
    answerFlagCode: 'mc',
    explanation: '1級で よく 問われる 比率問題！ インドネシアは 2:3、モナコは 4:5 で モナコの ほうが ちょっぴり ずんぐり四角い かたちだよ！'
  },
  {
    id: 'k1_slovenia_triglav',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'choice4',
    promptFlagCode: 'si',
    question: 'スロベニアの こっき（白・青・赤）の 左上の 紋章に えがかれている 3つの 峰（みね）を もつ 最高峰の 山の なまえは？',
    choices: [
      { label: 'トリグラウ山', isCorrect: true },
      { label: 'マッターホルン', isCorrect: false },
      { label: 'モンブラン', isCorrect: false },
      { label: 'オリンポス山', isCorrect: false }
    ],
    answerFlagCode: 'si',
    explanation: 'スロバキア（赤い盾に二重十字）と 見分ける 重要ポイント！ スロベニアの 青い 盾には「3つの頭」という 意味の 最高峰トリグラウ山が 描かれているよ！'
  },
  {
    id: 'k1_w_botswana',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    promptFlagCode: 'bw',
    question: '【1級きじゅつ】乾燥（かんそう）した 土地が おおく、みずいろの こっきに「雨への 願い（雨乞いの気持ち）」を こめ、まんなかに シマウマの 白黒帯を いれた アフリカの くには？',
    writtenAnswer: 'ボツワナ',
    writtenDisplayAnswer: 'ボツワナ（ボツワナ共和国）',
    distractorChars: 'ナミビアザンビアケニ',
    answerFlagCode: 'bw',
    explanation: '国旗検定1級の 代表記述問題！ ボツワナの 国の 標語も「プーラ（雨よ降れ！）」といい、お金の 単位にも なっているほど 水を 大切に しているよ！'
  },
  {
    id: 'k1_w_paraguay',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    promptFlagCode: 'py',
    question: '【1級きじゅつ】せかいで ただひとつ、こっきの「おもて（五月の星）」と「うら（ライオンと自由の帽子）」で まんなかの マークが ちがう 南米の くには？',
    writtenAnswer: 'パラグアイ',
    writtenDisplayAnswer: 'パラグアイ',
    distractorChars: 'ウルグアイボリビアチ',
    answerFlagCode: 'py',
    explanation: '現存する 国の 国旗で 表と 裏の 図柄が 公式に ちがうのは 世界で「パラグアイ」ただ 1か国だけだよ！'
  },
  {
    id: 'k1_w_jamaica',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    promptFlagCode: 'jm',
    question: '【1級きじゅつ】せかいで ただひとつ「あか・しろ・あお」を 1色も つかわず、みどり・きいろ・くろの 3色だけで できている カリブ海の くには？',
    writtenAnswer: 'ジャマイカ',
    writtenDisplayAnswer: 'ジャマイカ',
    distractorChars: 'バハマキューバハイチ',
    answerFlagCode: 'jm',
    explanation: '太陽は 輝き（黄）、大地は 緑、困難（黒）を のりこえる という意味の「ジャマイカ」！ 1級で 絶対に 押さえたい 1枚だよ！'
  },
  {
    id: 'k1_w_mozambique',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    promptFlagCode: 'mz',
    question: '【1級きじゅつ】こっきに 現代の 自動小銃「AK-47」、農具の「クワ」、教育の「開いた本」が かさねて えがかれている アフリカの くには？',
    writtenAnswer: 'モザンビーク',
    writtenDisplayAnswer: 'モザンビーク',
    distractorChars: 'アンゴラジンバブエ',
    answerFlagCode: 'mz',
    explanation: '防衛（銃）・農業生産（クワ）・教育（本）を シンボルにした「モザンビーク」！ 現代の ライフル銃が 入った 唯一の国旗として 有名だよ！'
  },
  {
    id: 'k1_w_belize',
    grade: '1',
    drillTag: 'living_nature',
    format: 'written',
    promptFlagCode: 'bz',
    question: '【1級きじゅつ】マホガニーの おおきな 木の 左右に、斧（おの）と オールを もった「2人の にんげん」が えがかれている 中米の くには？',
    writtenAnswer: 'ベリーズ',
    writtenDisplayAnswer: 'ベリーズ',
    distractorChars: 'ホンジュラスパナマ',
    answerFlagCode: 'bz',
    explanation: '人物が はっきり 2人 描かれ、12色以上が 使われた カラフルな 国章入りの 国旗といえば 中央アメリカの「ベリーズ」だよ！'
  },
  {
    id: 'k1_w_kyrgyzstan',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    promptFlagCode: 'kg',
    question: '【1級きじゅつ】あかい こっきの 40本光の たいようの まんなかに、丸い 移動式テント「ユルト」の 天井（てんじょう）が えがかれている 中央アジアの くには？',
    writtenAnswer: 'キルギス',
    writtenDisplayAnswer: 'キルギス',
    distractorChars: 'カザフスタンウズベ',
    answerFlagCode: 'kg',
    explanation: '40の 部族の 太陽と 遊牧民の テント「ユルト（トゥンドゥク）」の 天井模様を 組み合わせた「キルギス」だよ！'
  },
  {
    id: 'k1_w_liechtenstein',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    promptFlagCode: 'li',
    question: '【1級きじゅつ】1936年の オリンピックで ハイチと こっきが 同じだと 気づき、翌年 左上に 金色の「おうかん（王冠）」を つけ足した ヨーロッパの くには？',
    writtenAnswer: 'リヒテンシュタイン',
    writtenDisplayAnswer: 'リヒテンシュタイン',
    distractorChars: 'ルクセンブルクモナコ',
    answerFlagCode: 'li',
    explanation: 'スイスと オーストリアの あいだに ある 小さな 公国「リヒテンシュタイン」！ 五輪での ハプニングから 王冠が ついた 歴史エピソードは 1級頻出だよ！'
  },
  {
    id: 'k1_w_tuvalu',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    promptFlagCode: 'tv',
    question: '【1級きじゅつ】みずいろの こっきに、9つの サンゴの しまの「ほんとうの 地図の 並びかた」と おなじ 位置で 9つの 黄色い 星が ならぶ 南太平洋の くには？',
    writtenAnswer: 'ツバル',
    writtenDisplayAnswer: 'ツバル',
    distractorChars: 'キリバスナウルサモア',
    answerFlagCode: 'tv',
    explanation: 'こっきを 縦に して 見ると 実際の 9つの 環礁の 地図と ぴったり 一致する「ツバル」だよ！'
  },
  {
    id: 'k1_w_kosovo',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    promptFlagCode: 'xk',
    question: '【1級きじゅつ】キプロスと ならんで「自分の くにの 地図の かたち」が こっきの まんなかに 金色で えがかれ、上に 6つの 白い 星が ならぶ ヨーロッパの くには？',
    writtenAnswer: 'コソボ',
    writtenDisplayAnswer: 'コソボ',
    distractorChars: 'セルビアボスニアマル',
    answerFlagCode: 'xk',
    explanation: '自国の 地図シルエットが 入る 国旗は「キプロス」と「コソボ」の 2つ！ 6つの 星は コソボに 暮らす 6つの 民族の 平和な 共存を あらわすよ。'
  },
  {
    id: 'k1_w_brazil',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    promptFlagCode: 'br',
    question: '【1級きじゅつ】天球の 外側から 見た 星空を えがいたため、みなみじゅうじせいが 実際の 夜空とは「左右ぎゃく」に なっている 南米の くには？',
    writtenAnswer: 'ブラジル',
    writtenDisplayAnswer: 'ブラジル',
    distractorChars: 'アルゼンチンペルーチ',
    answerFlagCode: 'br',
    explanation: '中央の 白い 帯には ポルトガル語で「オルデン・イ・プログレッソ（秩序と進歩）」と 書かれている「ブラジル」だよ！'
  }
];
