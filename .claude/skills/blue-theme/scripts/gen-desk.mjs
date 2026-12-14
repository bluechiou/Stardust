// 桌面版場景（Blue 2026-12-14：「主題幾乎都被主視窗擋住了…請把元素放在訊息框的左右邊」）
// 用法：node scripts/gen-desk.mjs space｜office
//
// 桌面版的對話欄在正中間，左邊是側欄，所以看得到的地方只有「側欄和對話欄之間」與「對話欄右邊」兩條。
// 根 <svg> 不設 viewBox，座標＝螢幕像素；每一組元素用一個小 <svg> 釘在角落或某個百分比位置，
// 視窗變大變小都貼在原處。背景星空用自己的 viewBox 鋪滿。
// 假設（未驗證）：側欄約 280 px 開著、訊息框約 768 px 寬、置中。左組放在 25% 的位置
// ＝側欄開著時左空隙的中間；右組貼右下角。視窗寬度不同時用 @media 放大縮小。
import { rng, stars, glint, kitten, SHARED_DEFS, KITTEN_CSS } from './parts.mjs';
import { BLACK_HOLE, RINGED_PLANET, MOON, SHIP_BODY, SPACE_DEFS, SPACE_CSS, NEBULA } from './space-parts.mjs';
import { ARMILLARY, CHART_RING, PLANT, TOY_PLANET, OFFICE_DEFS, OFFICE_CSS } from './office-parts.mjs';

const which = process.argv[2];
if (which !== 'space' && which !== 'office') {
  process.stderr.write('用法：node scripts/gen-desk.mjs space|office\n');
  process.exit(1);
}

// 釘點：x、y 可以是百分比（相對整個視窗）或像素。裡面的 (0,0) 就是釘點，縮放也以它為中心
const pin = (x, y, cls, body) =>
  `<svg x="${x}" y="${y}" width="1" height="1" overflow="visible"><g class="${cls}">${body}</g></svg>`;

// 視窗寬度不同時，兩側元素跟著縮放；太窄就收起左邊與上方的
const SIZE_CSS = `
.g{transform:scale(1)}
@media (min-width:1700px){.g{transform:scale(1.2)}}
@media (min-width:2100px){.g{transform:scale(1.45)}}
@media (max-width:1399px){.g{transform:scale(0.7)}}
@media (max-width:1179px){.g{transform:scale(0.55)}.left{display:none}}
@media (max-height:700px){.top{display:none}}`;

const vignette = `<rect width="100%" height="100%" fill="url(#vig)"/>`;

function space() {
  const rnd = rng(20261216);
  const sky = `<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<rect width="1600" height="1000" fill="url(#sky)"/>
${NEBULA}
<ellipse class="neb" cx="1460" cy="720" rx="260" ry="160" fill="url(#nebT)"/>
<ellipse class="neb" cx="380" cy="820" rx="240" ry="140" fill="url(#nebV)"/>
${stars(rnd, 280, [0, 0, 1600, 1000])}
${glint(150, 120, 9)}${glint(1480, 110, 8)}${glint(860, 620, 7)}${glint(1530, 560, 8)}${glint(420, 520, 6)}
</svg>`;

  // 左上：帶環行星和一顆小衛星
  const leftTop = `<g transform="scale(0.42)">${RINGED_PLANET}</g>
<g transform="translate(64 -82) scale(0.7)">${MOON}</g>`;
  // 左下（訊息框左邊）：黑洞
  const leftBottom = `<g transform="translate(0 -122) rotate(-14) scale(0.5)">${BLACK_HOLE}</g>`;
  // 右上：遠方的小衛星
  const rightTop = `<g transform="translate(-92 0)"><circle r="8" fill="#cfd5e2" opacity="0.8"/><circle cx="3" cy="-2" r="7.5" fill="#080b18" opacity="0.85"/></g>`;
  // 右下（訊息框右邊）：太空船，小橘橘站在船頂
  const rightBottom = `<g class="bob"><g transform="translate(-116 -96) scale(0.42)">${SHIP_BODY}</g>
<g transform="translate(-112 -114) scale(1.1)">${kitten()}</g></g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<defs>${SHARED_DEFS}${SPACE_DEFS}
</defs>
<style>${KITTEN_CSS}${SPACE_CSS}${SIZE_CSS}
</style>
${sky}
${pin('25%', '210', 'g left top', leftTop)}
${pin('25%', '100%', 'g left', leftBottom)}
${pin('100%', '170', 'g top', rightTop)}
${pin('100%', '100%', 'g', rightBottom)}
${vignette}
</svg>`;
}

