# blue-theme

Claude Code 的外觀主題 mod。**所有 repo 用同一個外觀**（Blue 2026-12-14，取代舊的「依 repo 分宇宙／海潮」）。

| 場景 | 桌面版（元素貼在訊息框左右兩側） | 手機 App（全幅） |
|---|---|---|
| `space`（預設） | 左邊：黑洞（訊息框旁）、帶環行星（上方）。右邊：太空船，小橘橘站在船頂跳 | 星星、星雲、帶環行星、黑洞，右上是太空船和小橘橘 |
| `office` | 上方一排觀景窗。左邊：書架、矮櫃上的渾天儀和盆栽。右邊：牆上螢幕的命盤環、落地燈、坐墊上的小橘橘 | 觀景窗、工作桌、書架，右邊小橘橘在坐墊上跳 |

- **點背景空白處**＝進出太空船（太空 ⇄ 辦公室）。點的是沒被介面蓋住的地方，只在桌面版與手機 App。
- `/custom-theme space｜office｜off`：手動切換或關閉。選擇存在本機，所有 repo 共用。
- 只有 Claude 桌面版與手機 App 會畫主題；terminal 不畫。
- 小橘橘是原創角色（橘色圓滾滾、頭上一根星星天線），不是 App 自己那隻會跳的吉祥物：那隻由 App 畫，主題動不到。

## 桌面版的版面（Blue 2026-12-14：「主題幾乎都被主視窗擋住了」）

桌面版的對話欄在中間、側欄在左邊，看得到的只有「側欄和訊息框之間」與「訊息框右邊」兩條空隙。所以桌面版另用一組場景：

- 根 `<svg>` 不設 viewBox，座標＝螢幕像素。每組元素用小 `<svg>` 釘住：左組在視窗寬 25% 處（側欄開著時左空隙的中間），右組貼右下角。背景星空自己用 viewBox 鋪滿。
- 視窗寬窄用 `@media` 縮放：1700 px 以上放大、1400 px 以下縮小、1180 px 以下收起左組；視窗矮於 700 px 收起上方的元素。
- **推估值（未在 App 實測）**：側欄約 280 px、訊息框約 768 px 寬。若實際上被擋住，改 `scripts/gen-desk.mjs` 裡 `pin()` 的位置與 `SIZE_CSS`。

## 改場景

- 手機版：`scripts/gen-space.mjs`、`scripts/gen-office.mjs`；桌面版：`scripts/gen-desk.mjs`。共用零件：`scripts/parts.mjs`（星點、小橘橘）、`scripts/space-parts.mjs`、`scripts/office-parts.mjs`。
- 改完在這個資料夾執行 `node scripts/build-scenes.mjs` 重建 `hooks/scenes.ts`（四個場景）。
- 驗證：`claude plugin validate .`、`claude plugin test .`。
- `hooks/make-colors.js` 是 Claude Code 附的配色工具，原樣複製，不要手改。

**正本在 `Blue_Astral_Nexus_Engine/.claude/skills/blue-theme/`**，其他 repo（APP、INDIGO、aethnous-web、redstar、stardust）是同樣的副本；改了要六個 repo 一起更新。
