import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { OFFICE, OFFICE_DESK, SPACE, SPACE_DESK } from './scenes'

/* 所有 repo 同一個外觀（Blue 2026-12-14）：太空（小橘橘站在太空船上）或船內的辦公室。
   點一下背景空白處＝進出太空船；/custom-theme 也可以切換或關閉。選擇存在本機，每個 repo 共用。
   桌面版的對話欄會蓋住中間，所以桌面版用另一組場景：元素貼在訊息框左右兩側（Blue 2026-12-14） */
type Scene = 'space' | 'office'
type Choice = Scene | 'off'
const KEY = 'look'
const NAMES: Record<Choice, string> = { space: '太空（小橘橘在船上）', office: '太空船裡的辦公室', off: '關閉' }

/* 墨夜藍底、暖米色字，配色取自場景本身：銅色、銅綠、星雲紫 */
const palette = makeColors({
  label: 'Starship Office',
  only: 'dark',
  roles: { accent: '#5cc0b4', danger: '#e3655b', success: '#79c98b', warning: '#e9a65a', pro: '#a88cf2' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#090c1a',
        'surface-1': '#0f1324',
        'surface-2': '#141a2f',
        'surface-3': '#181f37',
        'text-primary': '#f2ead9',
        'text-secondary': '#cdc3ad',
        'text-muted': '#a69d89',
      },
    },
  },
})

const lookOf = (scene: Scene): ThemeSetArgs => ({
  colors: palette.theme,
  overrideColorScheme: 'dark',
  backdrop: { scene, glass: { blur: 12, tint: '#090c1a', opacity: 0.55 } },
})

async function current($: EngineInterface): Promise<Choice> {
  const saved = await $.store.get(KEY)
  return saved === 'office' || saved === 'off' ? saved : 'space'
}

async function apply($: EngineInterface, choice: Choice) {
  if (choice === 'off') {
    await $.theme.clear()
    return { isDrawn: false, reason: '已關閉' }
  }
  const unpainted = palette.problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) $.ui.toast(unpainted)
  return await $.theme.set(lookOf(choice))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'custom-theme',
      description: '外觀：space 太空／office 船內辦公室／off 關閉',
    })
    const choice = await current($)
    const set = await apply($, choice)
    if (!set.isDrawn && choice !== 'off') $.ui.status(`主題未顯示：${set.reason}`)
    return next(e)
  })

  on('command.run', { command: 'custom-theme' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    if (arg === 'space' || arg === 'office' || arg === 'off') {
      await $.store.set(KEY, arg)
    } else if (arg !== '') {
      return { text: '用法：/custom-theme space｜office｜off' }
    }
    const now = await current($)
    const set = await apply($, now)
    return { text: `外觀：${NAMES[now]}，${set.isDrawn ? '已套用' : `沒有畫出來：${set.reason}`}` }
  })

  /* 點背景：在太空就進船裡，在船裡就出去 */
  on('ui.pointer', async ($, e, next) => {
    if (e.scene === 'space' || e.scene === 'office') {
      const to: Scene = e.scene === 'space' ? 'office' : 'space'
      await $.store.set(KEY, to)
      await apply($, to)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const scene = e.props.scene
    if (scene !== 'space' && scene !== 'office') return next(e)
    const { Svg } = $.ui.resolve(e)
    const desk = e.surface === 'desktop'
    return scene === 'space'
      ? <Svg source={desk ? SPACE_DESK : SPACE} alt="星空、星雲、帶環行星與黑洞，小橘橘站在太空船上跳" />
      : <Svg source={desk ? OFFICE_DESK : OFFICE} alt="太空船裡的辦公室，窗外是星空，小橘橘在坐墊上跳" />
  })
}
