import { expect, test } from 'claude-code/testing'
import { appUrl, partsOf, webLinks } from './hooks/register'

const message = (id: string, text: string) =>
  ({
    plugin: 'clickable-next-steps',
    surface: 'desktop',
    component: 'AssistantMessage',
    requestId: id,
    props: { text, isFirstOfReply: true },
  }) as const

const WA = 'https://api.whatsapp.com/send/?text=Hey%20Sam'

test('finds web links, leaves artifacts and over-long links to the app', () => {
  expect(webLinks(`[a](${WA}) [b](https://example.com/x) [c](https://claude.ai/artifact/abc) [d](docs/a.md) [e](https://e.com/${'x'.repeat(2048)})`)).toEqual([WA, 'https://example.com/x'])
})

test('WhatsApp links open in the app, others stay as they are', () => {
  expect(appUrl(WA)).toBe('whatsapp://send?text=Hey%20Sam')
  expect(appUrl('https://example.com/x')).toBe('https://example.com/x')
})

test('code blocks and file links stay with the app, in one piece', () => {
  const parts = partsOf(`Intro [x](https://example.com).\n\n\`\`\`bash\nls\n\nls\n\`\`\`\n\nMiddle.\n\n[a.md](docs/a.md)\n\n**Next:** [Open chat](${WA})`)
  expect(parts.before).toBe('Intro [x](https://example.com).')
  expect(parts.app).toBe('```bash\nls\n\nls\n```\n\nMiddle.\n\n[a.md](docs/a.md)')
  expect(parts.after).toBe(`**Next:** [Open chat](${WA})`)
})

test('on a Mac a click on a WhatsApp link opens the WhatsApp app', async ($, on) => {
  const ran: string[][] = []
  on('session.info', () => ({ value: { platform: 'macos', isHosted: false } }) as never)
  on('process.run', ($, e) => {
    ran.push([...(e as unknown as { argv: string[] }).argv])
    return { value: { exitCode: 0, stdout: '', stderr: '' } } as never
  })
  const ui = await $.ui.mount(message('c1', `Done.\n\n**Next:** [Open chat](${WA})`))
  const md = await ui.find({ type: 'Markdown', text: /Open chat/ })
  expect(md).toBeDefined()
  await ui.press({ key: 'clickable-before-c1', link: { href: WA } } as never)
  expect(ran).toEqual([['open', 'whatsapp://send?text=Hey%20Sam']])
  await ui.unmount()
})

test('a reply another mod drew is left alone', async ($, on) => {
  on('session.info', () => ({ value: { platform: 'macos', isHosted: false } }) as never)
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>drawn by the layout</Text>
  })
  const ui = await $.ui.mount(message('c2', `[Open chat](${WA})`))
  expect(await ui.find({ type: 'Text', text: /drawn by the layout/ })).toBeDefined()
  expect(await ui.find({ type: 'Markdown', text: /Open chat/ })).toBeUndefined()
  await ui.unmount()
})

test('off the Mac, and with no web link, the app draws the reply', async ($, on) => {
  on('session.info', () => ({ value: { platform: 'linux', isHosted: true } }) as never)
  const ui = await $.ui.mount(message('c3', `[Open chat](${WA})`))
  expect(await ui.find({ type: 'Markdown', text: /Open chat/ })).toBeUndefined()
  await ui.unmount()
})
