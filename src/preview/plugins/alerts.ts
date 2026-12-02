import type { MarkdownIt } from 'markdown-it'
import { tr } from '../../i18n'

const titles: Record<string, string> = {
  note: 'Note',
  tip: 'Astuce',
  important: 'Important',
  warning: 'Avertissement',
  caution: 'Prudence',
}
const marker = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|$)/i

export function markdownAlerts(md: MarkdownIt): void {
  md.core.ruler.before('inline', 'cy_alerts', (state) => {
    const quotes: boolean[] = []
    const tokens = state.tokens
    for (let index = 0; index < tokens.length; index++) {
      const token = tokens[index]
      if (token.type === 'blockquote_close' && quotes.pop()) {
        token.type = 'cy_alert_close'
        token.tag = 'aside'
      }
      if (token.type !== 'blockquote_open') continue
      const paragraph = tokens[index + 1]
      const body = tokens[index + 2]
      const match = paragraph?.type === 'paragraph_open' && body?.type === 'inline' ? marker.exec(body.content) : null
      quotes.push(!!match)
      if (!match) continue

      const kind = match[1].toLowerCase()
      token.type = 'cy_alert_open'
      token.tag = 'aside'
      token.attrSet('class', `cy-alert cy-alert-${kind}`)
      body.content = body.content.slice(match[0].length)
      const title = new state.Token('cy_alert_title', 'div', 0)
      title.content = titles[kind]
      tokens.splice(index + 1, body.content ? 0 : 3, title)
    }
  })
  md.renderer.rules.cy_alert_title = (tokens, index) => {
    return `<div class="cy-alert-title">${md.utils.escapeHtml(tr(tokens[index].content))}</div>\n`
  }
}
