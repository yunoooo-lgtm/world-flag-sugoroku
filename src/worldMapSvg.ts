import { CountryData } from './types';

/**
 * 緯度・経度からシンプルで可愛い世界地図SVGを生成し、
 * 「にほん（日本）」と対象国の位置を点線とキラキラのピンで結んで表示する
 */
export function renderMiniWorldMapHtml(country: CountryData): string {
  // 経度 -180..180 -> X 0..360, 緯度 90..-90 -> Y 0..180
  const toX = (lng: number) => Math.max(8, Math.min(352, ((lng + 180) / 360) * 360));
  const toY = (lat: number) => Math.max(10, Math.min(170, ((90 - lat) / 180) * 180));

  const jpX = toX(138);
  const jpY = toY(36);
  const targetX = toX(country.lng);
  const targetY = toY(country.lat);
  const isJapan = country.code === 'jp';

  return `
    <div class="mini-world-map">
      <svg viewBox="0 0 360 180" class="world-svg" aria-label="せかいちず">
        <!-- 海の背景 -->
        <rect x="0" y="0" width="360" height="180" rx="12" fill="#d8f1ff" />
        <!-- 赤道ライン -->
        <line x1="0" y1="90" x2="360" y2="90" stroke="#a6d8f5" stroke-width="1" stroke-dasharray="4 4" />

        <!-- やさしい大陸シルエット（北米・南米・ユーラシア・アフリカ・オセアニア） -->
        <g fill="#9be38c" stroke="#6ec460" stroke-width="1.2" stroke-linejoin="round">
          <!-- 北アメリカ -->
          <path d="M25,25 L95,22 L115,48 L92,74 L78,86 L62,72 L32,48 Z" />
          <!-- グリーンランド -->
          <path d="M112,14 L142,14 L135,32 L116,28 Z" />
          <!-- 南アメリカ -->
          <path d="M88,92 L124,98 L134,122 L114,162 L98,164 L90,124 Z" />
          <!-- ヨーロッパ -->
          <path d="M168,26 L216,22 L222,52 L195,58 L170,52 Z" />
          <!-- アフリカ -->
          <path d="M166,64 L214,64 L228,94 L210,142 L190,144 L176,104 L162,86 Z" />
          <!-- マダガスカル -->
          <path d="M228,120 L234,120 L232,135 L226,134 Z" />
          <!-- アジア・ユーラシア -->
          <path d="M216,22 L332,26 L338,52 L308,82 L282,92 L254,84 L232,72 L220,52 Z" />
          <!-- 日本列島モチーフ -->
          <path d="M315,50 L322,54 L317,62 L311,58 Z" fill="#7ed96c" />
          <!-- 東南アジア諸島 -->
          <path d="M282,95 L314,96 L318,106 L286,106 Z" />
          <!-- オーストラリア・オセアニア -->
          <path d="M286,116 L328,116 L332,144 L292,146 Z" />
          <path d="M340,144 L348,148 L344,156 L337,152 Z" />
        </g>

        ${
          !isJapan
            ? `
          <!-- 日本からの距離ガイド点線 -->
          <line x1="${jpX}" y1="${jpY}" x2="${targetX}" y2="${targetY}" stroke="#ff6b6b" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.75" />
          <circle cx="${jpX}" cy="${jpY}" r="3.5" fill="#2f3542" />
          <text x="${jpX}" y="${jpY - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="#2f3542">にほん</text>
        `
            : ''
        }

        <!-- 対象国のパルス波紋とピン -->
        <circle cx="${targetX}" cy="${targetY}" r="11" fill="rgba(255, 71, 87, 0.25)" class="map-pulse" />
        <circle cx="${targetX}" cy="${targetY}" r="5.5" fill="#ff4757" stroke="#ffffff" stroke-width="2" />
      </svg>
      <div class="map-caption">📍 ちずの あかい まるが「${country.name}」の ばしょだよ！</div>
    </div>
  `;
}
