import { StaticKenteiQuestion } from './kenteiQuestions';

export const EXTRA_KENTEI_543: StaticKenteiQuestion[] = [
  // ==================== 5級 追加22問（合計30問） ====================
  {
    id: 'k5_france_tricolore',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'fr',
    question: 'フランスの こっきのように、3つの いろを ならべた こっきを フランスごで なんと よぶかな？',
    choices: [
      { label: 'トリコロール', isCorrect: true },
      { label: 'ユニオン・ジャック', isCorrect: false },
      { label: 'サザンクロス', isCorrect: false },
      { label: 'モノクローム', isCorrect: false }
    ],
    answerFlagCode: 'fr',
    explanation: 'フランスごで 3つの いろを「トリコロール」と よぶよ！ ひだりから あお・しろ・あかの じゅんばんだよ。'
  },
  {
    id: 'k5_australia_no_kangaroo',
    grade: '5',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'au',
    question: 'オーストラリアで とても ゆうめいな どうぶつ「カンガルー」は、オーストラリアの こっきの なかに えがかれているかな？',
    choices: [
      { label: 'えがかれていない', isCorrect: true },
      { label: 'まんなかに おおきく 1ぴき いる', isCorrect: false },
      { label: 'コアラと いっしょに えがかれている', isCorrect: false },
      { label: 'みぎしたに ちいさく ジャンプしている', isCorrect: false }
    ],
    answerFlagCode: 'au',
    explanation: 'よく まちがえる ひっかけもんだい！ カンガルーは くにの シンボルだけれど、こっきには ユニオンジャックと 6つの しろい ほしだけが えがかれているよ！'
  },
  {
    id: 'k5_italy_pizza_colors',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'it',
    question: 'ピザや パスタで ゆうめいな イタリアの こっきは、ひだりから どんな 3しょくが ならんでいるかな？',
    choices: [
      { label: 'みどり・しろ・あか', isCorrect: true },
      { label: 'あお・しろ・あか', isCorrect: false },
      { label: 'あか・きいろ・あか', isCorrect: false },
      { label: 'くろ・あか・きいろ', isCorrect: false }
    ],
    answerFlagCode: 'it',
    explanation: 'バジルの みどり、モッツァレラチーズの しろ、トマトの あかで「マルゲリータピザの 3しょく」と おぼえると わすれないよ！'
  },
  {
    id: 'k5_germany_3colors',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'de',
    question: 'ドイツの こっきは よこに 3だんの いろが ならんでいるよ。うえから どの じゅんばん かな？',
    choices: [
      { label: 'くろ・あか・きいろ', isCorrect: true },
      { label: 'あか・しろ・あお', isCorrect: false },
      { label: 'みどり・しろ・オレンジ', isCorrect: false },
      { label: 'あお・きいろ・あか', isCorrect: false }
    ],
    answerFlagCode: 'de',
    explanation: 'ドイツの こっきは うえから「くろ・あか・きいろ（きんいろ）」の よこ3だんだよ！ たてに ならぶ ベルギーと まちがえないように しよう。'
  },
  {
    id: 'k5_vietnam_one_star',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'vn',
    question: 'ベトナムの まっかな こっきの まんなかには、なにが えがかれているかな？',
    choices: [
      { label: 'おおきな きいろい ほし 1つ', isCorrect: true },
      { label: 'しろい みかづき', isCorrect: false },
      { label: 'あおい たいよう', isCorrect: false },
      { label: 'みどりの ヤシのき', isCorrect: false }
    ],
    answerFlagCode: 'vn',
    explanation: 'あか地に おおきな きいろい 五角の ほしが 1つだけ かがやく「きんせいこうき（金星紅旗）」だよ！'
  },
  {
    id: 'k5_india_wheel',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'in',
    question: 'カレーや タージマハルで ゆうめいな インドの こっきの まんなかには、どんな マークが えがかれているかな？',
    choices: [
      { label: 'あおい 糸車の わっか', isCorrect: true },
      { label: 'きんいろの ゾウさん', isCorrect: false },
      { label: 'あかい ハスの おはな', isCorrect: false },
      { label: 'みどりの クジャク', isCorrect: false }
    ],
    answerFlagCode: 'in',
    explanation: 'むかしの アショーカおうの「ほうりん（チャクラ）」という 24本の スポークが ある あおい わっかが えがかれているよ！'
  },
  {
    id: 'k5_turkey_moon_star',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'tr',
    question: 'のびる アイスや ききゅうで ゆうめいな トルコの まっかな こっきには、しろい いろで なにが えがかれているかな？',
    choices: [
      { label: 'みかづき（三日月）と ほし', isCorrect: true },
      { label: 'たいよう と くも', isCorrect: false },
      { label: 'おうかん と けん', isCorrect: false },
      { label: 'チューリップの はな', isCorrect: false }
    ],
    answerFlagCode: 'tr',
    explanation: 'あかい こっきに しろい「みかづき と ほし」が えがかれていて、イスラム文化の シンボルとして たくさんの くにの お手本になったよ！'
  },
  {
    id: 'k5_argentina_sun_face',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'ar',
    question: 'サッカーが つよい アルゼンチンの みずいろと しろの こっきの まんなかにある「たいよう」には、どんな とくちょうが あるかな？',
    choices: [
      { label: 'めや はな・くちの「かお」が えがかれている', isCorrect: true },
      { label: 'サングラスを かけている', isCorrect: false },
      { label: 'たいようが まっくろに ぬられている', isCorrect: false },
      { label: 'たいようが 3つ ならんでいる', isCorrect: false }
    ],
    answerFlagCode: 'ar',
    explanation: 'アルゼンチンと おとなりの ウルグアイの こっきには、め・はな・くちが ある「かおつきの たいよう」が えがかれているよ！'
  },
  {
    id: 'k5_jamaica_colors',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'jm',
    question: 'かけっこや おんがくが さかんな ジャマイカの こっきに つかわれている 3つの いろは どれかな？',
    choices: [
      { label: 'みどり・きいろ・くろ', isCorrect: true },
      { label: 'あか・しろ・あお', isCorrect: false },
      { label: 'あお・しろ・みどり', isCorrect: false },
      { label: 'ピンク・しろ・みずいろ', isCorrect: false }
    ],
    answerFlagCode: 'jm',
    explanation: 'きいろい ナナメじゅうじ（×）で わかれた「みどり・きいろ・くろ」の かっこいい 3しょくだよ！'
  },
  {
    id: 'k5_finland_blue_white',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'fi',
    question: 'サンタクロースの ふるさと フィンランドの こっきは、ましろな ゆきと、もうひとつ「なに」を あらわす あおい じゅうじで できているかな？',
    choices: [
      { label: 'たくさんの みずうみ（湖）と そら', isCorrect: true },
      { label: 'ブルーベリーの くだもの', isCorrect: false },
      { label: 'トナカイの そり', isCorrect: false },
      { label: 'こおりの おしろ', isCorrect: false }
    ],
    answerFlagCode: 'fi',
    explanation: 'フィンランドには 18万個以上も みずうみが あるので、ゆきの「しろ」と みずうみの「あお」で こっきが できているよ！'
  },
  {
    id: 'k5_spain_coat_of_arms',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'es',
    question: 'あか・きいろ・あかの スペインの こっきで、きいろい おびの すこし ひだりよりに えがかれている マークの いちばん うえには なにが のっているかな？',
    choices: [
      { label: 'おうさまの かんむり（王冠）', isCorrect: true },
      { label: 'サッカーボール', isCorrect: false },
      { label: 'フラメンコの ぼうし', isCorrect: false },
      { label: 'おおきな ひまわり', isCorrect: false }
    ],
    answerFlagCode: 'es',
    explanation: 'スペインは 王さまが いる 王国（おうこく）なので、こっきの 紋章（もんしょう）の てっぺんに 立派な「おうかん」が のっているよ！'
  },
  {
    id: 'k5_egypt_bird',
    grade: '5',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'eg',
    question: 'ピラミッドで ゆうめいな エジプトの こっき（あか・しろ・くろ）の まんなかに、きんいろで えがかれている とりは なにかな？',
    choices: [
      { label: 'ワシ', isCorrect: true },
      { label: 'ペンギン', isCorrect: false },
      { label: 'フクロウ', isCorrect: false },
      { label: 'ハト', isCorrect: false }
    ],
    answerFlagCode: 'eg',
    explanation: 'むかしの 英雄（えいゆう）サラディンの シンボルである きんいろの「ワシ」が まんなかで むねを はっているよ！'
  },
  {
    id: 'k5_singapore_5stars',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'sg',
    question: 'マーライオンで ゆうめいな シンガポールの こっきの 左上には、しろい みかづきの となりに しろい ほしが いくつ まるく ならんでいるかな？',
    choices: [
      { label: '5つ', isCorrect: true },
      { label: '1つ', isCorrect: false },
      { label: '3つ', isCorrect: false },
      { label: '8つ', isCorrect: false }
    ],
    answerFlagCode: 'sg',
    explanation: '平和・進歩・正義・平等・民主を あらわす「5つの しろい ほし」が まるい わっかに なって ならんでいるよ！'
  },
  {
    id: 'k5_kenya_shield',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'ke',
    question: 'ライオンや キリンの サバンナで ゆうめいな ケニアの こっきの まんなかには、くにを まもる なにが えがかれているかな？',
    choices: [
      { label: 'マサイぞくの たて（盾）と 2ほんの やり（槍）', isCorrect: true },
      { label: 'おおきな ライオンの かお', isCorrect: false },
      { label: 'キリンの ながい くび', isCorrect: false },
      { label: 'きんいろの おうかん', isCorrect: false }
    ],
    answerFlagCode: 'ke',
    explanation: 'ケニアに くらす マサイ族の 伝統的な「たて と クロスした 2本の しろい やり」が かっこよく えがかれているよ！'
  },
  {
    id: 'k5_southafrica_colors',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'za',
    question: 'みなみアフリカの カラフルな こっきは、横にした「Y」のような かたちで ぜんぶで なんしょく つかわれているかな？',
    choices: [
      { label: '6しょく', isCorrect: true },
      { label: '2しょく', isCorrect: false },
      { label: '3しょく', isCorrect: false },
      { label: '10しょく', isCorrect: false }
    ],
    answerFlagCode: 'za',
    explanation: 'いろんな ひとたちが なかよく 1つの 未来へ すすむ 道を「Y」の かたちと カラフルな「6しょく」で あらわしているよ！'
  },
  {
    id: 'k5_greece_sea_cross',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'gr',
    question: 'オリンピックが はじまった くに ギリシャの こっきは、どんな 2つの いろで できているかな？',
    choices: [
      { label: 'あお と しろ', isCorrect: true },
      { label: 'あか と きいろ', isCorrect: false },
      { label: 'みどり と くろ', isCorrect: false },
      { label: 'オレンジ と しろ', isCorrect: false }
    ],
    answerFlagCode: 'gr',
    explanation: 'エーゲ海の きれいな 海と 空を あらわす「あお」と、純粋さを あらわす「しろ」の しましま＆左上の じゅうじだよ！'
  },
  {
    id: 'k5_thailand_center_color',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'th',
    question: 'ゾウさんで ゆうめいな タイの こっきは 5ほんの 横じまに なっているよ。いちばん まんなかの いちばん 太い おびは なにいろ かな？',
    choices: [
      { label: 'こい あお（紺色）', isCorrect: true },
      { label: 'きいろ', isCorrect: false },
      { label: 'みどり', isCorrect: false },
      { label: 'くろ', isCorrect: false }
    ],
    answerFlagCode: 'th',
    explanation: 'うえから「あか・しろ・太いあお・しろ・あか」！ まんなかの 太い 紺色は 王室（王さま）を あらわしているよ。'
  },
  {
    id: 'k5_sweden_colors',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'se',
    question: '北欧（ほくおう）の スウェーデンの こっきは、あおい そらと うみの うえに なにいろの じゅうじが えがかれているかな？',
    choices: [
      { label: 'きいろ', isCorrect: true },
      { label: 'くろ', isCorrect: false },
      { label: 'みどり', isCorrect: false },
      { label: 'むらさき', isCorrect: false }
    ],
    answerFlagCode: 'se',
    explanation: 'あざやかな「あお地」に、あたたかい 太陽と 自由を あらわす「きいろい じゅうじ」が かがやいているよ！'
  },
  {
    id: 'k5_saudi_color',
    grade: '5',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'sa',
    question: 'ひろい さばくが ある サウジアラビアの こっきは、イスラム教で たいせつに されている「なにいろ」が ベースに なっているかな？',
    choices: [
      { label: 'みどりいろ', isCorrect: true },
      { label: 'みずいろ', isCorrect: false },
      { label: 'ピンクいろ', isCorrect: false },
      { label: 'オレンジいろ', isCorrect: false }
    ],
    answerFlagCode: 'sa',
    explanation: '砂漠の 国にとって あこがれの オアシスや 天国を あらわす「みどりいろ」に、しろい アラビアもじと 剣が えがかれているよ！'
  },
  {
    id: 'k5_malaysia_moon_sunstar',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'my',
    question: 'マレーシアの こっきは アメリカの しましまに すこし にてるけれど、左上の あおい 四角の なかには なにが えがかれているかな？',
    choices: [
      { label: 'きいろい みかづき と ほし', isCorrect: true },
      { label: 'しろい ほし 50こ', isCorrect: false },
      { label: 'ふたごの のっぽタワー', isCorrect: false },
      { label: 'あかい カエデの はっぱ', isCorrect: false }
    ],
    answerFlagCode: 'my',
    explanation: 'あかと しろの 14本の しましまに、きいろい「みかづき と 14本の ひかりの ほし」が えがかれているよ！'
  },
  {
    id: 'k5_netherlands_oldest_tricolor',
    grade: '5',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'nl',
    question: 'チューリップと 風車で ゆうめいな オランダの こっきは、よこ3だんで うえから どの いろの ならびかな？',
    choices: [
      { label: 'あか・しろ・あお', isCorrect: true },
      { label: 'くろ・あか・きいろ', isCorrect: false },
      { label: 'みどり・しろ・あか', isCorrect: false },
      { label: 'きいろ・あお・あか', isCorrect: false }
    ],
    answerFlagCode: 'nl',
    explanation: '世界で いちばん 古い 三色旗と いわれる オランダの こっきは、うえから「あか・しろ・こいあお」だよ！'
  },
  {
    id: 'k5_nepal_not_rectangle',
    grade: '5',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'np',
    question: 'エベレスト山が ある ネパールの こっきは、せかいで ただひとつ どんな めずらしい かたちを しているかな？',
    choices: [
      { label: '2つの さんかくけいが かさなった かたち', isCorrect: true },
      { label: 'まんまる（円）の かたち', isCorrect: false },
      { label: 'ハートの かたち', isCorrect: false },
      { label: 'ほしの かたち', isCorrect: false }
    ],
    answerFlagCode: 'np',
    explanation: 'せかいの こっきの なかで ただひとつ 四角形ではなく、2つの 三角が たてに かさなった かたちを しているよ！'
  },

  // ==================== 4級 追加25問（合計35問） ====================
  {
    id: 'k4_papua_bird',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'pg',
    question: 'パプアニューギニアの あかと くろの こっきに、きいろい シルエットで えがかれている きれいな かざり羽の とりは なにかな？',
    choices: [
      { label: 'ゴクラクチョウ', isCorrect: true },
      { label: 'キーウィ', isCorrect: false },
      { label: 'ペンギン', isCorrect: false },
      { label: 'ペリカン', isCorrect: false }
    ],
    answerFlagCode: 'pg',
    explanation: 'パプアニューギニアの 森に すむ 美しい 国鳥「ゴクラクチョウ」が 羽を ひろげて 飛んでいるよ！'
  },
  {
    id: 'k4_nz_red_stars',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'nz',
    question: 'オーストラリアと ニュージーランドの こっきを 見分けるとき、ニュージーランドの みなみじゅうじせいの ほしは「なにいろで いくつ」あるかな？',
    choices: [
      { label: 'しろい ふちどりの「あかい ほし」が 4つ', isCorrect: true },
      { label: 'まっしろな ほしが 6つ', isCorrect: false },
      { label: 'きいろい ほしが 5つ', isCorrect: false },
      { label: 'みどりの ほしが 3つ', isCorrect: false }
    ],
    answerFlagCode: 'nz',
    explanation: 'しろい ほし6個が オーストラリア、しろふちの「あかい ほし4個」が ニュージーランド！ これだけで 一発で 見分けられるよ！'
  },
  {
    id: 'k4_laos_fullmoon',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'la',
    question: 'ラオスの こっき（あか・太いあお・あか）の まんなかにある「しろい まる」は、メコン川の うえに うかぶ なにを あらわしているかな？',
    choices: [
      { label: 'まんまるの つき（満月）', isCorrect: true },
      { label: 'ゆきだるま', isCorrect: false },
      { label: 'サッカーボール', isCorrect: false },
      { label: 'しろい ゾウの たまご', isCorrect: false }
    ],
    answerFlagCode: 'la',
    explanation: 'パラオと おなじく、ラオスの まんなかの しろい まるも メコン川を てらす「まんげつ（満月）」を あらわしているよ！'
  },
  {
    id: 'k4_cambodia_building',
    grade: '4',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'kh',
    question: 'カンボジアの こっきの まんなかに しろく えがかれている、せかいでも めずらしい「本物の たてもの」の 遺跡（いせき）は なにかな？',
    choices: [
      { label: 'アンコール・ワット', isCorrect: true },
      { label: 'タージ・マハル', isCorrect: false },
      { label: 'ピラミッド', isCorrect: false },
      { label: 'ばんりの ちょうじょう', isCorrect: false }
    ],
    answerFlagCode: 'kh',
    explanation: 'こっきに 実在する おおきな 建物が そのまま 大きく えがかれている 代表が カンボジアの「アンコール・ワット」だよ！'
  },
  {
    id: 'k4_albania_two_heads',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'al',
    question: 'ヨーロッパの アルバニアの まっかな こっきに くろく えがかれている ワシには、どんな めずらしい とくちょうが あるかな？',
    choices: [
      { label: 'あたまが 2つ ある', isCorrect: true },
      { label: 'あしが 4ほん ある', isCorrect: false },
      { label: 'しっぽが ヘビに なっている', isCorrect: false },
      { label: 'メガネを かけている', isCorrect: false }
    ],
    answerFlagCode: 'al',
    explanation: '東と 西の 両方を 見守る むかしの ローマ帝国ゆかりの「そうとうの ワシ（あたまが 2つある ワシ）」だよ！'
  },
  {
    id: 'k4_ghana_black_star',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'gh',
    question: 'チョコレートの カカオで ゆうめいな ガーナの こっき（あか・きいろ・みどり）の まんなかには、なにいろの ほしが あるかな？',
    choices: [
      { label: 'くろい ほし', isCorrect: true },
      { label: 'しろい ほし', isCorrect: false },
      { label: 'あおい ほし', isCorrect: false },
      { label: 'ピンクの ほし', isCorrect: false }
    ],
    answerFlagCode: 'gh',
    explanation: 'アフリカの 自由を みちびく「くろい ほし（ブラックスター）」！ サッカーの ガーナ代表チームの 愛称にも なっているよ。'
  },
  {
    id: 'k4_poland_vs_indonesia',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'pl',
    question: 'インドネシアと モナコの こっきは「うえが あか・したが しろ」だけれど、上下が ぎゃくで「うえが しろ・したが あか」の ヨーロッパの くには？',
    choices: [
      { label: 'ポーランド', isCorrect: true },
      { label: 'オーストリア', isCorrect: false },
      { label: 'マルタ', isCorrect: false },
      { label: 'シンガポール', isCorrect: false }
    ],
    answerFlagCode: 'pl',
    explanation: 'うえが「しろ（白いワシに由来）」で したが「あか」なのが ポーランド！ インドネシアとは 上下ぎゃくだよ。'
  },
  {
    id: 'k4_ireland_left_green',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'ie',
    question: '「エメラルドの しま」と よばれる アイルランドの こっきは、ポール側（ひだり）から どの じゅんばんで 3しょくが ならんでいるかな？',
    choices: [
      { label: 'みどり・しろ・オレンジ', isCorrect: true },
      { label: 'オレンジ・しろ・みどり', isCorrect: false },
      { label: 'みどり・きいろ・あか', isCorrect: false },
      { label: 'あお・しろ・オレンジ', isCorrect: false }
    ],
    answerFlagCode: 'ie',
    explanation: 'ひだりが「みどり」なのが アイルランド！ ひだりが「オレンジ」になると アフリカの コートジボワールに なるよ。'
  },
  {
    id: 'k4_argentina_uruguay_region',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'uy',
    question: 'アルゼンチンと ならんで、左上に「かおの ついた たいよう」が えがかれ、しろと あおの 9ほんの しましまを もつ 南アメリカの くには？',
    choices: [
      { label: 'ウルグアイ', isCorrect: true },
      { label: 'チリ', isCorrect: false },
      { label: 'ペルー', isCorrect: false },
      { label: 'ボリビア', isCorrect: false }
    ],
    answerFlagCode: 'uy',
    explanation: 'おとなり同士の アルゼンチンと「ウルグアイ」は、どちらも 独立ゆかりの「ごがつの たいよう（かおつきの太陽）」を えがいているよ！'
  },
  {
    id: 'k4_kazakhstan_sky_eagle',
    grade: '4',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'kz',
    question: 'カザフスタンの きれいな みずいろの こっきで、きんいろの たいようの すぐ したを 気持ちよさそうに とんでいる とりは なにかな？',
    choices: [
      { label: 'ワシ', isCorrect: true },
      { label: 'ツル', isCorrect: false },
      { label: 'ハクチョウ', isCorrect: false },
      { label: 'ツバメ', isCorrect: false }
    ],
    answerFlagCode: 'kz',
    explanation: 'ひろい 草原（ステップ）の 空を 自由に 舞う きんいろの「イヌワシ（ステップワシ）」が たいようを 背に とんでいるよ！'
  },
  {
    id: 'k4_kiribati_bird_sun',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'ki',
    question: 'せかいで いちばん はやく あたらしい 1日（あさ）が やってくる キリバスの こっきには、なみと たいようの うえに なにが とんでいるかな？',
    choices: [
      { label: 'グンカンドリ', isCorrect: true },
      { label: 'トビウオ', isCorrect: false },
      { label: 'ひこうき', isCorrect: false },
      { label: 'ウミガメ', isCorrect: false }
    ],
    answerFlagCode: 'ki',
    explanation: '白と青の 太平洋の 波から のぼる 朝日と、その上を 飛ぶ「グンカンドリ」が えがかれているよ！'
  },
  {
    id: 'k4_morocco_green_star',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'ma',
    question: 'アフリカ北部の モロッコの まっかな こっきの まんなかには、一筆書き（ひとふでがき）のような 線だけの ほしが あるよ。なにいろ かな？',
    choices: [
      { label: 'みどりいろの ほし', isCorrect: true },
      { label: 'きいろく ぬりつぶした ほし', isCorrect: false },
      { label: 'まっしろな ほし', isCorrect: false },
      { label: 'みずいろの ほし', isCorrect: false }
    ],
    answerFlagCode: 'ma',
    explanation: 'ベトナムは「きいろい星」だけれど、モロッコは あか地に イスラムの「みどりいろの 五芒星（ソロモンの星）」が えがかれているよ！'
  },
  {
    id: 'k4_israel_star_of_david',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'il',
    question: 'イスラエルの しろと あおの こっきの まんなかに えがかれている「ダビデの ほし」は、いくつの とがった 角が ある ほし かな？',
    choices: [
      { label: '6つ', isCorrect: true },
      { label: '4つ', isCorrect: false },
      { label: '5つ', isCorrect: false },
      { label: '8つ', isCorrect: false }
    ],
    answerFlagCode: 'il',
    explanation: '上向きの 三角と 下向きの 三角を かさねた 六角の ほし（ダビデの星・ヘキサグラム）だよ！'
  },
  {
    id: 'k4_tunisia_white_circle',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'tn',
    question: 'トルコと チュニジアは どちらも あかい こっきに 三日月と ほしだけれど、チュニジアだけに ある「見分けポイント」は どれかな？',
    choices: [
      { label: 'まんなかに「しろい まる」が あり、そのなかに あかい 月と星が はいっている', isCorrect: true },
      { label: '三日月が みどりいろに なっている', isCorrect: false },
      { label: 'ほしが 5つ ならんでいる', isCorrect: false },
      { label: 'まわりに きいろい しましまが ある', isCorrect: false }
    ],
    answerFlagCode: 'tn',
    explanation: 'あか地に そのまま しろい 月星なら トルコ、まんなかの「しろい 丸」の なかに あかい 月星が 入っていれば チュニジアだよ！'
  },
  {
    id: 'k4_pakistan_white_stripe',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'pk',
    question: 'パキスタンの みどりと しろの こっきで、ポール側（左端）にある「たての しろい おび」は なにを あらわしているかな？',
    choices: [
      { label: 'イスラム教以外の ほかの 宗教の ひとたちとの 平和', isCorrect: true },
      { label: 'ヒマラヤに つもった ゆき', isCorrect: false },
      { label: 'おいしい ミルクティー', isCorrect: false },
      { label: 'インダス川の しろい しぶき', isCorrect: false }
    ],
    answerFlagCode: 'pk',
    explanation: 'こい みどりは イスラム教、左の しろい おびは キリスト教や ヒンドゥー教など すべての 人々が ともに 平和に くらすことを あらわすよ！'
  },
  {
    id: 'k4_madagascar_3blocks',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'mg',
    question: 'キツネザルや バオバブの木で ゆうめいな マダガスカルの こっきは、左に たての「しろ」、右側に 上下の「なにいろ と なにいろ」が あるかな？',
    choices: [
      { label: 'うえが あか、したが みどり', isCorrect: true },
      { label: 'うえが あお、したが きいろ', isCorrect: false },
      { label: 'うえが くろ、したが オレンジ', isCorrect: false },
      { label: 'うえが むらさき、したが ピンク', isCorrect: false }
    ],
    answerFlagCode: 'mg',
    explanation: '左に「しろ」、右上に「あか」、右下に「みどり」の 3ブロック！ ベナン（左が緑・右上黄・右下赤）と 形が おなじ 仲間だよ。'
  },
  {
    id: 'k4_fiji_lightblue',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'fj',
    question: 'ユニオン・ジャックが 左上に 入っている オセアニアの こっきの なかで、太平洋の あかるい「みずいろ」が ベースで 右に 盾の 紋章がある 島国は？',
    choices: [
      { label: 'フィジー', isCorrect: true },
      { label: 'ニュージーランド', isCorrect: false },
      { label: 'サモア', isCorrect: false },
      { label: 'トンガ', isCorrect: false }
    ],
    answerFlagCode: 'fj',
    explanation: 'あかるい 水色地に ユニオン・ジャックなら「フィジー」（盾の紋章）か「ツバル」（9つの黄色い星）の どちらかだよ！'
  },
  {
    id: 'k4_cuba_vs_puertorico_colors',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'cu',
    question: 'カリブ海の キューバの こっきは、あおと しろの 5ほんの 横じまに、左側に「なにいろの 三角形」と しろい 1つ星が あるかな？',
    choices: [
      { label: 'あかい 三角形', isCorrect: true },
      { label: 'みどりの 三角形', isCorrect: false },
      { label: 'くろい 三角形', isCorrect: false },
      { label: 'きいろい 三角形', isCorrect: false }
    ],
    answerFlagCode: 'cu',
    explanation: 'あおと しろの しましまに、自由と 情熱の「あかい 三角形＋しろい 一つ星（ラ・エストレージャ・ソリタリア）」が キューバだよ！'
  },
  {
    id: 'k4_panama_4quarters',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'pa',
    question: 'おおきな 運河（うんが）で ゆうめいな パナマの こっきは 4つの 四角に わかれているよ。しろい 部屋の なかには なにが えがかれているかな？',
    choices: [
      { label: 'あおい ほし 1つ と、あかい ほし 1つ', isCorrect: true },
      { label: 'おおきな ふね 2そう', isCorrect: false },
      { label: 'きいろい たいよう 2つ', isCorrect: false },
      { label: 'みどりの ヤシの木', isCorrect: false }
    ],
    answerFlagCode: 'pa',
    explanation: '4つに 区切られた 市松模様（いちまつもよう）で、左上の 白に「あおい星」、右下の 白に「あかい星」が 入っている かわいい こっきだよ！'
  },
  {
    id: 'k4_chile_lone_star',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'cl',
    question: '南北に ほそながーい 南米の チリの こっきは、したが「あか」、右上は「しろ（アンデスの雪）」、左上の あおい 四角の なかには なにが あるかな？',
    choices: [
      { label: 'しろい ほし 1つ', isCorrect: true },
      { label: 'きいろい たいよう', isCorrect: false },
      { label: 'モアイぞうの イラスト', isCorrect: false },
      { label: 'しろい じゅうじ', isCorrect: false }
    ],
    answerFlagCode: 'cl',
    explanation: '南の 空の 案内星を あらわす「しろい 一つ星」が 左上の 青い 四角に かがやく チリの こっきだよ！'
  },
  {
    id: 'k4_georgia_5crosses',
    grade: '4',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'ge',
    question: 'コーカサス地方の ジョージアの こっきは、まっしろな 地に「あかい じゅうじ（十字）」が ぜんぶで いくつ えがかれているかな？',
    choices: [
      { label: 'ぜんぶで 5つ', isCorrect: true },
      { label: 'まんなかに 1つだけ', isCorrect: false },
      { label: 'よこに 3つ', isCorrect: false },
      { label: 'ぜんぶで 10こ', isCorrect: false }
    ],
    answerFlagCode: 'ge',
    explanation: 'まんなかの おおきな 赤十字と 四隅の 4つの 小さな 十字で、合計「5つの じゅうじ（五十字旗）」だよ！'
  },
  {
    id: 'k4_seychelles_rays',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'sc',
    question: 'インド洋の きれいな しまぐに セーシェルの こっきは、左下（ポール下）の 1点から 5つの いろが どんなふうに ひろがっているかな？',
    choices: [
      { label: '虹の ビームのように ナナメ放射状（おうぎ形）に ひろがっている', isCorrect: true },
      { label: 'うずまき（グルグル）の かたちに なっている', isCorrect: false },
      { label: '水玉（ドット）もように なっている', isCorrect: false },
      { label: '階段の ような ギザギザに なっている', isCorrect: false }
    ],
    answerFlagCode: 'sc',
    explanation: '左下から「あお・きいろ・あか・しろ・みどり」の 5色が 元気よく ビームみたいに ひろがる 一度見たら 忘れない こっきだよ！'
  },
  {
    id: 'k4_tonga_red_cross',
    grade: '4',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'to',
    question: '南太平洋の 王国 トンガの こっきは まっかな 地で、左上の しろい 四角の なかに「なに」が えがかれているかな？',
    choices: [
      { label: 'あかい じゅうじ（十字）', isCorrect: true },
      { label: 'あおい クジラ', isCorrect: false },
      { label: 'きいろい ほし', isCorrect: false },
      { label: 'みどりの ヤシの木', isCorrect: false }
    ],
    answerFlagCode: 'to',
    explanation: '病院の 赤十字マークと 見間違えないよう、全体を 赤くして 左上の 白い 四角の なかに 赤い 十字を おさめた デザインだよ！'
  },
  {
    id: 'k4_cook_15stars_ring',
    grade: '4',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'ck',
    question: 'クックしょとうの こっきの 右側には、15個の しまを あらわす 15個の しろい ほしが どんな かたちに ならんでいるかな？',
    choices: [
      { label: 'まるい わっか（リング）の かたち', isCorrect: true },
      { label: 'まっすぐ 1列', isCorrect: false },
      { label: '四角い わくの かたち', isCorrect: false },
      { label: '大きな 矢印の かたち', isCorrect: false }
    ],
    answerFlagCode: 'ck',
    explanation: '15の 島の 人々が 手を つないで 助け合う 絆（きずな）を、15個の 白い 星の「まるい 輪っか」で あらわしているよ！'
  },
  {
    id: 'k4_bahamas_triangle_sea',
    grade: '4',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'bs',
    question: 'カリブ海の バハマの こっきで、上下の きれいな「アクアマリン（水色）」と まんなかの「きいろ」は、それぞれ なにを あらわしているかな？',
    choices: [
      { label: 'すきとおった カリブの 海 と、きんいろの 砂浜（ビーチ）', isCorrect: true },
      { label: '氷の 山 と、イナズマの ひかり', isCorrect: false },
      { label: 'おおきな 川 と、トウモロコシ畑', isCorrect: false },
      { label: 'あめの 空 と、ひまわり畑', isCorrect: false }
    ],
    answerFlagCode: 'bs',
    explanation: 'バハマの 美しい ターコイズブルーの「海」が 金色の「砂浜」を はさんでいる 景色を そのまま こっきに したんだよ！'
  },

  // ==================== 3級 追加25問（4択14＋記述11 → 合計36問） ====================
  {
    id: 'k3_pan_slavic_colors',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'cz',
    question: 'ロシア・チェコ・スロバキア・セルビアなど、東ヨーロッパの スラブ系の くにぐにに おおい「しろ・あお・あか」の 3しょくを なんと よぶかな？',
    choices: [
      { label: 'はんスラブしょく', isCorrect: true },
      { label: 'パン・アフリカしょく', isCorrect: false },
      { label: 'パン・アラブしょく', isCorrect: false },
      { label: 'バルト・カラー', isCorrect: false }
    ],
    answerFlagCode: 'cz',
    explanation: '1848年の プラハでの スラブ民族会議で きめられた「しろ・あお・あか」の 3色を「汎スラブ色」と よぶよ！ 3大カラーグループの 1つ！'
  },
  {
    id: 'k3_central_america_blue_white',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'hn',
    question: 'ホンジュラス・エルサルバドル・ニカラグア・グアテマラの こっきは、すべて「あお・しろ・あお」の 3本帯です。2本の「あお」は なにを あらわす？',
    choices: [
      { label: '中央アメリカを はさむ「太平洋」と「カリブ海（大西洋）」の 2つの 海', isCorrect: true },
      { label: '昼の 空 と 夜の 空', isCorrect: false },
      { label: '2本の 大きな 川', isCorrect: false },
      { label: '雨季（うき）と 乾季（かんき）', isCorrect: false }
    ],
    answerFlagCode: 'hn',
    explanation: 'むかし「中央アメリカ連邦」という 1つの 国だった 仲間たち！ 太平洋と カリブ海という 2つの 海に はさまれた 大地（白）を あらわすよ！'
  },
  {
    id: 'k3_czech_blue_triangle_reason',
    grade: '3',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'cz',
    question: 'チェコの こっきは、もともと「上白・下赤」の 2色でしたが、ある おとなりの 国と まったく 同じだったため 左に 青い三角を 足しました。どの国？',
    choices: [
      { label: 'ポーランド', isCorrect: true },
      { label: 'オーストリア', isCorrect: false },
      { label: 'ハンガリー', isCorrect: false },
      { label: 'スイス', isCorrect: false }
    ],
    answerFlagCode: 'cz',
    explanation: '独立したとき おとなりの「ポーランド（上白・下赤）」と 見分けが つかなかったため、1920年に 左側に スロバキアゆかりの 青い 三角を 足したんだよ！'
  },
  {
    id: 'k3_austria_legend_oldest',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'at',
    question: 'オーストリアの「あか・しろ・あか」の こっきには、1191年の 戦いで 騎士の 白い 服が 赤く 染まったあと、なにを 外したら 真ん中だけ 白く 残ったという 伝説がある？',
    choices: [
      { label: 'こしの ベルト（帯）', isCorrect: true },
      { label: 'むねの マフラー', isCorrect: false },
      { label: 'おおきな 盾（たて）', isCorrect: false },
      { label: '背中の マント', isCorrect: false }
    ],
    answerFlagCode: 'at',
    explanation: 'レオポルト5世が 戦いの あとに 腰の 太い ベルトを 外すと、そこだけ 真っ白に 残っていて「赤・白・赤」の 旗になったという 有名な 伝説だよ！'
  },
  {
    id: 'k3_tanzania_union',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'tz',
    question: 'タンザニアの ナナメ帯の こっき（みどり・きいろ・くろ・みずいろ）は、1964年に「タンガニーカ」と どの しまぐにが 合体して うまれた？',
    choices: [
      { label: 'ザンジバル', isCorrect: true },
      { label: 'マダガスカル', isCorrect: false },
      { label: 'モーリシャス', isCorrect: false },
      { label: 'コモロ', isCorrect: false }
    ],
    answerFlagCode: 'tz',
    explanation: '2つの 国の 名前と こっきの 色を ドッキングさせて「タン＋ザニア」に なったよ！ 国名の ひみつと 一緒に 覚えると 楽しいね！'
  },
  {
    id: 'k3_guatemala_quetzal_scroll',
    grade: '3',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'gt',
    question: 'グアテマラの こっきの まんなかに いる 美しい 緑の とり「ケツァール」は、つかまえて カゴに いれると 死んでしまうという 伝説から 何のシンボル？',
    choices: [
      { label: 'じゆう（自由）の シンボル', isCorrect: true },
      { label: 'おおかねもちの シンボル', isCorrect: false },
      { label: 'ながいきの シンボル', isCorrect: false },
      { label: 'あめの シンボル', isCorrect: false }
    ],
    answerFlagCode: 'gt',
    explanation: '自由を なによりも 愛する 鳥「ケツァール」は グアテマラの 国鳥で、お金の 単位（通貨）の 名前にも なっているよ！'
  },
  {
    id: 'k3_eswatini_name_change',
    grade: '3',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'sz',
    question: '白と黒の 牛皮の 盾と 槍が えがかれた アフリカ南部の 王国「エスワティニ」は、2018年まで なんという 国名で よばれていた？',
    choices: [
      { label: 'スワジランド', isCorrect: true },
      { label: 'ローデシア', isCorrect: false },
      { label: 'ザイール', isCorrect: false },
      { label: 'セイロン', isCorrect: false }
    ],
    answerFlagCode: 'sz',
    explanation: '英語で スイス（Switzerland）と スワジランド（Swaziland）が 似すぎていたこともあり、独立50周年の 2018年に 現地語の「エスワティニ」に 変更したよ！'
  },
  {
    id: 'k3_rwanda_sun_change',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'rw',
    question: 'アフリカの ルワンダは 2001年に こっきを 一新し、暗い 過去を のりこえて 平和と 希望を めざす「みずいろ・きいろ・みどり」と 右上の 何を えがいた？',
    choices: [
      { label: '24本の ひかりを だす きんいろの たいよう', isCorrect: true },
      { label: 'しろい ハト', isCorrect: false },
      { label: 'おおきな 虹（にじ）', isCorrect: false },
      { label: 'ゴリラの シルエット', isCorrect: false }
    ],
    answerFlagCode: 'rw',
    explanation: '以前は 大きな 黒文字の「R」が 書かれた パン・アフリカ色の 旗だったけれど、2001年に 明るい 空色と 太陽の こっきへ 生まれ変わったよ！'
  },
  {
    id: 'k3_equatorial_guinea_tree',
    grade: '3',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'gq',
    question: 'せきどうギニアの こっきの まんなかの 白い 盾には、むかし スペイン王室と 条約を むすんだ 歴史を 記念して どんな 木が えがかれている？',
    choices: [
      { label: 'パンヤの木', isCorrect: true },
      { label: 'バオバブの木', isCorrect: false },
      { label: 'サクラの木', isCorrect: false },
      { label: 'リンゴの木', isCorrect: false }
    ],
    answerFlagCode: 'gq',
    explanation: 'ふわふわの 綿（パンヤ綿）が とれる 大きな「パンヤの木（ゴッドツリー）」と、国の 本土と 島々を あらわす 6つの 六角星が えがかれているよ！'
  },
  {
    id: 'k3_zimbabwe_bird_stone',
    grade: '3',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'zw',
    question: 'ジンバブエの こっきの 左の 白い三角の なかで 赤い 星の うえに のっている 黄色い とりは、なにを モデルに している？',
    choices: [
      { label: '世界遺産グレート・ジンバブエ遺跡から みつかった 石の 鳥の彫刻', isCorrect: true },
      { label: '金の たまごを うむ ニワトリの 昔話', isCorrect: false },
      { label: 'ビクトリアの 滝に すむ カワセミ', isCorrect: false },
      { label: '王さまが 飼っていた オウム', isCorrect: false }
    ],
    answerFlagCode: 'zw',
    explanation: '「石の大きな家」という 意味の 古代都市 グレート・ジンバブエ遺跡で 発掘された 石像「ジンバブエ・バード」だよ！'
  },
  {
    id: 'k3_marshall_diagonal_stripes',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'mh',
    question: 'マーシャルしょとうの こっきは、左下から 右上へ「オレンジと しろ」の 2本の 帯が だんだん 太く のびているよ。この 2本の 帯は なにを あらわす？',
    choices: [
      { label: '赤道と 2列に ならぶ サンゴの 島々', isCorrect: true },
      { label: '太平洋を わたる 大きな 船の 航路', isCorrect: false },
      { label: '海から とびだす トビウオの 軌跡', isCorrect: false },
      { label: '海底火山から ふきだす マグマの 光', isCorrect: false }
    ],
    answerFlagCode: 'mh',
    explanation: '夕焼け（オレンジ）と 日の出（白）の 2列に ならぶ 島々の 列が、赤道から 右上へ どんどん 発展していく 姿を あらわしているよ！'
  },
  {
    id: 'k3_micronesia_4stars',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'fm',
    question: 'ミクロネシアれんぽうの 水色の こっきには、ひし形（ダイヤ型）に 4つの しろい ほしが ならんでいるよ。なぜ 4つ なのかな？',
    choices: [
      { label: '島々が 4つの 州に わかれているから', isCorrect: true },
      { label: '1年が 4つの 季節に わかれているから', isCorrect: false },
      { label: '4人の 探検家が みつけた 島だから', isCorrect: false },
      { label: '東西南北の 4方向を あらわすから', isCorrect: false }
    ],
    answerFlagCode: 'fm',
    explanation: '連邦（れんぽう）を つくる 4つの 島の グループ（4州）が 太平洋の 海（水色）で 仲良く まとまっている 印だよ！'
  },
  {
    id: 'k3_vatican_keys',
    grade: '3',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'va',
    question: 'せかいで いちばん ちいさな くに バチカンの 正方形の こっき（きいろと しろ）の 右側には、教皇の 冠の したに なにが 2本 クロスしている？',
    choices: [
      { label: '2ほんの カギ', isCorrect: true },
      { label: '2ほんの ラッパ', isCorrect: false },
      { label: '2ほんの オリーブの 枝', isCorrect: false },
      { label: '2ほんの ろうそく', isCorrect: false }
    ],
    answerFlagCode: 'va',
    explanation: 'キリストの 弟子 ペテロが 授かったとされる「天国の カギ（金の鍵と銀の鍵）」が クロスして 描かれているよ！'
  },
  {
    id: 'k3_barbados_trident',
    grade: '3',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'bb',
    question: 'カリブ海の バルバドスの こっき（あお・きいろ・あお）の まんなかには、海の神 ポセイドンが もつ ある道具の「先っぽだけ」が 黒く 描かれています。なにかな？',
    choices: [
      { label: '三又の やりの 先端', isCorrect: true },
      { label: '大きな 船の イカリ', isCorrect: false },
      { label: '金の つりざおの ハリ', isCorrect: false },
      { label: '王さまの フォーク', isCorrect: false }
    ],
    answerFlagCode: 'bb',
    explanation: '柄（もちて）が 折れた 三又の 槍「ブロークン・トライデント」は、イギリスの 植民地支配から きっぱり 独立したことを 力強く あらわしているよ！'
  },
  // --- 3級 記述追加 11問 ---
  {
    id: 'k3_w_lebanon',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'lb',
    question: '【きじゅつ】あか・しろ・あかの おびの まんなかに、おおきな みどりいろの「スギの木」が えがかれている 西アジアの くには？',
    writtenAnswer: 'レバノン',
    writtenDisplayAnswer: 'レバノン',
    distractorChars: 'ヨルダンシリアイラン',
    answerFlagCode: 'lb',
    explanation: '国旗の まんなかに「レバノン杉」が 堂々と そびえる「レバノン」だよ！'
  },
  {
    id: 'k3_w_palau',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'pw',
    question: '【きじゅつ】あおい 海を あらわす 地に、たいようではなく きいろい「まんげつ（満月）」が すこし 左寄りに うかぶ 太平洋の しまぐには？',
    writtenAnswer: 'パラオ',
    writtenDisplayAnswer: 'パラオ',
    distractorChars: 'ナウルサモアフィジー',
    answerFlagCode: 'pw',
    explanation: '日本とも つながりが ふかい 親日国「パラオ」！ 黄色い 丸が 太陽ではなく「満月」なのは 検定の 超定番だよ！'
  },
  {
    id: 'k3_w_bhutan',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'bt',
    question: '【きじゅつ】きいろと オレンジに ナナメに わかれた こっきに、宝玉（ほうぎょく）を つかむ「しろい りゅう」が えがかれている ヒマラヤの くには？',
    writtenAnswer: 'ブータン',
    writtenDisplayAnswer: 'ブータン',
    distractorChars: 'ネパールミャンマーラ',
    answerFlagCode: 'bt',
    explanation: '現地の 言葉で「ドゥル・ユル（雷龍の国）」と よばれる「ブータン」だよ！'
  },
  {
    id: 'k3_w_swiss',
    grade: '3',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'ch',
    question: '【きじゅつ】バチカンと ならんで 世界で 2つだけの「正方形」のこっきで、あか地に ふとい しろの じゅうじが ある ヨーロッパの くには？',
    writtenAnswer: 'スイス',
    writtenDisplayAnswer: 'スイス',
    distractorChars: 'デンマークオーストリ',
    answerFlagCode: 'ch',
    explanation: '赤十字マークの もとに なった 正方形（1:1）の こっき「スイス」だよ！'
  },
  {
    id: 'k3_w_cambodia',
    grade: '3',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'kh',
    question: '【きじゅつ】あお・あか・あおの こっきの まんなかに、世界遺産の おおきな 石の 寺院「アンコール・ワット」が しろく えがかれている くには？',
    writtenAnswer: 'カンボジア',
    writtenDisplayAnswer: 'カンボジア',
    distractorChars: 'タイラオスミャンマー',
    answerFlagCode: 'kh',
    explanation: '3つの 塔が そびえる アンコール・ワットが シンボルの「カンボジア」だよ！'
  },
  {
    id: 'k3_w_argentina',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'ar',
    question: '【きじゅつ】みずいろ・しろ・みずいろの 3段の まんなかに、かおの ある「ごがつの たいよう」が えがかれている 南米の くには？',
    writtenAnswer: 'アルゼンチン',
    writtenDisplayAnswer: 'アルゼンチン',
    distractorChars: 'ウルグアイブラジルチ',
    answerFlagCode: 'ar',
    explanation: '32本の 光を だす「五月の太陽」が かがやく「アルゼンチン」だよ！'
  },
  {
    id: 'k3_w_srilanka',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'lk',
    question: '【きじゅつ】みぎの 前足に「けん（剣）」を もった 金色の ライオンと、4枚の ボダイジュの 葉が えがかれている インド洋の しまぐには？',
    writtenAnswer: 'スリランカ',
    writtenDisplayAnswer: 'スリランカ',
    distractorChars: 'インドモルディブシン',
    answerFlagCode: 'lk',
    explanation: 'セイロンティーでも 有名な「光り輝く島」という 意味の「スリランカ」だよ！'
  },
  {
    id: 'k3_w_ethiopia',
    grade: '3',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'et',
    question: '【きじゅつ】アフリカの こっきに 多い「みどり・きいろ・あか（パン・アフリカ色）」の 元祖（お手本）に なった、コーヒー発祥でも 有名な くには？',
    writtenAnswer: 'エチオピア',
    writtenDisplayAnswer: 'エチオピア',
    distractorChars: 'ガーナケニアナイジェ',
    answerFlagCode: 'et',
    explanation: 'アフリカ諸国の あこがれとなり「パン・アフリカ色」の ルーツになった 古い 歴史の 国「エチオピア」だよ！'
  },
  {
    id: 'k3_w_papua',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'pg',
    question: '【きじゅつ】ななめに わかれた あかと くろに、きいろい「ゴクラクチョウ」と しろい「みなみじゅうじせい」が えがかれている くには？',
    writtenAnswer: 'パプアニューギニア',
    writtenDisplayAnswer: 'パプアニューギニア',
    distractorChars: 'オーストラリアサモア',
    answerFlagCode: 'pg',
    explanation: '当時 15歳の 少女 スーザンさんが デザイン・コンクールで 描いた 案が 採用された「パプアニューギニア」の こっきだよ！'
  },
  {
    id: 'k3_w_poland',
    grade: '3',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'pl',
    question: '【きじゅつ】インドネシアや モナコとは 上下が ぎゃくで、うえが「しろ」・したが「あか」の 2色で できている ヨーロッパの くには？',
    writtenAnswer: 'ポーランド',
    writtenDisplayAnswer: 'ポーランド',
    distractorChars: 'チェコオーストリアモ',
    answerFlagCode: 'pl',
    explanation: '音楽家 ショパンの ふるさとでもある、上白・下赤の「ポーランド」だよ！'
  },
  {
    id: 'k3_w_nisshoki',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'jp',
    question: '【きじゅつ】にほんの こっき「日の丸」の 法律での 正式な なまえは「〇〇〇〇〇き（日章旗）」？（ひらがな6もじ）',
    writtenAnswer: 'にっしょうき',
    writtenDisplayAnswer: 'にっしょうき（日章旗）',
    distractorChars: 'たいきょくせいじょう',
    answerFlagCode: 'jp',
    explanation: '1999年の 国旗及び国歌に関する法律で あらためて 定められた 正式名称「にっしょうき（日章旗）」だよ！'
  },
  // --- 3級 用語・モチーフ名称記述 追加6問 ---
  {
    id: 'k3_wt_seijoki',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'us',
    question: '【きじゅつ】アメリカの こっきの、50個の ほしと 13本の しましまから ついた 日本語の よびなは「〇〇〇〇〇き（星条旗）」？（ひらがな6もじ）',
    writtenAnswer: 'せいじょうき',
    writtenDisplayAnswer: 'せいじょうき（星条旗）',
    distractorChars: 'にっしょうたいきょく',
    answerFlagCode: 'us',
    explanation: 'ほし（星）と しましま（条）で「せいじょうき（星条旗）」！ 英語では スターズ・アンド・ストライプスと よばれるよ。'
  },
  {
    id: 'k3_wt_unionjack',
    grade: '3',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'gb',
    question: '【きじゅつ】イングランド・スコットランド・アイルランドの 3つの じゅうじを かさねた イギリスの こっきの よびなは？',
    writtenAnswer: 'ユニオン・ジャック',
    writtenDisplayAnswer: 'ユニオン・ジャック',
    distractorChars: 'トリコロールクロスサ',
    answerFlagCode: 'gb',
    explanation: 'イングランド・スコットランド・アイルランドの 3つの じゅうじを 合体（がったい）させた「ユニオン・ジャック」だよ！'
  },
  {
    id: 'k3_wt_tricolore',
    grade: '3',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'fr',
    question: '【きじゅつ】フランスの こっきのように、3つの いろで できた 三色旗の ことを フランスごで なんと よぶ？（カタカナ6もじ）',
    writtenAnswer: 'トリコロール',
    writtenDisplayAnswer: 'トリコロール（三色旗）',
    distractorChars: 'ユニオンモノクローム',
    answerFlagCode: 'fr',
    explanation: 'フランスごで 3つの いろを「トリコロール」と よぶよ！ ひだりから あお・しろ・あかの じゅんばんだよ。'
  },
  {
    id: 'k3_wt_minamijujisei',
    grade: '3',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'au',
    question: '【きじゅつ】オーストラリアや サモアの こっきに えがかれている、南半球の よぞらに じゅうじに かがやく 星座の なまえは？（ひらがな9もじ）',
    writtenAnswer: 'みなみじゅうじせい',
    writtenDisplayAnswer: 'みなみじゅうじせい（南十字星）',
    distractorChars: 'ほくとしちおりおんざ',
    answerFlagCode: 'au',
    explanation: 'みなみの そらで じゅうじに かがやく「みなみじゅうじせい（サザンクロス）」は、南半球の くにの シンボルとして 大人気だよ！'
  },
  {
    id: 'k3_wt_angkorwat',
    grade: '3',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'kh',
    question: '【きじゅつ】カンボジアの こっきの まんなかに しろく えがかれている、世界遺産の おおきな 石の 寺院遺跡の なまえは？',
    writtenAnswer: 'アンコール・ワット',
    writtenDisplayAnswer: 'アンコール・ワット',
    distractorChars: 'タージマハルペトラピ',
    answerFlagCode: 'kh',
    explanation: 'こっきに 実在する おおきな 建物が そのまま 大きく えがかれている 代表が カンボジアの「アンコール・ワット」だよ！'
  },
  {
    id: 'k3_wt_gokurakucho',
    grade: '3',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'pg',
    question: '【きじゅつ】パプアニューギニアの こっきの あかい 部分に きいろい シルエットで えがかれている、美しい かざり羽の 国鳥は？',
    writtenAnswer: 'ゴクラクチョウ',
    writtenDisplayAnswer: 'ゴクラクチョウ（極楽鳥）',
    distractorChars: 'キーウィケツァールツ',
    answerFlagCode: 'pg',
    explanation: 'パプアニューギニアの 森に すむ 美しい 国鳥「ゴクラクチョウ」が 羽を ひろげて 飛んでいるよ！'
  },
  // ==================== 外務省『世界の国旗』発掘・良問追加（5級〜3級） ====================
  {
    id: 'k5_most_popular_color_red',
    grade: '5',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'jp',
    question: 'せかいの 約200の こっきの なかで、4分の3ちかく（約150か国）もの こっきに つかわれている「人気ナンバーワンの 色」は なにいろ かな？',
    choices: [
      { label: 'あか', isCorrect: true },
      { label: 'あお', isCorrect: false },
      { label: 'みどり', isCorrect: false },
      { label: 'きいろ', isCorrect: false }
    ],
    answerFlagCode: 'jp',
    explanation: 'せかいの こっきで いちばん おおく つかわれている 色は 太陽や 情熱を あらわす「あか」！ 2位が「しろ」、3位が「あお」の じゅんばんだよ！'
  },
  {
    id: 'k4_protocol_rainy_day',
    grade: '4',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'jp',
    question: 'おそとの ポールに こっきを かかげている とちゅうで、雨が ふってきました。こっきを 大切にする 国際マナーとして 正しいのは どれかな？',
    choices: [
      { label: 'こっきが ぬれないように おろす（雨の日は おそとに かかげない）', isCorrect: true },
      { label: '雨で あらうと きれいに なるので そのままに する', isCorrect: false },
      { label: 'ビニールぶくろを かぶせて ポールに しばりつける', isCorrect: false },
      { label: 'こっきを さかさまに して かかげなおす', isCorrect: false }
    ],
    answerFlagCode: 'jp',
    explanation: 'たいせつな シンボルである こっきを 雨で ぬらしたり 傷めたりしないよう、雨が ふってきたら おろす（または 屋根のある 屋内に かかげる）のが 世界の マナーだよ！'
  },
  {
    id: 'k3_protocol_guest_left',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'jp',
    question: 'にほんで 外国からの お客さまを むかえるとき、にほんの こっきと 外国の こっきを 2本 ならべて かかげます。敬意を あらわすため、正面から 見て どちら側に 外国の こっきを かかげる？',
    choices: [
      { label: '正面から 見て「向かって ひだりがわ」に 外国の こっきを かかげる', isCorrect: true },
      { label: '正面から 見て「向かって みぎがわ」に 外国の こっきを かかげる', isCorrect: false },
      { label: 'かならず 外国の こっきを 1メートル たかく かかげる', isCorrect: false },
      { label: 'その日の 風向きに よって 毎日 いれかえる', isCorrect: false }
    ],
    answerFlagCode: 'jp',
    explanation: '国旗検定でも 大切な 国際マナー！ 旗の 立場から 見た 右側、つまり 正面から 見て「向かって 左側」が 最上位に なるため、お客さまの 国の 旗を 向かって 左に かかげるよ！'
  },
  {
    id: 'k3_protocol_alphabet_order',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    promptFlagCode: 'jp',
    question: '国際会議や スポーツ大会で 3か国以上の たくさんの こっきを 横一列に ならべるとき、すべての 国に 平等であるよう どんな 順番で ならべる ルールに なっている？',
    choices: [
      { label: '国の 大きさや 人口に 関係なく、英語（アルファベット）の 順番に ならべる', isCorrect: true },
      { label: '面積（めんせき）が ひろい 大きな 国の 順番に ならべる', isCorrect: false },
      { label: '人口が おおい 国の 順番に ならべる', isCorrect: false },
      { label: 'こっきが つくられた 年代が 古い 順番に ならべる', isCorrect: false }
    ],
    answerFlagCode: 'jp',
    explanation: '世界では 大きな 国も 小さな 国も すべて 対等（たいとう）で 平等！ そのため 国連などが 定める 英語の 国名アルファベット順に ならべるのが 国際ルールだよ！'
  },
  {
    id: 'k3_usa_15stripes_history',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'us',
    question: 'アメリカの 星条旗の しましまは いま 13本ですが、むかし 州が 15個に ふえたとき 一度だけ しましまも「15本」に 増やしたことが あります。そのあと 20州に なったとき、どうした？',
    choices: [
      { label: 'しままで 増やしつづけると 細かくなりすぎるため、しまは 13本に 戻して「星だけ」増やす ルールにした', isCorrect: true },
      { label: 'しまを たて向きに 変えて 20本に した', isCorrect: false },
      { label: 'しまの 色を 虹の 7色に 変えた', isCorrect: false },
      { label: 'しまを ぜんぶ なくして 星だけの こっきに した', isCorrect: false }
    ],
    answerFlagCode: 'us',
    explanation: '1795年から 23年間だけ「星15個・しま15本」の 星条旗が 実在したんだよ！ 州が どんどん 増えたため、1818年に しまは 独立当初の 13本に 戻し、星だけ 増やす ルールに 決まったんだ！'
  },
  {
    id: 'k3_antigua_contest_teacher',
    grade: '3',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ag',
    question: '黒い 空から のぼる 太陽と V字が かっこいい「アンティグア・バーブーダ」の こっきは、独立前に どうやって デザインが 決められたかな？',
    choices: [
      { label: '国民からの デザイン・コンテスト（公募）で、600点以上の なかから 学校の 美術の 先生の 作品が 選ばれた', isCorrect: true },
      { label: 'イギリスの 国王が 自分で 絵の具で かいて プレゼントした', isCorrect: false },
      { label: '500年前の 海賊（かいぞく）の 船の 旗を そのまま 使った', isCorrect: false },
      { label: 'コンピュータの くじ引きで ランダムに 色が 決まった', isCorrect: false }
    ],
    answerFlagCode: 'ag',
    explanation: '600点以上の 応募の なかから、学校の 美術の 先生で 彫刻家でもあった レジナルド・サミュエルさんが 描きあげた 情熱の デザインが 1等に 選ばれたんだよ！'
  }
];
