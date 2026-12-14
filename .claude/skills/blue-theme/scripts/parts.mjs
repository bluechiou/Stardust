// 兩個場景共用的零件：固定種子亂數、星點、小橘橘
export const W = 1600, H = 1000;
export const f = n => +n.toFixed(1);

export function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// 星點：分三組各自慢慢閃，第四組不動。box = [x0, y0, x1, y1]
export function stars(rnd, count, box, { warm = 0.12, maxR = 1.5 } = {}) {
  const groups = [[], [], [], []];
  const [x0, y0, x1, y1] = box;
  for (let i = 0; i < count; i++) {
    const x = f(x0 + rnd() * (x1 - x0)), y = f(y0 + rnd() * (y1 - y0));
    const r = f(0.5 + Math.pow(rnd(), 3) * maxR);
    const o = (0.3 + rnd() * 0.6).toFixed(2);
    const c = rnd() < warm ? '#ffe4c6' : '#eef3ff';
    groups[i % 4].push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`);
  }
  return `<g class="tw1">${groups[0].join('')}</g><g class="tw2">${groups[1].join('')}</g>` +
    `<g class="tw3">${groups[2].join('')}</g><g>${groups[3].join('')}</g>`;
}

// 亮星：小十字光芒
export function glint(x, y, s) {
  return `<g transform="translate(${x} ${y})" opacity="0.85"><circle r="${f(s * 0.9)}" fill="url(#halo)"/>` +
    `<rect x="${f(-s * 2)}" y="-0.4" width="${f(s * 4)}" height="0.8" fill="#f4f8ff" opacity="0.55"/>` +
    `<rect x="-0.4" y="${f(-s * 2)}" width="0.8" height="${f(s * 4)}" fill="#f4f8ff" opacity="0.55"/>` +
    `<circle r="1.4" fill="#ffffff"/></g>`;
}

// 漸層：每個場景都要用到的
export const SHARED_DEFS = `
<radialGradient id="halo"><stop offset="0" stop-color="#dcecff" stop-opacity="0.75"/><stop offset="1" stop-color="#dcecff" stop-opacity="0"/></radialGradient>
<radialGradient id="kBody" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#ffb27a"/><stop offset="0.55" stop-color="#f0844a"/><stop offset="1" stop-color="#c95a2c"/></radialGradient>`;

// 小橘橘：原創角色（圓滾滾的橘色小傢伙，頭上一根星星天線）。腳底在 (0,0)，約 50 高。
// 影子留在地上，身體跳
export function kitten() {
  return `<ellipse cx="0" cy="1" rx="15" ry="3" fill="#000000" opacity="0.28"/>
<g class="hop">
<rect x="-10" y="-8" width="7" height="9" rx="3.5" fill="#b8532a"/>
<rect x="3" y="-8" width="7" height="9" rx="3.5" fill="#b8532a"/>
<ellipse cx="-16.5" cy="-17" rx="4.2" ry="6.5" fill="#e0733d" transform="rotate(18 -16.5 -17)"/>
<g class="wave"><ellipse cx="17" cy="-26" rx="4.2" ry="6.5" fill="#e0733d" transform="rotate(-35 17 -26)"/></g>
<ellipse cx="0" cy="-20" rx="17" ry="16" fill="url(#kBody)"/>
<ellipse cx="0" cy="-14" rx="9.5" ry="7.5" fill="#ffd2ae" opacity="0.85"/>
<g class="blink"><ellipse cx="-5.8" cy="-24" rx="2.3" ry="3.1" fill="#2b1a12"/><ellipse cx="5.8" cy="-24" rx="2.3" ry="3.1" fill="#2b1a12"/>
<circle cx="-5" cy="-25.2" r="0.9" fill="#ffffff"/><circle cx="6.6" cy="-25.2" r="0.9" fill="#ffffff"/></g>
<circle cx="-11" cy="-18" r="2.8" fill="#ff6a5c" opacity="0.45"/><circle cx="11" cy="-18" r="2.8" fill="#ff6a5c" opacity="0.45"/>
<path d="M-2.6 -18.6 Q0 -16.4 2.6 -18.6" fill="none" stroke="#5a2a14" stroke-width="1.2" stroke-linecap="round"/>
<path d="M0 -36 Q1 -41 4 -45" fill="none" stroke="#c95a2c" stroke-width="1.8" stroke-linecap="round"/>
<path d="M4 -51 L5.4 -47.4 L9.2 -47.2 L6.2 -44.8 L7.2 -41.2 L4 -43.3 L0.8 -41.2 L1.8 -44.8 L-1.2 -47.2 L2.6 -47.4 Z" fill="#ffd36e"/>
</g>`;
}

// 小橘橘的動作：跳一跳（落地壓扁）、揮手、眨眼。慢、不閃
export const KITTEN_CSS = `
.hop{animation:hop 6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
.wave{animation:wave 6s ease-in-out infinite;transform-box:fill-box;transform-origin:20% 90%}
.blink{animation:blink 7s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes hop{0%,58%,100%{transform:translateY(0px) scale(1,1)}63%{transform:translateY(0px) scale(1.08,0.9)}71%{transform:translateY(-26px) scale(0.95,1.06)}79%{transform:translateY(0px) scale(1.07,0.92)}84%{transform:translateY(0px) scale(1,1)}88%{transform:translateY(-8px) scale(1,1)}92%{transform:translateY(0px) scale(1,1)}}
@keyframes wave{0%,20%,44%,100%{transform:rotate(0deg)}26%{transform:rotate(-22deg)}32%{transform:rotate(10deg)}38%{transform:rotate(-18deg)}}
@keyframes blink{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(0.12)}}
.tw1{animation:tw 12s ease-in-out infinite}
.tw2{animation:tw 16s ease-in-out -5s infinite}
.tw3{animation:tw 21s ease-in-out -11s infinite}
@keyframes tw{0%,100%{opacity:1}50%{opacity:0.35}}`;
