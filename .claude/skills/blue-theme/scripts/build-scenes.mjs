// 重新產生 hooks/scenes.ts：node scripts/build-scenes.mjs（在 blue-theme 資料夾裡執行）
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
const run = (f, ...args) => execFileSync(process.execPath, [new URL(f, import.meta.url).pathname, ...args]).toString()
writeFileSync(new URL('../hooks/scenes.ts', import.meta.url),
  '// 由 scripts/build-scenes.mjs 產生，不要手改\n' +
  '// 手機版：全幅場景\n' +
  `export const SPACE = ${JSON.stringify(run('./gen-space.mjs'))}\n` +
  `export const OFFICE = ${JSON.stringify(run('./gen-office.mjs'))}\n` +
  '// 桌面版：元素貼在訊息框左右兩側\n' +
  `export const SPACE_DESK = ${JSON.stringify(run('./gen-desk.mjs', 'space'))}\n` +
  `export const OFFICE_DESK = ${JSON.stringify(run('./gen-desk.mjs', 'office'))}\n`)
