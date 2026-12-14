// 手機版辦公室場景（全幅）：太空船裡面。大觀景窗看得到外面的星空、黑洞、行星
// 左邊是工作桌（三台螢幕、書架、渾天儀），右邊是小橘橘玩的坐墊（手機直立時看得到右側）
// 桌面版改用 gen-desk.mjs：元素貼在訊息框左右兩側
import { W, H, rng, stars, kitten, SHARED_DEFS, KITTEN_CSS } from './parts.mjs';
import { ARMILLARY, CHART_RING, PLANT, TOY_PLANET, OFFICE_DEFS, OFFICE_CSS } from './office-parts.mjs';

const rnd = rng(20261215);

// 窗外：星空＋星雲＋小黑洞＋行星的弧線
const view = `<g clip-path="url(#win)">
<rect x="740" y="110" width="820" height="360" fill="url(#space)"/>
<g class="neb"><ellipse cx="1150" cy="240" rx="260" ry="120" fill="url(#nebV)"/><ellipse cx="1330" cy="330" rx="160" ry="80" fill="url(#nebT)"/></g>
${stars(rnd, 90, [740, 110, 1560, 470], { maxR: 1.3 })}
<g transform="translate(1430 220) rotate(-14) scale(0.42)">
<circle r="150" fill="url(#bhHalo)"/>
<ellipse rx="150" ry="34" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.8"/>
<circle r="57" fill="none" stroke="#ffe2b0" stroke-width="7" opacity="0.6"/>
<circle r="50" fill="#010103"/>
<path d="M-150 0 A150 34 0 0 0 150 0" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.9"/>
</g>
<circle cx="880" cy="560" r="150" fill="url(#planet)"/>
<circle cx="880" cy="560" r="150" fill="url(#terminator)"/>
<path d="M740 110 L900 110 L760 470 L740 470 Z" fill="#ffffff" opacity="0.03"/>
</g>`;

const windowFrame = `<rect x="740" y="110" width="820" height="360" rx="44" fill="none" stroke="#283152" stroke-width="14"/>
<rect x="747" y="117" width="806" height="346" rx="38" fill="none" stroke="#3b4775" stroke-width="2" opacity="0.7"/>
<rect x="1008" y="110" width="10" height="360" fill="#283152"/>
<rect x="1282" y="110" width="10" height="360" fill="#283152"/>
<rect x="720" y="478" width="860" height="14" rx="6" fill="#1e2644"/>`;

// 吊燈：暖色光錐
const lamp = x => `<line x1="${x}" y1="56" x2="${x}" y2="150" stroke="#2a3150" stroke-width="3"/>
<path d="M${x - 70} 420 L${x - 22} 176 L${x + 22} 176 L${x + 70} 420 Z" fill="url(#cone)" class="lamp"/>
<path d="M${x - 34} 176 L${x + 34} 176 L${x + 22} 150 L${x - 22} 150 Z" fill="#c98f4e"/>
<ellipse cx="${x}" cy="178" rx="14" ry="4" fill="#ffe9c4"/>`;

// 書架、渾天儀
const books = [[150, 58, '#2f7f78'], [166, 66, '#c98f4e'], [184, 52, '#e2d4b6'], [200, 70, '#5b3c86'], [218, 60, '#39435d'],
  [252, 54, '#c98f4e'], [268, 64, '#2f7f78'], [286, 48, '#e2d4b6']]
  .map(([x, h, c]) => `<rect x="${x}" y="${330 - h}" width="14" height="${h}" rx="2" fill="${c}" opacity="0.75"/>`).join('');
const shelf = `<rect x="140" y="330" width="500" height="10" rx="3" fill="#4a3426"/>${books}
<g transform="translate(590 296)">${ARMILLARY}</g>`;

// 工作桌與三台螢幕：命盤環、程式碼、星座連線
const codeLines = [[0, 110], [12, 70], [12, 96], [24, 54], [12, 120], [0, 80], [12, 64], [0, 100]]
  .map(([dx, w], i) => `<rect x="${351 + dx}" y="${516 + i * 12}" width="${w}" height="4" rx="2" fill="${i % 3 === 1 ? '#5cc0b4' : '#e9dcc0'}" opacity="0.5"/>`).join('');
