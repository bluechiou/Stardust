// 辦公室的零件：手機版全幅場景（gen-office.mjs）與桌面版兩側場景（gen-desk.mjs）共用

// 渾天儀：中心在 (0,0)，底座在 y = 34
export const ARMILLARY = `<circle r="26" fill="none" stroke="#c98f4e" stroke-width="2.2"/>
<g class="spin"><ellipse rx="26" ry="8" fill="none" stroke="#d9a466" stroke-width="1.6"/><ellipse rx="8" ry="26" fill="none" stroke="#d9a466" stroke-width="1.4" transform="rotate(28)"/></g>
<circle r="4" fill="#5cc0b4"/><line x1="0" y1="26" x2="0" y2="32" stroke="#c98f4e" stroke-width="3"/><rect x="-12" y="31" width="24" height="3" rx="1.5" fill="#c98f4e"/>`;

// 命盤環：十二宮刻度慢慢轉。中心在 (0,0)，半徑 32
const ticks = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a);
  return `<line x1="${(c * 22).toFixed(1)}" y1="${(s * 22).toFixed(1)}" x2="${(c * 32).toFixed(1)}" y2="${(s * 32).toFixed(1)}" stroke="#5cc0b4" stroke-width="1.6"/>`;
}).join('');
export const CHART_RING = `<circle r="18" fill="none" stroke="#5cc0b4" stroke-width="1.2" opacity="0.45"/><g class="spin">${ticks}<circle r="32" fill="none" stroke="#5cc0b4" stroke-width="1.6" opacity="0.8"/></g>`;

// 盆栽：盆底在 (0,0)
export const PLANT = `<path d="M-26 -52 C-60 -110 -40 -150 -20 -170 C-18 -130 -8 -90 -4 -52 Z" fill="#3f8a6c"/>
<path d="M0 -52 C10 -120 40 -150 64 -160 C50 -120 26 -80 8 -52 Z" fill="#4d9e7d"/>
<path d="M-10 -52 C-16 -100 -4 -140 8 -190 C16 -140 12 -100 6 -52 Z" fill="#5aa985"/>
<path d="M-30 -52 L30 -52 L22 0 L-22 0 Z" fill="#8a5a3c"/>`;

// 玩具星球：中心在 (0,0)
export const TOY_PLANET = `<circle r="17" fill="#d68b54"/><path d="M-16 -4 Q0 2 16 -4" fill="none" stroke="#f4c08e" stroke-width="3" opacity="0.8"/>
<ellipse rx="27" ry="6" fill="none" stroke="#e9dcc0" stroke-width="2" opacity="0.8" transform="rotate(-18)"/><circle cx="-6" cy="-7" r="4" fill="#ffffff" opacity="0.2"/>`;

// 辦公室的漸層（小橘橘的漸層在 parts.mjs 的 SHARED_DEFS）
export const OFFICE_DEFS = `
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131931"/><stop offset="1" stop-color="#0b0f22"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121834"/><stop offset="1" stop-color="#080b18"/></linearGradient>
<radialGradient id="space" cx="0.6" cy="0.4" r="0.8"><stop offset="0" stop-color="#121a3c"/><stop offset="1" stop-color="#04050c"/></radialGradient>
<radialGradient id="nebV"><stop offset="0" stop-color="#7d47b0" stop-opacity="0.4"/><stop offset="1" stop-color="#1b1040" stop-opacity="0"/></radialGradient>
<radialGradient id="nebT"><stop offset="0" stop-color="#2f97a0" stop-opacity="0.3"/><stop offset="1" stop-color="#123c55" stop-opacity="0"/></radialGradient>
<radialGradient id="bhHalo"><stop offset="0.3" stop-color="#f0a75a" stop-opacity="0.18"/><stop offset="1" stop-color="#f0a75a" stop-opacity="0"/></radialGradient>
<linearGradient id="disk"><stop offset="0" stop-color="#b8461f" stop-opacity="0.1"/><stop offset="0.3" stop-color="#e8853f"/><stop offset="0.5" stop-color="#ffe2a8"/><stop offset="0.7" stop-color="#e8853f"/><stop offset="1" stop-color="#b8461f" stop-opacity="0.1"/></linearGradient>
<radialGradient id="planet" cx="0.4" cy="0.25" r="0.8"><stop offset="0" stop-color="#9cc2e2"/><stop offset="0.5" stop-color="#4a6f9e"/><stop offset="1" stop-color="#1c2b4c"/></radialGradient>
<linearGradient id="terminator" x1="0.2" y1="0" x2="0.9" y2="1"><stop offset="0.4" stop-color="#05070f" stop-opacity="0"/><stop offset="1" stop-color="#05070f" stop-opacity="0.85"/></linearGradient>
<clipPath id="win"><rect x="740" y="110" width="820" height="360" rx="44"/></clipPath>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity="0.2"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></linearGradient>
<radialGradient id="warmGlow"><stop offset="0" stop-color="#ffd9a0" stop-opacity="0.22"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="screenGlow"><stop offset="0" stop-color="#5cc0b4" stop-opacity="0.16"/><stop offset="1" stop-color="#5cc0b4" stop-opacity="0"/></radialGradient>
<radialGradient id="cushion" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#2f7a80"/><stop offset="1" stop-color="#143a46"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#03040a" stop-opacity="0"/><stop offset="1" stop-color="#03040a" stop-opacity="0.55"/></radialGradient>`;

// 辦公室的動作：窗外星雲漂、渾天儀與命盤環轉、燈光呼吸、游標閃。都很慢
export const OFFICE_CSS = `
.neb{animation:drift 120s ease-in-out infinite alternate}
.spin{animation:spin 60s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
.lamp{animation:lamp 9s ease-in-out infinite}
.cursor{animation:cursor 2.4s steps(2,jump-none) infinite}
@keyframes drift{from{transform:translate(0px,0px)}to{transform:translate(30px,-10px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes lamp{0%,100%{opacity:1}50%{opacity:0.8}}
@keyframes cursor{0%,100%{opacity:0.9}50%{opacity:0.1}}`;
