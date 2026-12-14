// 太空的零件：手機版全幅場景（gen-space.mjs）與桌面版兩側場景（gen-desk.mjs）共用
import { kitten } from './parts.mjs';

// 黑洞：吸積盤（後半、前半分開畫）＋光子環＋事件視界。中心在 (0,0)，未旋轉
export const BLACK_HOLE = `<circle r="190" fill="url(#bhHalo)"/>
<ellipse rx="150" ry="34" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.8"/>
<ellipse class="swirl" rx="150" ry="34" fill="none" stroke="#fff1d6" stroke-width="1.6" stroke-dasharray="5 21" opacity="0.22"/>
<path d="M-68 2 A68 62 0 0 1 68 2" fill="none" stroke="url(#photon)" stroke-width="10" opacity="0.55"/>
<circle r="54" fill="none" stroke="#ffe9c2" stroke-width="3" opacity="0.8"/>
<circle r="50" fill="#010103"/>
<path d="M-150 0 A150 34 0 0 0 150 0" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.92"/>
<path class="swirl" d="M-150 0 A150 34 0 0 0 150 0" fill="none" stroke="#fff1d6" stroke-width="1.6" stroke-dasharray="5 21" opacity="0.25"/>`;

// 帶環行星：環的後半在星球後面、前半在前面。中心在 (0,0)，半徑 80
export const RINGED_PLANET = `<g transform="rotate(-16)"><path d="M-150 0 A150 30 0 0 1 150 0" fill="none" stroke="url(#ring)" stroke-width="11" opacity="0.7"/></g>
<circle r="80" fill="url(#planet)"/>
<g clip-path="url(#planetClip)" opacity="0.35">
<ellipse cx="-6" cy="-30" rx="96" ry="8" fill="#9fc7e6" transform="rotate(-16)"/>
<ellipse cx="4" cy="2" rx="96" ry="12" fill="#27466f" transform="rotate(-16)"/>
<ellipse cx="10" cy="34" rx="96" ry="7" fill="#7fa9d0" transform="rotate(-16)"/>
</g>
<circle r="80" fill="url(#terminator)"/>
<g transform="rotate(-16)"><path d="M-150 0 A150 30 0 0 0 150 0" fill="none" stroke="url(#ring)" stroke-width="11" opacity="0.85"/></g>`;

// 小衛星：中心在 (0,0)，半徑 11
export const MOON = `<circle r="11" fill="#b9bfcc"/><circle r="11" fill="url(#moonShade)"/>`;

// 太空船船身：機頭朝左，三個舷窗透出辦公室的燈光。中心在 (0,0)，船頂約在 y = -45
export const SHIP_BODY = `<ellipse class="eng" cx="204" cy="0" rx="58" ry="20" fill="url(#engGlow)"/>
<ellipse class="eng" cx="178" cy="0" rx="18" ry="9" fill="#e6f6ff" opacity="0.85"/>
<rect x="150" y="-21" width="22" height="42" rx="5" fill="#363e55"/>
<rect x="166" y="-16" width="6" height="32" rx="2" fill="#7fc3ff" opacity="0.7"/>
<path d="M72 -40 L118 -86 L146 -86 L134 -38 Z" fill="url(#fin)"/>
<path d="M118 -86 L146 -86" stroke="#e9eef7" stroke-width="2" opacity="0.6"/>
<circle class="beacon" cx="140" cy="-88" r="3" fill="#ff8a74"/>
<path d="M84 40 L120 70 L144 70 L132 38 Z" fill="url(#fin)" opacity="0.85"/>
<path d="M-172 4 C-152 -32 -102 -46 -50 -46 L110 -43 Q152 -41 154 -26 L154 26 Q152 41 110 43 L-50 46 C-102 46 -152 34 -172 4 Z" fill="url(#hull)"/>
<path d="M-168 12 C-150 36 -100 46 -50 46 L110 43 Q152 41 154 26 L154 18 Q120 30 -40 32 C-110 32 -150 24 -168 12 Z" fill="#3b4560" opacity="0.55"/>
<path d="M-150 -18 C-120 -40 -80 -44 -50 -44 L110 -41" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.35"/>
<rect x="-140" y="20" width="292" height="4" rx="2" fill="#c98f4e" opacity="0.9"/>
<path d="M-132 -22 Q-114 -60 -64 -52 L-58 -42 Q-100 -42 -132 -22 Z" fill="url(#canopy)"/>
<path d="M-118 -32 Q-104 -50 -80 -50" fill="none" stroke="#e8fbff" stroke-width="2" opacity="0.6"/>
<circle cx="-22" cy="-4" r="24" fill="url(#portGlow)" opacity="0.55"/>
<circle cx="30" cy="-4" r="24" fill="url(#portGlow)" opacity="0.55"/>
<circle cx="82" cy="-4" r="24" fill="url(#portGlow)" opacity="0.55"/>
<circle cx="-22" cy="-4" r="11" fill="url(#port)" stroke="#39435d" stroke-width="3.5"/>
<circle cx="30" cy="-4" r="11" fill="url(#port)" stroke="#39435d" stroke-width="3.5"/>
<circle cx="82" cy="-4" r="11" fill="url(#port)" stroke="#39435d" stroke-width="3.5"/>`;

// 太空船＋站在船頂的小橘橘（手機版的比例）
export const SHIP_WITH_KITTEN = `${SHIP_BODY}
<g transform="translate(10 -43) scale(1.35)">${kitten()}</g>`;