const constellation = `<path d="M556 600 L582 560 L610 576 L640 540 L654 590" fill="none" stroke="#e9dcc0" stroke-width="1.2" opacity="0.5"/>` +
  [[556, 600], [582, 560], [610, 576], [640, 540], [654, 590]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f3e8d2"/>`).join('');
const desk = `<ellipse cx="410" cy="560" rx="300" ry="110" fill="url(#screenGlow)"/>
<rect x="160" y="520" width="150" height="104" rx="8" fill="#161b30"/><rect x="166" y="526" width="138" height="92" rx="4" fill="#0f2830"/>
<g transform="translate(235 572)">${CHART_RING}</g>
<rect x="228" y="624" width="14" height="16" fill="#222842"/>
<rect x="335" y="500" width="180" height="124" rx="8" fill="#161b30"/><rect x="341" y="506" width="168" height="112" rx="4" fill="#10202c"/>
${codeLines}<rect class="cursor" x="415" y="600" width="7" height="9" fill="#5cc0b4"/>
<rect x="418" y="624" width="14" height="16" fill="#222842"/>
<rect x="540" y="520" width="130" height="104" rx="8" fill="#161b30"/><rect x="546" y="526" width="118" height="92" rx="4" fill="#141d33"/>
${constellation}
<rect x="598" y="624" width="14" height="16" fill="#222842"/>
<rect x="110" y="640" width="590" height="18" rx="6" fill="#5a3f2c"/>
<rect x="110" y="656" width="590" height="10" fill="#3e2b1f"/>
<rect x="134" y="666" width="12" height="134" fill="#262c48"/>
<rect x="560" y="666" width="130" height="134" rx="4" fill="#232a47"/>
<rect x="572" y="700" width="106" height="3" rx="1.5" fill="#3a4470"/><rect x="572" y="750" width="106" height="3" rx="1.5" fill="#3a4470"/>
<g transform="translate(682 640)"><rect x="-9" y="-20" width="18" height="20" rx="3" fill="#e9dcc0"/><path d="M9 -15 Q16 -12 9 -6" fill="none" stroke="#e9dcc0" stroke-width="2.4"/></g>`;

// 椅子
const chair = `<g transform="translate(430 -20)">
<rect x="-38" y="668" width="76" height="68" rx="16" fill="#283152"/>
<ellipse cx="0" cy="742" rx="52" ry="12" fill="#232b48"/>
<rect x="-4" y="752" width="8" height="46" fill="#1c2340"/>
<path d="M0 798 L-44 812 M0 798 L44 812 M0 798 L-16 818 M0 798 L16 818" stroke="#1c2340" stroke-width="6" stroke-linecap="round"/>
</g>`;

// 盆栽（左邊地上）
const plant = `<g transform="translate(64 800)">
${PLANT}
</g>`;

// 右邊：落地燈、地毯、坐墊、小橘橘、玩具星球
const corner = `<g transform="translate(1530 0)">
<ellipse cx="0" cy="600" rx="120" ry="150" fill="url(#warmGlow)" class="lamp"/>
<line x1="0" y1="600" x2="0" y2="798" stroke="#2a3150" stroke-width="5"/>
<ellipse cx="0" cy="800" rx="24" ry="5" fill="#2a3150"/>
<path d="M-30 600 L30 600 L20 560 L-20 560 Z" fill="#e2d4b6" opacity="0.9"/>
</g>
<ellipse cx="1390" cy="862" rx="180" ry="34" fill="#151d40" opacity="0.9"/>
<ellipse cx="1390" cy="862" rx="140" ry="24" fill="none" stroke="#24306a" stroke-width="2"/>
<ellipse cx="1400" cy="834" rx="88" ry="36" fill="url(#cushion)"/>
<ellipse cx="1388" cy="820" rx="54" ry="12" fill="#5fb3b0" opacity="0.25"/>
<g transform="translate(1400 808) scale(1.35)">${kitten()}</g>
<g transform="translate(1262 850)">${TOY_PLANET}</g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice">
<defs>${SHARED_DEFS}${OFFICE_DEFS}
</defs>
<style>${KITTEN_CSS}${OFFICE_CSS}
</style>
<rect width="${W}" height="${H}" fill="url(#wall)"/>
<rect width="${W}" height="56" fill="#0a0d1d"/>
<rect y="56" width="${W}" height="3" fill="#2a3358"/>
<ellipse cx="900" cy="64" rx="22" ry="4" fill="#ffe9c4" opacity="0.45"/><ellipse cx="1300" cy="64" rx="22" ry="4" fill="#ffe9c4" opacity="0.45"/>
<rect x="20" y="59" width="16" height="741" fill="#161c36"/>
<rect x="700" y="59" width="16" height="741" fill="#161c36"/>
${view}
${windowFrame}
${shelf}
${lamp(250)}${lamp(520)}
${desk}
<rect y="800" width="${W}" height="${H - 800}" fill="url(#floor)"/>
<rect y="799" width="${W}" height="2" fill="#222b4c"/>
<rect y="870" width="${W}" height="1" fill="#1a2240" opacity="0.6"/><rect y="940" width="${W}" height="1" fill="#1a2240" opacity="0.6"/>
${chair}
${plant}
${corner}
<rect width="${W}" height="${H}" fill="url(#vig)"/>
</svg>`;
process.stdout.write(svg.replace(/\n+/g, '\n'));