function office() {
  const rnd = rng(20261217);
  const FLOOR = 70; // 地板高度（像素，從視窗底部算）

  // 牆面鋪滿；上方一整排觀景窗，窗外是星空
  const wall = `<rect width="100%" height="100%" fill="url(#wall)"/>
<rect width="100%" height="40" fill="#0a0d1d"/>
<rect y="40" width="100%" height="3" fill="#2a3358"/>`;
  const view = `<svg y="56" width="100%" height="240" viewBox="0 0 1600 240" preserveAspectRatio="xMidYMid slice">
<rect width="1600" height="240" fill="url(#space)"/>
<g class="neb"><ellipse cx="420" cy="110" rx="300" ry="110" fill="url(#nebV)"/><ellipse cx="1380" cy="140" rx="240" ry="90" fill="url(#nebT)"/></g>
${stars(rnd, 120, [0, 0, 1600, 240], { maxR: 1.3 })}
</svg>`;
  // 窗外的小黑洞（左空隙）與行星（右空隙）
  const winBlackHole = `<g transform="rotate(-14) scale(0.3)">
<circle r="150" fill="url(#bhHalo)"/>
<ellipse rx="150" ry="34" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.8"/>
<circle r="57" fill="none" stroke="#ffe2b0" stroke-width="7" opacity="0.6"/>
<circle r="50" fill="#010103"/>
<path d="M-150 0 A150 34 0 0 0 150 0" fill="none" stroke="url(#disk)" stroke-width="16" opacity="0.9"/>
</g>`;
  const winPlanet = `<circle r="70" fill="url(#planet)"/><circle r="70" fill="url(#terminator)"/>`;
  const frame = `<rect y="56" width="100%" height="240" fill="none" stroke="#283152" stroke-width="12"/>
<rect x="12.5%" y="56" width="8" height="240" fill="#283152"/><rect x="37.5%" y="56" width="8" height="240" fill="#283152"/>
<rect x="62.5%" y="56" width="8" height="240" fill="#283152"/><rect x="87.5%" y="56" width="8" height="240" fill="#283152"/>
<rect y="296" width="100%" height="12" fill="#1e2644"/>`;
  const floor = `<rect y="${-FLOOR}" width="100%" height="${FLOOR}" fill="url(#floor)"/>
<rect y="${-FLOOR - 1}" width="100%" height="2" fill="#222b4c"/>
<rect y="${-FLOOR + 34}" width="100%" height="1" fill="#1a2240" opacity="0.6"/>`;

  // 左邊牆上：一層書架（書＋相框裡的星圖）
  const books = [[-70, 46, '#2f7f78'], [-56, 54, '#c98f4e'], [-42, 40, '#e2d4b6'], [-28, 58, '#5b3c86'], [-14, 48, '#39435d']]
    .map(([x, h, c]) => `<rect x="${x}" y="${-h}" width="12" height="${h}" rx="2" fill="${c}" opacity="0.75"/>`).join('');
  const leftShelf = `<g><rect x="-84" y="0" width="168" height="8" rx="3" fill="#4a3426"/>${books}
<rect x="18" y="-50" width="58" height="50" rx="3" fill="#161b30" stroke="#c98f4e" stroke-width="2"/>
<path d="M28 -14 L40 -34 L52 -24 L66 -40" fill="none" stroke="#e9dcc0" stroke-width="1" opacity="0.6"/>
<circle cx="28" cy="-14" r="2" fill="#f3e8d2"/><circle cx="40" cy="-34" r="2" fill="#f3e8d2"/><circle cx="52" cy="-24" r="2" fill="#f3e8d2"/><circle cx="66" cy="-40" r="2" fill="#f3e8d2"/></g>`;
  // 左下（訊息框左邊）：矮櫃，上面有渾天儀和小盆栽
  const leftBottom = `<g transform="translate(0 ${-FLOOR})">
<ellipse cx="0" cy="-60" rx="110" ry="80" fill="url(#warmGlow)" class="lamp"/>
<rect x="-80" y="-78" width="160" height="78" rx="6" fill="#232a47"/>
<rect x="-80" y="-82" width="160" height="10" rx="4" fill="#5a3f2c"/>
<rect x="-68" y="-56" width="64" height="3" rx="1.5" fill="#3a4470"/><rect x="4" y="-56" width="64" height="3" rx="1.5" fill="#3a4470"/>
<g transform="translate(38 -116)">${ARMILLARY}</g>
<g transform="translate(-44 -82) scale(0.4)">${PLANT}</g>
</g>`;
  // 右邊牆上：一面螢幕，命盤環慢慢轉
  const codeLines = [[0, 60], [8, 40], [8, 52], [0, 34], [8, 58]]
    .map(([dx, w], i) => `<rect x="${-46 + dx}" y="${-30 + i * 10}" width="${w}" height="3" rx="1.5" fill="${i % 3 === 1 ? '#5cc0b4' : '#e9dcc0'}" opacity="0.5"/>`).join('');
  const rightScreen = `<g transform="translate(-100 0)">
<ellipse rx="120" ry="80" fill="url(#screenGlow)"/>
<rect x="-76" y="-52" width="152" height="104" rx="8" fill="#161b30"/><rect x="-70" y="-46" width="140" height="92" rx="4" fill="#0f2830"/>
<g transform="translate(36 0) scale(0.95)">${CHART_RING}</g>
${codeLines}<rect class="cursor" x="-46" y="22" width="6" height="8" fill="#5cc0b4"/>
</g>`;
  // 右下（訊息框右邊）：落地燈、地毯、坐墊上的小橘橘、玩具星球
  const rightBottom = `<g transform="translate(0 ${-FLOOR})">
<ellipse cx="-30" cy="-150" rx="90" ry="120" fill="url(#warmGlow)" class="lamp"/>
<line x1="-30" y1="-150" x2="-30" y2="0" stroke="#2a3150" stroke-width="4"/>
<ellipse cx="-30" cy="0" rx="18" ry="4" fill="#2a3150"/>
<path d="M-52 -150 L-8 -150 L-16 -180 L-44 -180 Z" fill="#e2d4b6" opacity="0.9"/>
<ellipse cx="-112" cy="20" rx="104" ry="20" fill="#151d40" opacity="0.9"/>
<ellipse cx="-112" cy="20" rx="80" ry="13" fill="none" stroke="#24306a" stroke-width="2"/>
<ellipse cx="-110" cy="2" rx="60" ry="24" fill="url(#cushion)"/>
<ellipse cx="-118" cy="-8" rx="36" ry="8" fill="#5fb3b0" opacity="0.25"/>
<g transform="translate(-110 -12) scale(1.15)">${kitten()}</g>
<g transform="translate(-190 14) scale(0.7)">${TOY_PLANET}</g>
</g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<defs>${SHARED_DEFS}${OFFICE_DEFS}
</defs>
<style>${KITTEN_CSS}${OFFICE_CSS}${SIZE_CSS}
</style>
${wall}
${view}
${pin('25%', '176', 'g left top', winBlackHole)}
<svg y="56" width="100%" height="240">${pin('100%', '150', 'g top', `<g transform="translate(-96 0)">${winPlanet}</g>`)}</svg>
${frame}
${pin('25%', '420', 'g left top', leftShelf)}
${pin('100%', '420', 'g top', rightScreen)}
<svg y="100%" width="100%" height="1" overflow="visible">${floor}</svg>
${pin('25%', '100%', 'g left', leftBottom)}
${pin('100%', '100%', 'g', rightBottom)}
${vignette}
</svg>`;
}

const svg = which === 'space' ? space() : office();
process.stdout.write(svg.replace(/\n+/g, '\n'));
