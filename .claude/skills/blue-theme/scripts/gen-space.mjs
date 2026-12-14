// 手機版太空場景（全幅）：星點、一片星雲、帶環行星、黑洞、太空船（小橘橘站在船頂）
// 右側一定看得到（xMaxYMid slice），所以太空船放右上，手機直立也看得到
// 桌面版改用 gen-desk.mjs：元素貼在訊息框左右兩側
import { W, H, rng, stars, glint, SHARED_DEFS, KITTEN_CSS } from './parts.mjs';
import { BLACK_HOLE, RINGED_PLANET, MOON, SHIP_WITH_KITTEN, SPACE_DEFS, SPACE_CSS, NEBULA } from './space-parts.mjs';

const rnd = rng(20261214);

const blackHole = `<g transform="translate(330 300) rotate(-14)">
${BLACK_HOLE}
</g>`;

const planet = `<g transform="translate(250 790)">
${RINGED_PLANET}
</g>
<g transform="translate(450 680)">${MOON}</g>`;

// 遠方小衛星
const farMoon = `<g transform="translate(1010 140)"><circle r="8" fill="#cfd5e2" opacity="0.8"/><circle cx="3" cy="-2" r="7.5" fill="#080b18" opacity="0.85"/></g>`;

const ship = `<g transform="translate(1335 390) scale(0.95)"><g class="bob">
${SHIP_WITH_KITTEN}
</g></g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice">
<defs>${SHARED_DEFS}${SPACE_DEFS}
</defs>
<style>${KITTEN_CSS}${SPACE_CSS}
</style>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${NEBULA}
${stars(rnd, 300, [0, 0, W, H])}
${glint(150, 120, 9)}${glint(1480, 110, 8)}${glint(860, 620, 7)}${glint(1530, 720, 9)}${glint(700, 90, 6)}
${farMoon}
${blackHole}
${planet}
${ship}
<rect width="${W}" height="${H}" fill="url(#vig)"/>
</svg>`;
process.stdout.write(svg.replace(/\n+/g, '\n'));
