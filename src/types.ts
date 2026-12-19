export type RegionId =
  | 'asia'
  | 'europe'
  | 'africa'
  | 'north_america'
  | 'south_oceania';

export type CourseId = 'world_mix' | RegionId;

export interface CountryData {
  code: string;         // ISO 2文字コード (public/flags/{code}.svg)
  name: string;         // 画面表示用のやさしい国名
  speechName: string;   // 音声読み上げ用のひらがな・カタカナ名
  capital: string;      // 首都名
  region: RegionId;     // エリア分類
  lat: number;          // 緯度 (-90..90)
  lng: number;          // 経度 (-180..180)
  icon: string;         // おみやげ・特徴シンボル
  feature: string;      // クイズ選択肢にもなる短い特徴フレーズ
  fact: string;         // 図鑑や正解時に読み上げる5歳向け解説文
}

export type AvatarId = 'rocket' | 'dino' | 'panda' | 'plane' | 'car' | 'dolphin';

export interface AvatarDef {
  id: AvatarId;
  name: string;
  emoji: string;
  color: string;
}

export interface PlayerState {
  id: number;           // 0 = 1P, 1 = 2P
  name: string;
  avatar: AvatarDef;
  pos: number;          // ボード上の現在マスインデックス
  stars: number;        // 集めたスター数
  capitalCorrect: number;
  featureCorrect: number;
  goalsReached: number;
}

export type TileKind = 'country' | 'plane_warp' | 'flag_master' | 'animal_dash';

export interface BoardTile {
  index: number;
  kind: TileKind;
  country: CountryData; // 国マスはその国、イベントマスも背景テーマ国を持つ
  xPct: number;         // ボード上の配置X (0..100%)
  yPct: number;         // ボード上の配置Y (0..100%)
}

export interface CountryCollectionProgress {
  visited: boolean;        // ★1: 出会った・国旗ゲット
  capitalMastered: boolean;// ★2: しゅとクイズ正解
  featureMastered: boolean;// ★3: おみやげ特徴クイズ正解
}

export type KenteiGradeId = '5' | '4' | '3' | '2' | '1';

export type KenteiDrillId =
  | 'sky_celestial'
  | 'living_nature'
  | 'weapon_crown_cross'
  | 'lookalikes'
  | 'history_master';

export type WrittenAnswerStyle = 'kana_tiles' | 'oral_parent';

export type ChampCourseId = 'sprint30' | 'half100' | 'official300';

export type ChampCategoryId =
  | 'all_mix'
  | 'flag_to_name'
  | 'name_to_flag'
  | 'motif_to_name'
  | 'origin_knowledge';

export interface ChampProgress {
  bestScore30: number;
  bestScore100: number;
  bestScore300: number;
  perfect30: boolean;
  perfect100: boolean;
  perfect300: boolean;
  bestCombo: number;
}

export interface KenteiGradeProgress {
  passedMini: boolean;     // ミニ検定（10問・80%）合格バッジ
  passedMock: boolean;     // 本番模擬（30問以上・80%）合格トロフィー
  bestMiniPct: number;     // ミニ検定最高正答率 (0..100)
  bestMockPct: number;     // 本番模擬最高正答率 (0..100)
}

export interface SaveCollectionState {
  progress: Record<string, CountryCollectionProgress>;
  voiceEnabled: boolean;
  sfxEnabled: boolean;
  totalGoalsAllTime: number;
  kenteiGrades?: Partial<Record<KenteiGradeId, KenteiGradeProgress>>;
  champProgress?: ChampProgress;
  champAutoNext?: boolean;
  champAutoVoice?: boolean;
  writtenStyle?: WrittenAnswerStyle;
}

export interface QuizQuestion {
  kind: 'capital' | 'feature' | 'plane_warp' | 'flag_zoom';
  targetCountry: CountryData;
  promptText: string;
  speechPrompt: string | string[];
  choices: Array<{
    id: string;
    label: string;
    subLabel?: string;
    flagCode?: string;
    icon?: string;
    isCorrect: boolean;
  }>;
  rewardStars: number;
  warpTileIndex?: number;
}
