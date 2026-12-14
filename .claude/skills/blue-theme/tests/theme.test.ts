import { expect, mock, test } from 'claude-code/testing'
import { OFFICE, OFFICE_DESK, SPACE, SPACE_DESK } from '../hooks/scenes'

// 預設是太空；/custom-theme 切到辦公室會記住；off 會清掉主題
const run = (args: string) =>
  ({ command: 'custom-theme', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } }) as const

test('預設太空，指令可切換與關閉', async ($, on) => {
  mock.store(on)
  const scenes: string[] = []
  let cleared = 0
  on('command.register', () => ({ value: { command: 'custom-theme' } }))
  on('theme.set', (_, e) => {
    const b = e.backdrop
    scenes.push(b !== undefined && 'scene' in b && typeof b.scene === 'string' ? b.scene : 'none')
    return { value: { isDrawn: true, requestId: 't' } }
  })
  on('theme.clear', () => {
    cleared++
    return { value: { isDrawn: false, reason: 'cleared' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(scenes).toEqual(['space'])

  const office = await $.command.run(run('office'))
  expect(scenes.at(-1)).toBe('office')
  expect(String(JSON.stringify(office))).toContain('辦公室')
  // 記住選擇：下一次 session 開起來還是辦公室
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(scenes.at(-1)).toBe('office')

  await $.command.run(run('off'))
  expect(cleared).toBe(1)
  await $.command.run(run('space'))
  expect(scenes.at(-1)).toBe('space')
})

// 桌面版畫兩側版（對話欄蓋住中間），手機版畫全幅版
test('桌面版用兩側場景，手機版用全幅場景', async ($, on) => {
  const glass = { blur: 12, tint: '#090c1a', opacity: 0.55 }
  const cases = [
    ['desktop', 'space', SPACE_DESK],
    ['desktop', 'office', OFFICE_DESK],
    ['mobile', 'space', SPACE],
    ['mobile', 'office', OFFICE],
  ] as const
  for (const [surface, scene, source] of cases) {
    const ui = await $.ui.mount({
      plugin: 'blue-theme',
      surface,
      component: 'Backdrop',
      props: { scene, plugin: 'blue-theme', glass, overrideColorScheme: 'dark' },
    })
    const svg = await ui.find({ type: 'Svg' })
    expect(svg?.props.source).toBe(source)
    await ui.unmount()
  }
})
