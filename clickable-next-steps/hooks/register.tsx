import type { EngineInterface, Register, RenderInput } from 'claude-code'

// Opens the links in Claude's replies where they belong, on a Mac: a WhatsApp
// link in the WhatsApp app with the draft typed in, any other web link in the
// default browser. Without this the desktop app opens every web link in its
// own side panel. It changes nothing else about how a reply looks.
//
// Works on its own. With answer-heading (the answer layout) installed, replies
// that mod draws are left to it, since it opens its own links the same way.

const WEB_LINK = /\]\((https:\/\/[^)\s]+)\)/g

// Claude artifacts (boards, pages) keep working inside the app.
const STAYS_IN_APP = /^https:\/\/claude\.ai\/(?:code\/)?artifact\//

// The app takes link addresses of at most 2,048 characters from a mod, 256 to
// a drawing, and 100,000 characters of text. Anything beyond is left to the app.
export function webLinks(text: string): string[] {
  const all = [...text.matchAll(WEB_LINK)].map(m => m[1] ?? '')
  return [...new Set(all)].filter(l => l !== '' && l.length <= 2048 && !STAYS_IN_APP.test(l)).slice(0, 256)
}

export function appUrl(href: string): string {
  const m = /^https:\/\/api\.whatsapp\.com\/send\/?\?(.*)$/.exec(href)
  return m ? 'whatsapp://send?' + m[1] : href
}

const FENCE = /^[ \t>]*(`{3,}|~{3,})/

// The reply's paragraphs: split at blank lines, a code block kept whole.
export function blocksOf(text: string): string[] {
  const blocks: string[] = []
  let current: string[] = []
  let fence: string | null = null
  for (const line of text.split('\n')) {
    const mark = FENCE.exec(line)?.[1]
    if (fence !== null) {
      if (mark && mark[0] === fence[0] && mark.length >= fence.length) fence = null
    } else if (mark) {
      fence = mark
    } else if (line.trim() === '') {
      if (current.length > 0) blocks.push(current.join('\n'))
      current = []
      continue
    }
    current.push(line)
  }
  if (current.length > 0) blocks.push(current.join('\n'))
  return blocks
}

// What only the app can draw in full: a code block (its Run and copy buttons)
// and a link to a file or a place inside Claude.
const APP_LINK = /\]\((?!https?:\/\/)[^)]+\)/
const needsApp = (block: string) => APP_LINK.test(block) || block.split('\n').some(l => FENCE.test(l))

export type Parts = { before: string; app: string; after: string }

// The app draws one piece of a reply, so it gets the stretch from the first to
// the last paragraph that needs it, and the mod draws what is around it.
export function partsOf(text: string): Parts {
  const blocks = blocksOf(text)
  const first = blocks.findIndex(needsApp)
  if (first === -1) return { before: text, app: '', after: '' }
  let last = first
  blocks.forEach((b, i) => {
    if (needsApp(b)) last = i
  })
  const join = (some: string[]) => some.join('\n\n')
  return { before: join(blocks.slice(0, first)), app: join(blocks.slice(first, last + 1)), after: join(blocks.slice(last + 1)) }
}

// Link addresses written apart from their text ("[1]: https://...") must stay together with it.
const REFERENCE = /^[ \t]*\[[^\]]+\]:[ \t]/m

async function open($: EngineInterface, href: string) {
  try {
    const { exitCode, stderr } = await $.process.run(['open', appUrl(href)])
    if (exitCode !== 0) $.ui.toast(`Could not open: ${stderr.trim()}`)
  } catch (err) {
    $.ui.toast(`Could not open: ${String(err)}`)
  }
}

async function isOnMac($: EngineInterface): Promise<boolean> {
  try {
    const info = await $.session.info()
    return info.platform === 'macos' && info.isHosted !== true
  } catch {
    return false // No session info: the app opens links as usual.
  }
}

function drawParts($: EngineInterface, e: RenderInput, parts: Parts, app: unknown) {
  const { Box, Markdown } = $.ui.resolve(e)
  const md = (text: string, name: string) => (
    <Markdown
      key={`clickable-${name}-${e.requestId}`}
      text={text}
      pressableLinks={webLinks(text)}
      onLinkPress={link => open($, link.href)}
    />
  )
  return (
    <Box flexDirection="column" rowGap="sm">
      {parts.before !== '' && md(parts.before, 'before')}
      {app as never}
      {parts.after !== '' && md(parts.after, 'after')}
    </Box>
  )
}

export const register: Register = on => {
  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const below = await next(e)
    const text = e.props.text
    // Another mod drew, folded or hid this reply: leave it as it is.
    if ((below as { type?: unknown } | null)?.type !== 'engine') return below
    if (e.surface !== 'desktop' || e.props.isSummary || text.length > 90000 || REFERENCE.test(text)) return below
    const parts = partsOf(text)
    if (webLinks(parts.before + '\n\n' + parts.after).length === 0) return below
    if (!(await isOnMac($))) return below
    const app =
      parts.app === ''
        ? null
        : await next({
            ...e,
            props: { ...e.props, text: parts.app, isFirstOfReply: e.props.isFirstOfReply && parts.before === '' },
          })
    return drawParts($, e, parts, app)
  })
}