// 太空的漸層（小橘橘的漸層在 parts.mjs 的 SHARED_DEFS）
export const SPACE_DEFS = `
<radialGradient id="sky" cx="0.72" cy="0.4" r="0.85"><stop offset="0" stop-color="#121a38"/><stop offset="0.55" stop-color="#0a0e20"/><stop offset="1" stop-color="#05060d"/></radialGradient>
<radialGradient id="nebV"><stop offset="0" stop-color="#7d47b0" stop-opacity="0.42"/><stop offset="0.5" stop-color="#43246f" stop-opacity="0.2"/><stop offset="1" stop-color="#1b1040" stop-opacity="0"/></radialGradient>
<radialGradient id="nebM"><stop offset="0" stop-color="#b6508f" stop-opacity="0.3"/><stop offset="1" stop-color="#5a2050" stop-opacity="0"/></radialGradient>
<radialGradient id="nebT"><stop offset="0" stop-color="#2f97a0" stop-opacity="0.3"/><stop offset="1" stop-color="#123c55" stop-opacity="0"/></radialGradient>
<radialGradient id="nebG"><stop offset="0" stop-color="#f6dcaa" stop-opacity="0.38"/><stop offset="0.4" stop-color="#d0864a" stop-opacity="0.14"/><stop offset="1" stop-color="#7a3a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="bhHalo"><stop offset="0.25" stop-color="#f0a75a" stop-opacity="0.16"/><stop offset="1" stop-color="#f0a75a" stop-opacity="0"/></radialGradient>
<linearGradient id="disk"><stop offset="0" stop-color="#b8461f" stop-opacity="0.1"/><stop offset="0.3" stop-color="#e8853f"/><stop offset="0.5" stop-color="#ffe2a8"/><stop offset="0.7" stop-color="#e8853f"/><stop offset="1" stop-color="#b8461f" stop-opacity="0.1"/></linearGradient>
<linearGradient id="photon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7bd"/><stop offset="1" stop-color="#e48a46" stop-opacity="0.4"/></linearGradient>
<radialGradient id="planet" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#9cc2e2"/><stop offset="0.5" stop-color="#4a6f9e"/><stop offset="1" stop-color="#1c2b4c"/></radialGradient>
<linearGradient id="terminator" x1="0.2" y1="0.1" x2="0.95" y2="0.9"><stop offset="0.45" stop-color="#05070f" stop-opacity="0"/><stop offset="1" stop-color="#05070f" stop-opacity="0.85"/></linearGradient>
<linearGradient id="ring"><stop offset="0" stop-color="#c9b48d" stop-opacity="0.2"/><stop offset="0.5" stop-color="#e8d7b2"/><stop offset="1" stop-color="#c9b48d" stop-opacity="0.2"/></linearGradient>
<clipPath id="planetClip"><circle r="80"/></clipPath>
<linearGradient id="moonShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0.4" stop-color="#05070f" stop-opacity="0"/><stop offset="1" stop-color="#05070f" stop-opacity="0.8"/></linearGradient>
<linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e9f3"/><stop offset="0.45" stop-color="#aeb9cd"/><stop offset="1" stop-color="#5c6884"/></linearGradient>
<linearGradient id="fin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c2ccdd"/><stop offset="1" stop-color="#6b7792"/></linearGradient>
<linearGradient id="canopy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be3df"/><stop offset="1" stop-color="#25627b"/></linearGradient>
<radialGradient id="port" cx="0.4" cy="0.4"><stop offset="0" stop-color="#fff2d2"/><stop offset="1" stop-color="#e9a65c"/></radialGradient>
<radialGradient id="portGlow"><stop offset="0" stop-color="#ffd59a" stop-opacity="0.7"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
<radialGradient id="engGlow"><stop offset="0" stop-color="#cdeeff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#5aa8ff" stop-opacity="0.35"/><stop offset="1" stop-color="#2a5cff" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#03040a" stop-opacity="0"/><stop offset="1" stop-color="#03040a" stop-opacity="0.6"/></radialGradient>`;

// 太空的動作：星雲漂、吸積盤轉、船上下浮、引擎與信號燈呼吸。都很慢
export const SPACE_CSS = `
.neb{animation:drift 120s ease-in-out infinite alternate}
.swirl{animation:swirl 50s linear infinite}
.bob{animation:bob 9s ease-in-out infinite}
.eng{animation:eng 5s ease-in-out infinite}
.beacon{animation:beacon 4s ease-in-out infinite}
@keyframes drift{from{transform:translate(0px,0px)}to{transform:translate(40px,-18px)}}
@keyframes swirl{to{stroke-dashoffset:-260}}
@keyframes bob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-8px)}}
@keyframes eng{0%,100%{opacity:0.9}50%{opacity:0.6}}
@keyframes beacon{0%,100%{opacity:0.25}50%{opacity:1}}`;

// 星雲：四團顏色，畫在 1600×1000 的座標裡
export const NEBULA = `<g class="neb">
<ellipse cx="660" cy="330" rx="460" ry="230" fill="url(#nebV)" transform="rotate(-10 660 330)"/>
<ellipse cx="520" cy="420" rx="260" ry="150" fill="url(#nebM)"/>
<ellipse cx="930" cy="250" rx="300" ry="170" fill="url(#nebT)"/>
<ellipse cx="610" cy="350" rx="120" ry="80" fill="url(#nebG)"/>
</g>`;
