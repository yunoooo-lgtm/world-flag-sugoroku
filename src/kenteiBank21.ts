import { StaticKenteiQuestion } from './kenteiQuestions';

export const EXTRA_KENTEI_21: StaticKenteiQuestion[] = [
  // ==================== 2級 追加32問（4択16＋記述16 → 合計44問） ====================
  {
    id: 'k2_turkmenistan_5carpets',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'tm',
    question: '世界一 模様が こまかい トルクメニスタンの みどりの こっきには、たてに 5つの「ギュル」という 伝統模様が ならんでいます。これは なにの 模様？',
    choices: [
      { label: '5つの 代表的な 部族が おる「じゅうたん（絨毯）」の 模様', isCorrect: true },
      { label: 'さばくに 咲く 5種類の サボテンの 花', isCorrect: false },
      { label: '王さまの 5つの 指輪（ゆびわ）の 宝石', isCorrect: false },
      { label: 'シルクロードの 5つの お城の 窓', isCorrect: false }
    ],
    answerFlagCode: 'tm',
    explanation: 'トルクメニスタン自慢の「じゅうたん模様（ギュル）」が 5つ ならび、その下には 永世中立国を あらわす 国連ゆかりの オリーブの 枝も えがかれているよ！'
  },
  {
    id: 'k2_iran_22_takbir',
    grade: '2',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ir',
    question: 'イランの こっき（みどり・しろ・あか）では、白い 帯の 上下の フチに 白い デザイン文字で「神は偉大なり」と 何回 くり返し 書かれている？',
    choices: [
      { label: '合計 22回', isCorrect: true },
      { label: '合計 7回', isCorrect: false },
      { label: '合計 12回', isCorrect: false },
      { label: '合計 100回', isCorrect: false }
    ],
    answerFlagCode: 'ir',
    explanation: 'イラン暦の バフマン月（11月）22日に イスラム革命が 成功したことを 記念して、11×2＝「22回」書かれているよ！'
  },
  {
    id: 'k2_mongolia_soyombo',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'mn',
    question: 'モンゴルの こっきの 左側（赤い帯）に きいろで えがかれている、火・太陽・月・陰陽などを 組み合わせた 伝統の 自由シンボルを なんと よぶ？',
    choices: [
      { label: 'ソヨンボ', isCorrect: true },
      { label: 'チャクラ', isCorrect: false },
      { label: 'ユルト', isCorrect: false },
      { label: 'マニぐるま', isCorrect: false }
    ],
    answerFlagCode: 'mn',
    explanation: '17世紀に つくられた モンゴル民族の 自由と 独立の シンボル文字「ソヨンボ」！ てっぺんの 3つの 炎は 過去・現在・未来の 繁栄を あらわすよ。'
  },
  {
    id: 'k2_comoros_4islands',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'km',
    question: 'インド洋の しまぐに コモロの こっきには、みどりの 三角に 4つの 星が ならび、横じまも「黄・白・赤・青」の 4本です。この「4」は なにを あらわす？',
    choices: [
      { label: 'コモロ諸島を つくる「4つの 大きな しま」', isCorrect: true },
      { label: '1年の 4つの 季節', isCorrect: false },
      { label: '4つの おおきな 火山', isCorrect: false },
      { label: '4種類の スパイス', isCorrect: false }
    ],
    answerFlagCode: 'km',
    explanation: 'グランドコモロ島・アンジュアン島・モヘリ島・マヨット島の「4つの島」を 4本の 色帯と 4つの 白い星で あらわしているよ！'
  },
  {
    id: 'k2_caboverde_10stars',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'cv',
    question: '大西洋の しまぐに カーボベルデの あおい こっきには、きいろい ほしが まるく わっかに ならんでいます。主な 島の 数と おなじ いくつの 星？',
    choices: [
      { label: '10こ', isCorrect: true },
      { label: '5こ', isCorrect: false },
      { label: '15こ', isCorrect: false },
      { label: '20こ', isCorrect: false }
    ],
    answerFlagCode: 'cv',
    explanation: 'アフリカ西方の 大西洋（青）に うかぶ カーボベルデの 主な「10の 島々」が まるく 10個の 黄色い 星で えがかれているよ！'
  },
  {
    id: 'k2_andorra_france_spain',
    grade: '2',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ad',
    question: 'ピレネー山脈の 小さな国 アンドラの こっき（あお・きいろ・あか＋紋章）は、昔から アンドラを 共同で 守ってきた「どの 2つの おとなりの国」の色を 合わせた？',
    choices: [
      { label: 'フランス と スペイン', isCorrect: true },
      { label: 'イタリア と ドイツ', isCorrect: false },
      { label: 'イギリス と ポルトガル', isCorrect: false },
      { label: 'スイス と オーストリア', isCorrect: false }
    ],
    answerFlagCode: 'ad',
    explanation: 'いまも フランス大統領と スペインの ウルヘル司教の 2人が 共同元首を つとめる めずらしい 国で、両国の 色と 紋章が 合体しているよ！'
  },
  {
    id: 'k2_lesotho_hat',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'ls',
    question: '南アフリカに ぐるりと 囲まれた 山の王国 レソトの こっき（あお・しろ・みどり）の まんなかに、くろく えがかれている 伝統の 品は なに？',
    choices: [
      { label: 'とんがり屋根のような 伝統の わら帽子「モコロトロ」', isCorrect: true },
      { label: 'おおきな つりがね（鐘）', isCorrect: false },
      { label: '王さまの ティーポット', isCorrect: false },
      { label: '山の テント', isCorrect: false }
    ],
    answerFlagCode: 'ls',
    explanation: '以前は 盾と 槍の こっきだったけれど、独立40周年の 2006年に 平和を あらわす 伝統の とんがり帽子「モコロトロ」に 変わったよ！'
  },
  {
    id: 'k2_sanmarino_3towers',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'sm',
    question: '世界最古の 共和国と いわれる サンマリノの こっき（上白・下水色）の 紋章には、ティターノ山の うえに たつ「いくつの 塔（お城の砦）」が えがかれている？',
    choices: [
      { label: '3つの 塔', isCorrect: true },
      { label: '1つの 塔', isCorrect: false },
      { label: '5つの 塔', isCorrect: false },
      { label: '7つの 塔', isCorrect: false }
    ],
    answerFlagCode: 'sm',
    explanation: 'ティターノ山の 3つの 峰に たつ 3つの 砦（グアイタ・チェスタ・モンターレ）と ダチョウの 羽根、そして「LIBERTAS（自由）」の リボンが 描かれているよ！'
  },
  {
    id: 'k2_stlucia_pitons',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'lc',
    question: 'カリブ海の セントルシアの 美しい 水色の こっきの まんなかにある、黒と金の 重なった とんがり三角形は なにを あらわしている？',
    choices: [
      { label: '海から そびえ立つ 世界遺産の ふたごの 火山「ピトン山」', isCorrect: true },
      { label: 'ヨットの おおきな 帆（セイル）', isCorrect: false },
      { label: '古代の ピラミッド', isCorrect: false },
      { label: 'サメの 背びれ', isCorrect: false }
    ],
    answerFlagCode: 'lc',
    explanation: 'カリブ海から ニョキッと 2つ ならんで そびえる 名峰「グロ・ピトン」と「プチ・ピトン」を スタイリッシュな 三角形で デザインした 名作国旗だよ！'
  },
  {
    id: 'k2_stvincent_gems',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'vc',
    question: 'セントビンセント・グレナディーンの こっき（青・黄・緑）の まんなかには、Vの 形に 3つの 緑の ひし形が ならんでいます。これは なにを あらわす？',
    choices: [
      { label: '「アンティル諸島の 宝石（ジェム）」と よばれる 美しい 島々', isCorrect: true },
      { label: '3枚の バナナの 葉っぱ', isCorrect: false },
      { label: '3匹の エメラルド色の ウミガメ', isCorrect: false },
      { label: '3つの 大きな 湖', isCorrect: false }
    ],
    answerFlagCode: 'vc',
    explanation: 'Saint Vincent の 頭文字「V」の 形に 3つの 緑の 宝石（ダイヤモンド型）を ならべた とっても おしゃれな こっきだよ！'
  },
  {
    id: 'k2_myanmar_2010_change',
    grade: '2',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'mm',
    question: '東南アジアの ミャンマーが 2010年に あたらしく 採用した こっきは、大きな 白い 星 1つの うしろが 上から 何色の 3段に なっている？',
    choices: [
      { label: 'きいろ・みどり・あか', isCorrect: true },
      { label: 'あお・しろ・あか', isCorrect: false },
      { label: 'くろ・しろ・みどり', isCorrect: false },
      { label: 'オレンジ・しろ・みどり', isCorrect: false }
    ],
    answerFlagCode: 'mm',
    explanation: '団結の「きいろ」、平和と豊かな自然の「みどり」、勇気の「あか」に 連邦の 統合を あらわす 大きな 白い星！ アフリカの くにぐにや ヨーロッパの リトアニアと 似た 3色なので 大きな 白い星で 見分けよう！'
  },
  {
    id: 'k2_brunei_parasol',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'bn',
    question: 'ブルネイの きいろい こっきの まんなかにある 赤い 国章には、三日月と 両側の「上向きの 手」の うえに、王さまを あらわす 何が えがかれている？',
    choices: [
      { label: '王室の 日傘（パラソル）と 4枚の 翼（つばさ）', isCorrect: true },
      { label: '黄金の 船の イカリ', isCorrect: false },
      { label: '石油が ふきだす タワー', isCorrect: false },
      { label: '大きな 孔雀（クジャク）の 羽', isCorrect: false }
    ],
    answerFlagCode: 'bn',
    explanation: '東南アジアで 高貴な 王さまの 色である「きいろ」に、王室の 傘（日傘）、正義の 4枚の 翼、国民を 守る 両手が えがかれているよ！'
  },
  {
    id: 'k2_uzbekistan_12stars',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'uz',
    question: 'ウズベキスタンの こっき（水色・白・緑と赤い細線）の 左上には、新月（三日月）の となりに 白い ほしが いくつ ならんでいる？',
    choices: [
      { label: '12こ', isCorrect: true },
      { label: '5こ', isCorrect: false },
      { label: '7こ', isCorrect: false },
      { label: '24こ', isCorrect: false }
    ],
    answerFlagCode: 'uz',
    explanation: 'うえから 3個・4個・5個と きれいに ならんだ 合計「12個の 星」！ タジキスタンの「7つの星」と 区別して おぼえると 2級バッチリ！'
  },
  {
    id: 'k2_haiti_cannon_palm',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'ht',
    question: 'カリブ海で 最初に 独立した ハイチの こっき（上青・下赤）の まんなかの 白い 四角には、ヤシの木の まわりに 独立を 勝ちとった 何が えがかれている？',
    choices: [
      { label: '大砲（たいほう）と たいこ・ラッパ・旗', isCorrect: true },
      { label: 'コーヒーカップと バナナ', isCorrect: false },
      { label: '海賊船と 宝箱', isCorrect: false },
      { label: 'ギターと マラカス', isCorrect: false }
    ],
    answerFlagCode: 'ht',
    explanation: 'ヤシの木の てっぺんには「自由の帽子」が のり、根元には 自由を 守るための 大砲や 軍旗が えがかれているよ！（商船や民間では白い四角なしの旗も使われるよ）'
  },
  {
    id: 'k2_tajikistan_7stars',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'tj',
    question: '中央アジアの タジキスタンの こっき（あか・しろ・みどり）の まんなかには、金色の 王冠の うえに 何個の 星が 半円に ならんでいる？',
    choices: [
      { label: '7つ', isCorrect: true },
      { label: '3つ', isCorrect: false },
      { label: '10こ', isCorrect: false },
      { label: '12こ', isCorrect: false }
    ],
    answerFlagCode: 'tj',
    explanation: '「タジク」という 言葉自体に「王冠」という 由来があるとも いわれ、王冠と 幸せの 数字「7つの 星」が 金色で 輝いているよ！'
  },
  {
    id: 'k2_timorleste_2triangles',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'tl',
    question: '2002年に 独立した アジアの 新しい国 ひがしティモールの 赤い こっきには、ポール側に 何色と 何色の 三角形が 重なっている？',
    choices: [
      { label: 'きいろい 三角形の うえに、くろい 三角形', isCorrect: true },
      { label: 'あおい 三角形の うえに、しろい 三角形', isCorrect: false },
      { label: 'みどりの 三角形の うえに、あかい 三角形', isCorrect: false },
      { label: 'むらさきの 三角形の うえに、金の 三角形', isCorrect: false }
    ],
    answerFlagCode: 'tl',
    explanation: '過去の 植民地の 痕跡（黄）と 困難な 歴史（黒）を、希望を みちびく「白い 一つ星」の 光で 乗り越えていく 強い 決意が こめられているよ！'
  },
  // --- 2級 記述追加 16問 ---
  {
    id: 'k2_w_turkmenistan',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'tm',
    question: '【きじゅつ】みどりの こっきの 左側に、5つの こまかい「じゅうたん模様（ギュル）」と オリーブの 枝が ならぶ 中央アジアの 永世中立国は？',
    writtenAnswer: 'トルクメニスタン',
    writtenDisplayAnswer: 'トルクメニスタン',
    distractorChars: 'ウズベキカザフアフ',
    answerFlagCode: 'tm',
    explanation: '世界一 繊細で 美しい 絨毯模様が 入った「トルクメニスタン」だよ！'
  },
  {
    id: 'k2_w_mongolia',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'mn',
    question: '【きじゅつ】あか・あお・あかの こっきの 左側に、火・太陽・月・陰陽の 伝統マーク「ソヨンボ」が 金色で えがかれている 草原の くには？',
    writtenAnswer: 'モンゴル',
    writtenDisplayAnswer: 'モンゴル',
    distractorChars: 'ブータンカザフチベ',
    answerFlagCode: 'mn',
    explanation: '永遠の 蒼き空（まんなかの青）と 伝統の ソヨンボが かがやく「モンゴル」だよ！'
  },
  {
    id: 'k2_w_sanmarino',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'sm',
    question: '【きじゅつ】うえが しろ・したが みずいろで、ティターノ山の「3つの 塔」の 紋章が まんなかに えがかれている 世界最古の 共和国は？',
    writtenAnswer: 'サンマリノ',
    writtenDisplayAnswer: 'サンマリノ',
    distractorChars: 'バチカンモナコマルタ',
    answerFlagCode: 'sm',
    explanation: 'イタリア半島の中に ぽつんと ある 小さな 山の上の 国「サンマリノ」だよ！'
  },
  {
    id: 'k2_w_andorra',
    grade: '2',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'ad',
    question: '【きじゅつ】フランスと スペインの あいだの 山脈に あり、両国の 色を 合わせた「あお・きいろ・あか」に 牛と 司教冠の 紋章がある くには？',
    writtenAnswer: 'アンドラ',
    writtenDisplayAnswer: 'アンドラ',
    distractorChars: 'モナコマルタリヒテ',
    answerFlagCode: 'ad',
    explanation: 'フランスと スペインに はさまれた ピレネー山脈の 小国「アンドラ」だよ！（モルドバやルーマニアとの見分けも大事！）'
  },
  {
    id: 'k2_w_lesotho',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'ls',
    question: '【きじゅつ】あお・しろ・みどりの 横3段の まんなかに、くろい 伝統の とんがり帽子「モコロトロ」が えがかれている アフリカの 王国は？',
    writtenAnswer: 'レソト',
    writtenDisplayAnswer: 'レソト',
    distractorChars: 'エスワティニボツワナ',
    answerFlagCode: 'ls',
    explanation: '国全体が 標高1400m以上の 高地にある「天空の王国」こと「レソト」だよ！'
  },
  {
    id: 'k2_w_comoros',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'km',
    question: '【きじゅつ】みどりの 三角に 白い 三日月と「4つの ほし」が たてに ならび、黄・白・赤・青の 4本の 横帯で 4つの 島を あらわす くには？',
    writtenAnswer: 'コモロ',
    writtenDisplayAnswer: 'コモロ',
    distractorChars: 'モーリシャスセーシェ',
    answerFlagCode: 'km',
    explanation: 'マダガスカルの 北西に うかぶ 香水の 島々「コモロ」だよ！'
  },
  {
    id: 'k2_w_caboverde',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'cv',
    question: '【きじゅつ】あおい 海の こっきに 白・赤・白の 帯が 走り、10の 島々を あらわす「10この きいろい ほし」が まるく ならぶ 大西洋の くには？',
    writtenAnswer: 'カーボベルデ',
    writtenDisplayAnswer: 'カーボベルデ',
    distractorChars: 'サントメカナリアセネ',
    answerFlagCode: 'cv',
    explanation: 'ポルトガル語で「緑の岬」という 意味の 大西洋の 島国「カーボベルデ」だよ！'
  },
  {
    id: 'k2_w_barbados',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'bb',
    question: '【きじゅつ】あお・きいろ・あおの まんなかに、海の神の 三又の 槍（トライデント）の 先端だけが くろく えがかれている カリブ海の くには？',
    writtenAnswer: 'バルバドス',
    writtenDisplayAnswer: 'バルバドス',
    distractorChars: 'バハマジャマイカグレ',
    answerFlagCode: 'bb',
    explanation: '2021年に イギリス王室から 離れて 共和国に なったことでも 話題になった「バルバドス」だよ！'
  },
  {
    id: 'k2_w_guatemala',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'gt',
    question: '【きじゅつ】みずいろ・しろ・みずいろの 縦3段の まんなかに、自由の とり「ケツァール」と 巻物・銃剣が えがかれている 中米の くには？',
    writtenAnswer: 'グアテマラ',
    writtenDisplayAnswer: 'グアテマラ',
    distractorChars: 'ニカラグアホンジュラ',
    answerFlagCode: 'gt',
    explanation: 'マヤ文明の 遺跡と 世界一 美しい 鳥ケツァールで 知られる「グアテマラ」だよ！（中米で唯一、青白青が「縦割り」なのもポイント！）'
  },
  {
    id: 'k2_w_uganda',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'ug',
    question: '【きじゅつ】黒・黄・赤の 6本の しましまの まんなかの 白い丸に、片足を あげた「ホオジロカンムリヅル」が いる アフリカの くには？',
    writtenAnswer: 'ウガンダ',
    writtenDisplayAnswer: 'ウガンダ',
    distractorChars: 'ルワンダケニアタンザ',
    answerFlagCode: 'ug',
    explanation: 'ビクトリア湖の ほとりにある「アフリカの真珠」こと「ウガンダ」だよ！'
  },
  {
    id: 'k2_w_seychelles',
    grade: '2',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'sc',
    question: '【きじゅつ】左下の 1か所から「あお・きいろ・あか・しろ・みどり」の 5色が ナナメ扇形に ビームのように ひろがる インド洋の しまぐには？',
    writtenAnswer: 'セーシェル',
    writtenDisplayAnswer: 'セーシェル',
    distractorChars: 'モーリシャスモルディ',
    answerFlagCode: 'sc',
    explanation: '大きな フタゴヤシの 実や ゾウガメでも 有名な 美しい 島国「セーシェル」だよ！'
  },
  {
    id: 'k2_w_slovakia',
    grade: '2',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'sk',
    question: '【きじゅつ】しろ・あお・あかの 横3段の 左寄りに、あかい 盾の なかで 青い 3つの 丘と「しろい 二重の じゅうじ（複十字）」が たつ ヨーロッパの くには？',
    writtenAnswer: 'スロバキア',
    writtenDisplayAnswer: 'スロバキア',
    distractorChars: 'スロベニアセルビアロ',
    answerFlagCode: 'sk',
    explanation: '青い 山（トリグラウ山）なら スロベニア、赤い 盾に 白い 二重十字なら「スロバキア」！ この見分けは 2級〜1級で 必須だよ！'
  },
  {
    id: 'k2_w_algeria',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'dz',
    question: '【きじゅつ】ひだり半分が みどり・みぎ半分が しろで、まんなかに あかい 三日月と ほしが えがかれている アフリカで いちばん 面積が ひろい くには？',
    writtenAnswer: 'アルジェリア',
    writtenDisplayAnswer: 'アルジェリア',
    distractorChars: 'チュニジアモロッコリ',
    answerFlagCode: 'dz',
    explanation: 'サハラ砂漠が ひろがる アフリカ大陸最大の 面積をもつ「アルジェリア」だよ！'
  },
  {
    id: 'k2_w_brunei',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'bn',
    question: '【きじゅつ】きいろい 地に 白と黒の ナナメ帯が 走り、まんなかに 王室の 日傘・翼・両手・三日月の あかい 紋章が えがかれている 東南アジアの くには？',
    writtenAnswer: 'ブルネイ',
    writtenDisplayAnswer: 'ブルネイ',
    distractorChars: 'マレーシアシンガポー',
    answerFlagCode: 'bn',
    explanation: 'ボルネオ島にある 豊かな 王国「ブルネイ（ブルネイ・ダルサラーム）」だよ！'
  },
  {
    id: 'k2_w_panama',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'pa',
    question: '【きじゅつ】4つの 四角に わかれ、白地に「あおい星」と「あかい星」、そして 青い四角と 赤い四角が ならぶ 太平洋と カリブ海を むすぶ 運河の くには？',
    writtenAnswer: 'パナマ',
    writtenDisplayAnswer: 'パナマ',
    distractorChars: 'コスタリカキューバチ',
    answerFlagCode: 'pa',
    explanation: '太平洋と 大西洋を ショートカットする パナマ運河で 有名な「パナマ」だよ！'
  },
  {
    id: 'k2_w_grenada',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'gd',
    question: '【きじゅつ】あかい 外枠に 6つの ほし、まんなかに 1つの ほし、左の みどりの 三角に 特産の スパイス「ナツメグの 実」が えがかれている カリブ海の くには？',
    writtenAnswer: 'グレナダ',
    writtenDisplayAnswer: 'グレナダ',
    distractorChars: 'ドミニカバハマハイチ',
    answerFlagCode: 'gd',
    explanation: 'ナツメグの 実が ちょこんと 描かれた「スパイスの島」こと「グレナダ」だよ！'
  },

  // ==================== 1級 追加36問（4択18＋記述18 → 合計54問） ====================
  {
    id: 'k1_nicaragua_purple_rainbow',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ni',
    question: 'こっきに「むらさきいろ」が 使われている 国は ドミニカ国（紫のオウム）ともう1つ、まんなかの 三角の 紋章の「虹（にじ）」に 紫が 入っている どの国？',
    choices: [
      { label: 'ニカラグア', isCorrect: true },
      { label: 'エルサルバドル', isCorrect: false },
      { label: 'コスタリカ', isCorrect: false },
      { label: 'ボリビア', isCorrect: false }
    ],
    answerFlagCode: 'ni',
    explanation: '1級の 超マニアック頻出知識！ 世界の 国旗で はっきり「紫色」が 入るのは ドミニカ国と、紋章の 虹に 紫の ラインが ある「ニカラグア」の 2か国が 代表だよ！'
  },
  {
    id: 'k1_nepal_constitution_geometry',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'np',
    question: 'ネパールの 国の 憲法（けんぽう）には、こっきに 関して 世界でも おどろくほど くわしい ルールが 書かれています。なにが 書かれている？',
    choices: [
      { label: '定規と コンパスで 正確に 描く 作図手順', isCorrect: true },
      { label: 'エベレスト山頂に 毎年 立てる 決まり', isCorrect: false },
      { label: 'ヤクの 毛だけで 糸を 織る 決まり', isCorrect: false },
      { label: '雨の 日は 三角を 折りたたむ 決まり', isCorrect: false }
    ],
    answerFlagCode: 'np',
    explanation: 'ネパール憲法の 別表第1には「線分ABをとり…」と 定規と コンパスによる 幾何学的な 作図法が びっしり 定められているんだよ！'
  },
  {
    id: 'k1_honduras_2022_turquoise',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'hn',
    question: '中米の ホンジュラス（まんなかに5つの星の国旗）では、2022年と 2026年の 大統領交代に あわせて こっきの「ある部分」が 変更・再変更されました。どこが 変わった？',
    choices: [
      { label: '青色の 濃さ（濃い紺色 → 明るいターコイズブルー → 再び濃い紺色へ）', isCorrect: true },
      { label: 'まんなかの 星の 数を 5つから 7つに 増やした', isCorrect: false },
      { label: '横3段の しまから 縦3段の 向きに 変えた', isCorrect: false },
      { label: 'まんなかに コーヒー豆の 紋章を 追加した', isCorrect: false }
    ],
    answerFlagCode: 'hn',
    explanation: '1級・2級で 狙われる 最新時事トピック！ 2022年に 一度 鮮やかな ターコイズブルー（水色）へ 変わり、2026年1月に 再び 伝統の 濃い紺色へ 戻された 歴史があるよ！'
  },
  {
    id: 'k1_mauritania_2017_red_bands',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'mr',
    question: '西アフリカの モーリタニアは 2017年の 国民投票で こっきを 変更し、みどり地に 金の 月星の 上下に「2本の 赤い帯」を 足しました。この 赤は 何の意味？',
    choices: [
      { label: '祖国（くに）を まもるために 先人たちが 流した 尊い 血と 犠牲', isCorrect: true },
      { label: 'サハラ砂漠に 沈む 赤い 夕日', isCorrect: false },
      { label: '大西洋で とれる 赤い サンゴ', isCorrect: false },
      { label: '特産の ナツメヤシの 実の色', isCorrect: false }
    ],
    answerFlagCode: 'mr',
    explanation: 'この 2017年の 赤帯追加に よって、それまで「赤白青を使っていない2か国」だった モーリタニアが 抜け、ジャマイカが 世界唯一に なったんだよ！'
  },
  {
    id: 'k1_madagascar_indonesia_roots',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'mg',
    question: 'アフリカ東沖の マダガスカルの こっきに、遠く はなれた インドネシアと おなじ「あかと しろ」が 使われている 歴史的な 理由は？',
    choices: [
      { label: 'マダガスカルの 先住民の ルーツが、大昔に 海を 渡ってきた 東南アジア系の人々だから', isCorrect: true },
      { label: 'たまたま 同じ フランスの デザイナーが 作ったから', isCorrect: false },
      { label: 'インドネシアから 独立した 国だから', isCorrect: false },
      { label: '赤い フラミンゴと 白い 砂浜の 色だから', isCorrect: false }
    ],
    answerFlagCode: 'mg',
    explanation: '大昔に カヌーで インド洋を 渡ってきた 東南アジア（ボルネオ島周辺）の 人々が ルーツで、メリナ王国の「赤と白」に 沿岸部の「緑」を 合わせた こっきなんだ！'
  },
  {
    id: 'k1_portugal_armillary_sphere',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'pt',
    question: 'ポルトガルの こっき（左が緑・右が赤）の 境目に ある 赤白の 盾の うしろには、金色の まるい 輪っかの 道具が 描かれています。大航海時代ゆかりの 何の道具？',
    choices: [
      { label: '星の位置を はかって 海を 航海した「渾天儀（こんてんぎ・天球儀）」', isCorrect: true },
      { label: '船を 操縦する 大きな ハンドル（舵輪）', isCorrect: false },
      { label: '世界を 照らす 灯台の レンズ', isCorrect: false },
      { label: 'ワインを つくる オーク樽の 輪', isCorrect: false }
    ],
    answerFlagCode: 'pt',
    explanation: 'ヴァスコ・ダ・ガマなど 大航海時代に 世界中の 海へ 乗り出した ポルトガルの 誇りを あらわす 天体観測器具「アーミラリー・スフィア（渾天儀）」だよ！'
  },
  {
    id: 'k1_croatia_5shields_crown',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'choice4',
    hintFlagCode: 'hr',
    question: 'クロアチアの こっきの まんなかには 赤白25マスの チェック模様（シャホヴニツァ）の 盾があり、その上に 王冠のように 5つの 小さな盾が 並んでいます。何を表す？',
    choices: [
      { label: '歴史的な 5つの 地方の 紋章', isCorrect: true },
      { label: 'アドリア海に うかぶ 5つの 無人島', isCorrect: false },
      { label: '中世に 国を 守った 5人の 騎士の家紋', isCorrect: false },
      { label: 'おとなりの 5つの 国との 友好の印', isCorrect: false }
    ],
    answerFlagCode: 'hr',
    explanation: '赤白の 市松模様の 上に、三日月星や ライオン（ヒョウ）・ヤギ・クロテンなどが 描かれた 歴史ある 5地方の 紋章が 王冠のように 並んでいるよ！'
  },
  {
    id: 'k1_eritrea_30_leaves',
    grade: '1',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'er',
    question: 'アフリカの エリトリアの こっきでは、赤い 三角の なかに 金色の オリーブの リース（輪）が あり、左右あわせて「30枚の 葉」が ついています。30の意味は？',
    choices: [
      { label: '独立を 勝ちとるまでの 30年間の 戦い', isCorrect: true },
      { label: '1か月の 30日間 ずっと 平和である 願い', isCorrect: false },
      { label: '紅海に うかぶ 30の 美しい サンゴ島', isCorrect: false },
      { label: '国内で ともに 暮らす 30の 民族の和', isCorrect: false }
    ],
    answerFlagCode: 'er',
    explanation: '30年間の 長い 戦いを へて 1993年に 独立した 歴史と 平和への 願いを、30枚の オリーブの 葉に こめているよ！'
  },
  {
    id: 'k1_kiribati_17rays_3waves',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'choice4',
    hintFlagCode: 'ki',
    question: 'キリバスの こっきでは、たいようの 光が「17本」、下の 海の 白と青の 波が「3組（白3本・青3本）」あります。3組の 波は なにを あらわす？',
    choices: [
      { label: 'キリバスを つくる 3つの 諸島グループ', isCorrect: true },
      { label: '朝・昼・夜の 3つの 時間帯の 海の姿', isCorrect: false },
      { label: '太平洋・インド洋・大西洋の 3つの 海', isCorrect: false },
      { label: '過去・現在・未来を むすぶ 3つの 時代', isCorrect: false }
    ],
    answerFlagCode: 'ki',
    explanation: '17本の 光は ギルバート諸島16島＋バナバ島、3本の 波は 広大な 海に 広がる 3つの 諸島グループを 正確に あらわしているよ！'
  },
  {
    id: 'k1_libya_former_green',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ly',
    question: '1977年から 2011年まで、世界で ただひとつ「文字も 模様も ない 緑色1色だけ」の こっきを 使っていた（現在は赤・黒・緑に月星）北アフリカの くには？',
    choices: [
      { label: 'リビア', isCorrect: true },
      { label: 'スーダン', isCorrect: false },
      { label: 'エジプト', isCorrect: false },
      { label: 'チャド', isCorrect: false }
    ],
    answerFlagCode: 'ly',
    explanation: 'かつての カダフィ政権時代の リビアは 34年間「緑一色のみ」という 世界一 シンプルな こっきで、2011年に 王国時代の 3色＋月星旗へ 戻ったよ！'
  },
  {
    id: 'k1_south_sudan_newest_un',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'ss',
    question: '2011年7月に 独立し、現在 国連に 加盟している 193か国の なかで「いちばん 新しく 独立・加盟した 国」は どこ？',
    choices: [
      { label: 'みなみスーダン', isCorrect: true },
      { label: 'ひがしティモール', isCorrect: false },
      { label: 'モンテネグロ', isCorrect: false },
      { label: 'エリトリア', isCorrect: false }
    ],
    answerFlagCode: 'ss',
    explanation: '2002年が 東ティモール、2006年が モンテネグロ、そして 2011年7月9日に スーダンから 独立した「みなみスーダン」が 国連で いちばん 新しい 加盟国だよ！'
  },
  {
    id: 'k1_north_macedonia_2019',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'mk',
    question: '赤地に 8方向へ 広がる 黄色い 太陽の こっきを もち、2019年に おとなりの ギリシャとの 長年の 話し合いが まとまって「きた（北）」を つけた 国名になったのは？',
    choices: [
      { label: 'きたマケドニア', isCorrect: true },
      { label: 'モンテネグロ', isCorrect: false },
      { label: 'コソボ', isCorrect: false },
      { label: 'アルバニア', isCorrect: false }
    ],
    answerFlagCode: 'mk',
    explanation: 'ギリシャ北部の マケドニア地方と 名前も 古代太陽の 紋章（ヴェルギナの太陽）も 重なって 議論になり、こっきの 太陽デザインと 国名を 調整して 和解した 歴史があるよ！'
  },
  {
    id: 'k1_bhutan_yellow_orange',
    grade: '1',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'bt',
    question: 'ブータンの こっきは ナナメに 左上の「きいろ」と 右下の「オレンジ」に 分かれ、境界線の 上に 白い龍が います。きいろと オレンジは それぞれ 何を表す？',
    choices: [
      { label: 'きいろは「国王の 権威と 政治」、オレンジは「仏教の 信仰の ちから」', isCorrect: true },
      { label: 'きいろは「ヒマラヤの 朝日」、オレンジは「夕焼け」', isCorrect: false },
      { label: 'きいろは「お米と 麦」、オレンジは「みかんの 実」', isCorrect: false },
      { label: 'きいろは「金鉱」、オレンジは「銅山」', isCorrect: false }
    ],
    answerFlagCode: 'bt',
    explanation: '王さま（黄）と 仏教（オレンジ）の ちょうど 真ん中の ラインに 白い龍（ドゥルク）が 乗ることで、両方と 国民が 同じくらい 大切に 結ばれていることを 表すよ！'
  },
  {
    id: 'k1_bolivia_alpaca_condor',
    grade: '1',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'bo',
    question: '南米の ボリビアの こっき（あか・きいろ・みどり）の 政府旗には 紋章が つきます。銀が とれた ポトシ山と いっしょに 描かれている 動物と 鳥の ペアは？',
    choices: [
      { label: '白い アルパカ と アンデスコンドル', isCorrect: true },
      { label: 'ジャガー と オオハシ', isCorrect: false },
      { label: 'ナマケモノ と ハチドリ', isCorrect: false },
      { label: 'カピバラ と フラミンゴ', isCorrect: false }
    ],
    answerFlagCode: 'bo',
    explanation: 'アンデス高地の 国らしく、盾の中に もふもふの 国獣「アルパカ」と 豊かな 鉱山ポトシ山、盾の 上に「アンデスコンドル」が えがかれているよ！'
  },
  {
    id: 'k1_guyana_golden_arrowhead',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'gy',
    question: '南米大陸の 北部に あり、みどりの 森の 地に 赤と 金色の 二重の とがった 三角形が 右端まで のびる こっきは「黄金の 〇〇」と よばれる？',
    choices: [
      { label: 'おうごんの やじり', isCorrect: true },
      { label: 'おうごんの ロケット', isCorrect: false },
      { label: 'おうごんの くちばし', isCorrect: false },
      { label: 'おうごんの ピラミッド', isCorrect: false }
    ],
    answerFlagCode: 'gy',
    explanation: 'アメリカの 著名な 旗章学者 ホイットニー・スミスが デザインに 関わった ガイアナの 国旗で、未来へ 突き進む「黄金の矢じり」と 呼ばれているよ！'
  },
  {
    id: 'k1_cyprus_copper_name',
    grade: '1',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'cy',
    question: 'キプロスの 白い こっきに 描かれた 島の 地図が「銅色（あかがねいろ・オレンジ）」で 塗られているのは なぜ？',
    choices: [
      { label: '古代から 豊かな 銅（カッパー）の 産地で、キプロスの 国名自体が 銅の 語源だから', isCorrect: true },
      { label: '島じゅうに オレンジ畑が 広がっているから', isCorrect: false },
      { label: '地中海の 美しい 夕焼けの 色だから', isCorrect: false },
      { label: 'ギリシャと トルコの 旗の色を 混ぜると オレンジになるから', isCorrect: false }
    ],
    answerFlagCode: 'cy',
    explanation: '英語の 銅（Copper / ラテン語 Cuprum）の 語源は「キプロスの金属」！ なお、ギリシャ系と トルコ系の 対立を 避けるため、青も 赤も 使わない 平和デザインなんだ！'
  },
  {
    id: 'k1_fiji_shield_dove',
    grade: '1',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'fj',
    question: 'フィジーの 水色の こっきの 右側にある 盾の 紋章には、ライオン・ココヤシ・サトウキビ・バナナと、左下に「オリーブを くわえた 何の鳥」が 描かれている？',
    choices: [
      { label: '平和の しろい ハト', isCorrect: true },
      { label: 'あかい オウム', isCorrect: false },
      { label: 'うみの カモメ', isCorrect: false },
      { label: 'きんいろの ワシ', isCorrect: false }
    ],
    answerFlagCode: 'fj',
    explanation: '4つに 区切られた 盾に フィジーの 特産品（サトウキビ・ココヤシ・バナナ）と、かつての 王国の 旗だった「オリーブの 小枝を くわえた 白いハト」が 入っているよ！'
  },
  {
    id: 'k1_latvia_vs_austria',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'choice4',
    hintFlagCode: 'lv',
    question: 'オーストリアと ラトビアは どちらも「赤・白・赤」の 横3段ですが、バルト三国の ラトビア国旗を 見分ける 2つの 決定的な 違いは？',
    choices: [
      { label: '赤が 暗い えび茶色で、まんなかの 白い帯が 細い', isCorrect: true },
      { label: '赤が 明るい 朱色で、全体の 形が 正方形に 近い', isCorrect: false },
      { label: '左上に 小さな 金の 星があり、横幅が 2倍ある', isCorrect: false },
      { label: 'まんなかの 白い帯が 波線で、裏面に 紋章が ある', isCorrect: false }
    ],
    answerFlagCode: 'lv',
    explanation: '1級の 三色旗見分けの 鉄板！ 明るい赤で 1:1:1 の 等幅なのが オーストリア、渋い 暗赤色（ラトビアン・レッド）で 白帯が 細い（2:1:2）のが ラトビアだよ！'
  },
  // --- 1級 記述追加 18問 ---
  {
    id: 'k1_w_nicaragua',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'ni',
    question: '【1級きじゅつ】あお・しろ・あおの まんなかの 三角紋章に 5つの 火山と「むらさきいろ入りの 虹」が えがかれている 中米の くには？',
    writtenAnswer: 'ニカラグア',
    writtenDisplayAnswer: 'ニカラグア',
    distractorChars: 'ホンジュラスグアテマ',
    answerFlagCode: 'ni',
    explanation: 'ドミニカ国と ならんで 国旗に「紫色」が 入る 超貴重な 1枚「ニカラグア」だよ！'
  },
  {
    id: 'k1_w_honduras',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'hn',
    question: '【1級きじゅつ】中米5か国の 再統一を ねがう 5つの 星が まんなかに ならび、2022年に 水色へ 変わったあと 2026年に 再び 濃い紺色へ 戻った 中米の くには？',
    writtenAnswer: 'ホンジュラス',
    writtenDisplayAnswer: 'ホンジュラス',
    distractorChars: 'ニカラグアコスタリカ',
    answerFlagCode: 'hn',
    explanation: 'X字のように 並ぶ 5つの 星が 目印の「ホンジュラス」！ 政権交代で 青の 色合いが 移り変わった ニュースでも 注目されたよ！'
  },
  {
    id: 'k1_w_mauritania',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'mr',
    question: '【1級きじゅつ】みどり地に 上向きの 金の 三日月と ほしがあり、2017年に 上下に「2本の 赤い帯」を 追加した 西アフリカの くには？',
    writtenAnswer: 'モーリタニア',
    writtenDisplayAnswer: 'モーリタニア',
    distractorChars: 'アルジェリアチュニジ',
    answerFlagCode: 'mr',
    explanation: '2017年の 憲法改正・国民投票で 上下に 赤い帯が 加わった「モーリタニア」だよ！'
  },
  {
    id: 'k1_w_south_sudan',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'ss',
    question: '【1級きじゅつ】2011年に 独立した いちばん 新しい 国連加盟国で、左の 青い三角（ナイル川）に 金の 一つ星が かがやく 6色国旗の くには？',
    writtenAnswer: 'みなみスーダン',
    writtenDisplayAnswer: 'みなみスーダン（南スーダン）',
    distractorChars: 'きたひがしエチオピア',
    answerFlagCode: 'ss',
    explanation: 'ケニアに 似た 黒・赤・緑と 白線に、ナイル川の 水を あらわす 青い三角と 団結の 金星が ついた「みなみスーダン」だよ！'
  },
  {
    id: 'k1_w_north_macedonia',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'mk',
    question: '【1級きじゅつ】あかい こっきの まんなかから 8方向へ きいろい 太陽の 光が のびており、2019年に「きた（北）」を つけて 改称した くには？',
    writtenAnswer: 'きたマケドニア',
    writtenDisplayAnswer: 'きたマケドニア（北マケドニア）',
    distractorChars: 'みなみアルバニアブル',
    answerFlagCode: 'mk',
    explanation: '自由の 新しい 太陽が 8方向に 広がる「きたマケドニア」だよ！'
  },
  {
    id: 'k1_w_libya',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'ly',
    question: '【1級きじゅつ】かつて 34年間「緑一色のみ」の こっきで 有名だったが、2011年に「赤・黒・緑」の まんなかに 白い月星の 旗へ 戻した 北アフリカの くには？',
    writtenAnswer: 'リビア',
    writtenDisplayAnswer: 'リビア',
    distractorChars: 'エジプトシリアチャド',
    answerFlagCode: 'ly',
    explanation: '赤（フェザーン地方）・黒（キレナイカ地方）・緑（トリポリタニア地方）の 3地域統合を あらわす「リビア」だよ！'
  },
  {
    id: 'k1_w_portugal',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'pt',
    question: '【1級きじゅつ】左が みどり・右が あかで、境目に 大航海時代の 航海器具「渾天儀（天球儀）」と 7つの 城の 盾が えがかれている ヨーロッパの くには？',
    writtenAnswer: 'ポルトガル',
    writtenDisplayAnswer: 'ポルトガル',
    distractorChars: 'スペインイタリアブラ',
    answerFlagCode: 'pt',
    explanation: '希望の 緑と 情熱の 赤に 天球儀が かがやく「ポルトガル」だよ！'
  },
  {
    id: 'k1_w_croatia',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'hr',
    question: '【1級きじゅつ】あか・しろ・あおの まんなかに、25マスの 赤白チェック模様（シャホヴニツァ）の 盾と 5地方の 王冠が ついた アドリア海の くには？',
    writtenAnswer: 'クロアチア',
    writtenDisplayAnswer: 'クロアチア',
    distractorChars: 'セルビアスロベニアチェ',
    answerFlagCode: 'hr',
    explanation: 'サッカーの ユニフォームでも おなじみの 赤白チェック紋章が 目印の「クロアチア」だよ！'
  },
  {
    id: 'k1_w_eritrea',
    grade: '1',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'er',
    question: '【1級きじゅつ】みどりと あおの 間を 右端まで のびる 赤い三角の なかに、30年間の 独立闘争を あらわす 30枚の 葉の 金の オリーブ冠がある くには？',
    writtenAnswer: 'エリトリア',
    writtenDisplayAnswer: 'エリトリア',
    distractorChars: 'エチオピアジブチソマ',
    answerFlagCode: 'er',
    explanation: '紅海に 面した アフリカ北東部の「エリトリア」だよ！'
  },
  {
    id: 'k1_w_guyana',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'gy',
    question: '【1級きじゅつ】南米大陸にあり、みどり地に 白ふちの 金と 黒ふちの 赤の 二重三角が のびる「黄金の矢じり」と よばれる こっきの くには？',
    writtenAnswer: 'ガイアナ',
    writtenDisplayAnswer: 'ガイアナ',
    distractorChars: 'スリナムガーナボリビ',
    answerFlagCode: 'gy',
    explanation: '「たくさんの水の国」という 意味を もち、南米で 唯一 英語が 公用語の「ガイアナ」だよ！'
  },
  {
    id: 'k1_w_stlucia',
    grade: '1',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'lc',
    question: '【1級きじゅつ】あざやかな 水色地に、世界遺産の ふたごの 火山「ピトン山」を あらわす 白・黒・金の とんがり三角が 重なる カリブ海の しまぐには？',
    writtenAnswer: 'セントルシア',
    writtenDisplayAnswer: 'セントルシア',
    distractorChars: 'バルバドスバハマドミ',
    answerFlagCode: 'lc',
    explanation: '世界の 国旗デザインの なかでも 屈指の 美しさと 人気の 高い「セントルシア」だよ！'
  },
  {
    id: 'k1_w_eswatini',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'sz',
    question: '【1級きじゅつ】2018年に スワジランドから 改称された 王国で、あかい 帯の まんなかに 白と黒の 牛皮の 盾と 槍・青い 羽根かざりがある くには？',
    writtenAnswer: 'エスワティニ',
    writtenDisplayAnswer: 'エスワティニ',
    distractorChars: 'レソトボツワナケニア',
    answerFlagCode: 'sz',
    explanation: '白人と 黒人が 平和に ともに 暮らす 願いも こめられた 白黒の 盾の「エスワティニ」だよ！'
  },
  {
    id: 'k1_w_nauru',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'nr',
    question: '【1級きじゅつ】あおい 太平洋を 横切る「赤道」の きいろい 細い ラインの すぐ下に、12光線の 白い ほしが 1つ かがやく 小さな しまぐには？',
    writtenAnswer: 'ナウル',
    writtenDisplayAnswer: 'ナウル',
    distractorChars: 'ツバルパラオキリバス',
    answerFlagCode: 'nr',
    explanation: '赤道の すぐ南にある 自分の 島の 場所を 地図のように 示した「ナウル」だよ！'
  },
  {
    id: 'k1_w_malta',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'mt',
    question: '【1級きじゅつ】ひだりが しろ・みぎが あかで、左上に 勇気の 勲章「ジョージ・クロス」が そのまま 描かれている 地中海の しまぐには？',
    writtenAnswer: 'マルタ',
    writtenDisplayAnswer: 'マルタ',
    distractorChars: 'キプロスモナコバチカ',
    answerFlagCode: 'mt',
    explanation: '騎士団の 歴史と 美しい 石造りの 街並みで 知られる 地中海の「マルタ」だよ！'
  },
  {
    id: 'k1_w_slovenia',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'si',
    question: '【1級きじゅつ】しろ・あお・あかの 横3段の 左上に、最高峰「トリグラウ山」と 2本の 波線・3つの 金の星が 入った 青い盾がある ヨーロッパの くには？',
    writtenAnswer: 'スロベニア',
    writtenDisplayAnswer: 'スロベニア',
    distractorChars: 'スロバキアセルビアロ',
    answerFlagCode: 'si',
    explanation: '赤い盾の 二重十字が スロバキア、青い盾の トリグラウ山が「スロベニア」！ 記述で 書ければ 1級合格が グッと 近づくよ！'
  },
  {
    id: 'k1_w_chad',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'td',
    question: '【1級きじゅつ】ヨーロッパの ルーマニアと うり二つの「左から 濃い紺色・黄・赤」の 縦三色旗を 1959年から 使っている アフリカ中央部の くには？',
    writtenAnswer: 'チャド',
    writtenDisplayAnswer: 'チャド',
    distractorChars: 'マリギニアニジェール',
    answerFlagCode: 'td',
    explanation: 'ルーマニアより 先に この 3色構成を 採用していた サハラ南縁の 国「チャド」だよ！'
  },
  {
    id: 'k1_w_luxembourg',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'lu',
    question: '【1級きじゅつ】オランダと おなじ 上から「赤・白・青」の 配置だけれど、いちばん 下が あざやかな「明るい 水色」で 横長（3:5）な ヨーロッパの 大公国は？',
    writtenAnswer: 'ルクセンブルク',
    writtenDisplayAnswer: 'ルクセンブルク',
    distractorChars: 'オランダリヒテンベル',
    answerFlagCode: 'lu',
    explanation: '濃い青なら オランダ、さわやかな 明るい水色なら「ルクセンブルク」だよ！'
  },
  {
    id: 'k1_w_antigua_barbuda',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'ag',
    question: '【1級きじゅつ】くろい 空から のぼる 7本光の 金の たいよう、勝利の「V」を つくる 赤い三角、青い海と 白い砂浜が えがかれた カリブ海の 2つの島の くには？',
    writtenAnswer: 'アンティグア・バーブーダ',
    writtenDisplayAnswer: 'アンティグア・バーブーダ',
    distractorChars: 'トリニダードバハマセ',
    answerFlagCode: 'ag',
    explanation: '365の ビーチが ある カリブ海の 楽園「アンティグア・バーブーダ」！ ここまで 答えられたら 立派な 国旗マスターだよ！'
  },
  // --- 2級 用語・モチーフ名称記述 追加9問 ---
  {
    id: 'k2_wt_dannebrog',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'dk',
    question: '【きじゅつ】1219年に そらから 舞いおりた 伝説が ある、世界最古級の デンマーク国旗の よびなは？（カタカナ5もじ）',
    writtenAnswer: 'ダンネブロ',
    writtenDisplayAnswer: 'ダンネブロ',
    distractorChars: 'トリコロールユニオン',
    answerFlagCode: 'dk',
    explanation: '「デーン人の 布（ダンネブロ）」と よばれる「デンマーク」国旗！ 北欧諸国の スカンジナビア十字の 元祖だよ！'
  },
  {
    id: 'k2_wt_soyombo',
    grade: '2',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'mn',
    question: '【きじゅつ】モンゴルの こっきの 左側に 金色で えがかれている、火・太陽・月・陰陽などを 組み合わせた 伝統の 自由シンボルは？（カタカナ4もじ）',
    writtenAnswer: 'ソヨンボ',
    writtenDisplayAnswer: 'ソヨンボ',
    distractorChars: 'ユルトチャクラギュル',
    answerFlagCode: 'mn',
    explanation: '17世紀に つくられた モンゴル民族の 自由と 独立の シンボル文字「ソヨンボ」！ てっぺんの 3つの 炎は 過去・現在・未来の 繁栄を あらわすよ。'
  },
  {
    id: 'k2_wt_quetzal',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'gt',
    question: '【きじゅつ】グアテマラの こっきの まんなかに えがかれ、お金の 単位にも なっている「自由を 愛する みどりいろの 美しい 国鳥」は？',
    writtenAnswer: 'ケツァール',
    writtenDisplayAnswer: 'ケツァール',
    distractorChars: 'コンドルハチドリオウ',
    answerFlagCode: 'gt',
    explanation: '自由を なによりも 愛する 鳥「ケツァール」は グアテマラの 国鳥で、お金の 単位（通貨）の 名前にも なっているよ！'
  },
  {
    id: 'k2_wt_nutmeg',
    grade: '2',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'gd',
    question: '【きじゅつ】グレナダの こっきの 左側の みどりの 三角の なかに えがかれている、この島 特産の スパイスの 木の実は？（カタカナ4もじ）',
    writtenAnswer: 'ナツメグ',
    writtenDisplayAnswer: 'ナツメグ',
    distractorChars: 'シナモンカカオバニラ',
    answerFlagCode: 'gd',
    explanation: '「スパイスの島」グレナダは 世界有数の ナツメグ産地！ 黄色い 実が パカッと われて 赤い 種皮が のぞく ナツメグが えがかれているよ！'
  },
  {
    id: 'k2_wt_machete',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'ao',
    question: '【きじゅつ】アンゴラの こっきの まんなかで、半分の 歯車（はぐるま）と クロスして えがかれている 農業用の 大きな なた（山刀）の なまえは？',
    writtenAnswer: 'マチェーテ',
    writtenDisplayAnswer: 'マチェーテ',
    distractorChars: 'ハンジャルサーベルク',
    answerFlagCode: 'ao',
    explanation: '工業の 歯車と 農業の マチェーテ、そして 社会主義ゆかりの 星を 組み合わせた「アンゴラ」の かっこいい こっきだよ！'
  },
  {
    id: 'k2_wt_mokorotlo',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'ls',
    question: '【きじゅつ】レソトの こっき（青・白・緑）の まんなかに くろく えがかれている、とんがり屋根のような 伝統の わら帽子の なまえは？（カタカナ5もじ）',
    writtenAnswer: 'モコロトロ',
    writtenDisplayAnswer: 'モコロトロ',
    distractorChars: 'ソンブレロターバンパ',
    answerFlagCode: 'ls',
    explanation: '以前は 盾と 槍の こっきだったけれど、独立40周年の 2006年に 平和を あらわす 伝統の とんがり帽子「モコロトロ」に 変わったよ！'
  },
  {
    id: 'k2_wt_scandinavia',
    grade: '2',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'se',
    question: '【きじゅつ】北欧の こっきに 共通する、たての 線が すこし ポール側（左）に よった 十字を「〇〇〇〇〇〇〇じゅうじ」と よぶ？（カタカナ7もじ）',
    writtenAnswer: 'スカンジナビア',
    writtenDisplayAnswer: 'スカンジナビア（スカンジナビア十字）',
    distractorChars: 'サザンクロスバルトア',
    answerFlagCode: 'se',
    explanation: '北欧（スカンジナビア）の くにぐにに 共通する「スカンジナビアじゅうじ（北欧十字）」と よばれる デザインだよ！'
  },
  {
    id: 'k2_wt_panafrica',
    grade: '2',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'et',
    question: '【きじゅつ】エチオピアの こっきが お手本になった「みどり・きいろ・あか」の 組み合わせを「〇〇・〇〇〇〇しょく」と よぶ？',
    writtenAnswer: 'パン・アフリカ',
    writtenDisplayAnswer: 'パン・アフリカしょく（汎アフリカ色）',
    distractorChars: 'アラブスラブサバンナ',
    answerFlagCode: 'et',
    explanation: 'アフリカで 独立を まもりぬいた エチオピアに あこがれて ひろまった「パン・アフリカしょく（汎アフリカ色）」だよ！'
  },
  {
    id: 'k2_wt_panarab',
    grade: '2',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'jo',
    question: '【きじゅつ】ヨルダンや クウェートなどに 共通する「あか・しろ・くろ・みどり」の 4色を「〇〇・〇〇〇しょく」と よぶ？',
    writtenAnswer: 'パン・アラブ',
    writtenDisplayAnswer: 'パン・アラブしょく（汎アラブ色）',
    distractorChars: 'アフリカスラブイスラ',
    answerFlagCode: 'jo',
    explanation: 'むかしの イスラム王朝ゆかりの 4色（ハーシム家の赤・ウマイヤ朝の白・アッバース朝の黒・ファーティマ朝の緑）で「パン・アラブ色」と よぶよ！'
  },
  // --- 1級 用語・モチーフ名称記述 追加9問 ---
  {
    id: 'k1_wt_georgecross',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'mt',
    question: '【1級きじゅつ】マルタの こっきの 左上に えがかれている、第二次世界大戦での 島民の 勇気を たたえて おくられた 銀色の 十字勲章の なまえは？',
    writtenAnswer: 'ジョージ・クロス',
    writtenDisplayAnswer: 'ジョージ・クロス（ジョージ・クロス勲章）',
    distractorChars: 'ビクトリアマルタノー',
    answerFlagCode: 'mt',
    explanation: '当時の イギリス国王 ジョージ6世から マルタ島全体の 人々の 勇気に おくられた「ジョージ・クロス」が そのまま 国旗に 刻まれているよ！'
  },
  {
    id: 'k1_wt_yurt',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'kg',
    question: '【1級きじゅつ】キルギスの こっきの 40本光の たいようの まんなかに 天井模様が えがかれている、遊牧民の 丸い 移動式テントを なんと よぶ？（カタカナ3もじ）',
    writtenAnswer: 'ユルト',
    writtenDisplayAnswer: 'ユルト（移動式住居）',
    distractorChars: 'パオギュルソヨンボテ',
    answerFlagCode: 'kg',
    explanation: '40の 部族の 太陽と 遊牧民の テント「ユルト（トゥンドゥク）」の 天井模様を 組み合わせた「キルギス」だよ！'
  },
  {
    id: 'k1_wt_gul',
    grade: '1',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'tm',
    question: '【1級きじゅつ】トルクメニスタンの みどりの こっきの 左側に たてに 5つ ならんでいる、伝統的な じゅうたん（絨毯）の 紋章模様を なんと よぶ？（カタカナ3もじ）',
    writtenAnswer: 'ギュル',
    writtenDisplayAnswer: 'ギュル（絨毯の伝統文様）',
    distractorChars: 'ユルトアラベスクペル',
    answerFlagCode: 'tm',
    explanation: 'トルクメニスタン自慢の「じゅうたん模様（ギュル）」が 5つ ならび、その下には 永世中立国を あらわす 国連ゆかりの オリーブの 枝も えがかれているよ！'
  },
  {
    id: 'k1_wt_triglav',
    grade: '1',
    drillTag: 'lookalikes',
    format: 'written',
    hintFlagCode: 'si',
    question: '【1級きじゅつ】スロベニアの こっきの 左上の 青い盾に えがかれている、3つの 峰（みね）を もつ 最高峰の 山は「〇〇〇〇〇山」？（カタカナ5もじ）',
    writtenAnswer: 'トリグラウ',
    writtenDisplayAnswer: 'トリグラウ山',
    distractorChars: 'モンブランオリンポス',
    answerFlagCode: 'si',
    explanation: 'スロバキア（赤い盾に二重十字）と 見分ける 重要ポイント！ スロベニアの 青い 盾には「3つの頭」という 意味の 最高峰トリグラウ山が 描かれているよ！'
  },
  {
    id: 'k1_wt_pitons',
    grade: '1',
    drillTag: 'living_nature',
    format: 'written',
    hintFlagCode: 'lc',
    question: '【1級きじゅつ】セントルシアの 水色の こっきの まんなかに 黒と金の 三角形で えがかれている、世界遺産の ふたごの 火山は「〇〇〇山」？（カタカナ3もじ）',
    writtenAnswer: 'ピトン',
    writtenDisplayAnswer: 'ピトン山（グロ・ピトンとプチ・ピトン）',
    distractorChars: 'アンデスキリマンジャ',
    answerFlagCode: 'lc',
    explanation: 'カリブ海から ニョキッと 2つ ならんで そびえる 名峰「グロ・ピトン」と「プチ・ピトン」を スタイリッシュな 三角形で デザインした 名作国旗だよ！'
  },
  {
    id: 'k1_wt_kontengi',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'pt',
    question: '【1級きじゅつ】ポルトガルの こっきで 赤白の 盾の うしろに 金色で えがかれている、大航海時代の まるい 天体観測・航海器具は？（ひらがな5もじ）',
    writtenAnswer: 'こんてんぎ',
    writtenDisplayAnswer: 'こんてんぎ（渾天儀／天球儀）',
    distractorChars: 'らしんばんぼうえんき',
    answerFlagCode: 'pt',
    explanation: 'ヴァスコ・ダ・ガマなど 大航海時代に 世界中の 海へ 乗り出した ポルトガルの 誇りを あらわす 天体観測器具「アーミラリー・スフィア（渾天儀）」だよ！'
  },
  {
    id: 'k1_wt_sunofmay',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'ar',
    question: '【1級きじゅつ】アルゼンチンと ウルグアイの こっきに えがかれている「かおの ある たいよう」の 日本語での よびなは？（ひらがな8もじ）',
    writtenAnswer: 'ごがつのたいよう',
    writtenDisplayAnswer: 'ごがつのたいよう（五月の太陽／ソル・デ・マヨ）',
    distractorChars: 'しちがつあさひまんげ',
    answerFlagCode: 'ar',
    explanation: '1810年5月の「五月革命」の ときに 雲の 切れ間から 差した 太陽と インカ帝国の 太陽神インティに 由来する「五月の太陽（ソル・デ・マヨ）」だよ！'
  },
  {
    id: 'k1_wt_trident',
    grade: '1',
    drillTag: 'weapon_crown_cross',
    format: 'written',
    hintFlagCode: 'bb',
    question: '【1級きじゅつ】バルバドスの こっきの まんなかに 先端だけが くろく えがかれている、海の神 ポセイドンの「三又の やり」を 英語で なんと よぶ？（カタカナ6もじ）',
    writtenAnswer: 'トライデント',
    writtenDisplayAnswer: 'トライデント（三叉の矛）',
    distractorChars: 'ハルバードスピアラン',
    answerFlagCode: 'bb',
    explanation: '柄（もちて）が 折れた 三又の 槍「ブロークン・トライデント」は、イギリスの 植民地支配から きっぱり 独立したことを 力強く あらわしているよ！'
  },
  {
    id: 'k1_wt_gunkandori',
    grade: '1',
    drillTag: 'sky_celestial',
    format: 'written',
    hintFlagCode: 'ki',
    question: '【1級きじゅつ】キリバスの こっきで、白と青の 波と のぼる 朝日の さらに 上を 飛んでいる 金色の 海鳥の なまえは？（カタカナ6もじ）',
    writtenAnswer: 'グンカンドリ',
    writtenDisplayAnswer: 'グンカンドリ（軍艦鳥）',
    distractorChars: 'ゴクラクチョウカモメ',
    answerFlagCode: 'ki',
    explanation: '白と青の 太平洋の 波から のぼる 朝日と、その上を 飛ぶ「グンカンドリ」が えがかれているよ！'
  },
  // ==================== 外務省『世界の国旗』発掘・良問追加（2級〜1級） ====================
  {
    id: 'k2_ecuador_chimborazo',
    grade: '2',
    drillTag: 'living_nature',
    format: 'choice4',
    hintFlagCode: 'ec',
    question: 'エクアドルの こっき（黄・青・赤）の まんなかの 国章には、コンドルの したに 南米初の 蒸気船と「ある 高い 雪山」が 描かれています。地球の 中心から 測ると 宇宙に いちばん 近い この最高峰は？',
    choices: [
      { label: 'チンボラソ山', isCorrect: true },
      { label: 'キリマンジャロ山', isCorrect: false },
      { label: 'マッターホルン', isCorrect: false },
      { label: 'エベレスト山', isCorrect: false }
    ],
    answerFlagCode: 'ec',
    explanation: '赤道（エクアドル）付近は 地球の 自転で 大地が 外側へ ふくらんでいるため、エクアドル最高峰「チンボラソ山」の 頂上は 地球の 中心から いちばん 遠い（宇宙に近い）場所として 有名なんだ！'
  },
  {
    id: 'k2_world_heritage_flags',
    grade: '2',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'bo',
    question: 'カンボジア（アンコール・ワット）、セントルシア（ピトン山）、サンマリノ（ティターノ山の3つの塔）のように こっきや 国章に「世界遺産」が 描かれている 国は ほかにも あります。次の うち 正しい ペアは？',
    choices: [
      { label: 'ボリビア（かつて 世界中を 支えた 銀の 山「ポトシ山」が 国章に 描かれている）', isCorrect: true },
      { label: 'フランス（まんなかに「エッフェル塔」が 白く 描かれている）', isCorrect: false },
      { label: 'エジプト（まんなかに 3つの「ギザの ピラミッド」が 描かれている）', isCorrect: false },
      { label: 'インド（まんなかに 白い「タージ・マハル」が 描かれている）', isCorrect: false }
    ],
    answerFlagCode: 'bo',
    explanation: 'フランスや インドの こっきには 建物は 描かれていないよ！ ボリビアの 政府旗の 紋章には 世界遺産の 銀山「ポトシ山」、ジンバブエには「グレート・ジンバブエ遺跡の 石の 鳥」が 描かれているよ！'
  },
  {
    id: 'k1_syria_new_flag_3stars',
    grade: '1',
    drillTag: 'history_master',
    format: 'choice4',
    hintFlagCode: 'sy',
    question: '中東の シリアでは 2024年末の 政権交代を へて、以前の「赤・白・黒に 緑の星2つ」から あたらしい こっきに 変わりました。独立当初ゆかりの 新しい デザインは どれ？',
    choices: [
      { label: 'うえから「みどり・しろ・くろ」の 3段で、まんなかに「あかい 星が 3つ」ならぶ', isCorrect: true },
      { label: 'うえから「あお・しろ・あお」の 3段で、まんなかに 金の 太陽が ある', isCorrect: false },
      { label: 'みどり 一色のみで、まんなかに 白い 三日月が 1つ ある', isCorrect: false },
      { label: '左から「赤・黄・緑」の 縦3段で、まんなかに 黒い ワシが いる', isCorrect: false }
    ],
    answerFlagCode: 'sy',
    explanation: '1級の 最先端 時事知識！ 外務省の『世界の国旗』でも 改訂された 新しい シリア国旗は、1932年の 独立期ゆかりの「うえがみどり・まんなかがしろ・したがくろ」に 3つの 赤い 五芒星が 並ぶ デザインだよ！'
  },
  {
    id: 'k1_w_syria_new_flag',
    grade: '1',
    drillTag: 'history_master',
    format: 'written',
    hintFlagCode: 'sy',
    question: '【1級きじゅつ】2024年末の 政権交代に ともない、以前の「赤・白・黒に 緑の星2つ」から、独立当初ゆかりの「緑・白・黒に 赤い星3つ」の こっきへ 変わった 中東の くには？',
    writtenAnswer: 'シリア',
    writtenDisplayAnswer: 'シリア',
    distractorChars: 'イラクエジプトヨルダン',
    answerFlagCode: 'sy',
    explanation: 'ダマスカスを 首都とする 歴史ある 国「シリア」！ みどり・しろ・くろに 赤い 3つ星の 国旗へ 変わった 最新ニュースは 検定1級でも 大注目だよ！'
  }
];
