import katex from 'katex'
import type { MarkdownIt, StateBlock } from 'markdown-it'
import type { FencePlugin } from '../fences'

export function readInlineMath(text: string, start: number, end = text.length): { source: string; to: number } | null {
  if (text[start] !== '$' || /[\s$]/.test(text[start + 1] ?? ' ') || text[start - 1] === '$') return null
  if (text[start + 1] === '`') {
    const close = text.indexOf('`$', start + 2)
    if (close <= start + 2 || close + 2 > end) return null
    const source = text.slice(start + 2, close)
    return source.includes('\n') ? null : { source, to: close + 2 }
  }
  for (let cursor = start + 1; cursor < end; cursor++) {
    if (text[cursor] === '\n') return null
    if (text[cursor] === '\\') {
      if (text[cursor + 1] === '\n') return null
      cursor++
      continue
    }
    if (text[cursor] !== '$') continue
    if (/[\s$]/.test(text[cursor - 1]) || /[\d$]/.test(text[cursor + 1] ?? '')) return null
    return { source: text.slice(start + 1, cursor), to: cursor + 1 }
  }
  return null
}

export function mathMarkup(source: string, displayMode: boolean): string {
  // Le MathML natif garde l'export autonome, sans feuille ou police distante.
  return katex.renderToString(source, { displayMode, output: 'mathml', throwOnError: false })
}

export const mathFence: FencePlugin = {
  languages: ['math'],
  async render(source) {
    const block = document.createElement('div')
    block.className = 'cy-math-block'
    block.innerHTML = katex.renderToString(source, { displayMode: true, output: 'mathml' })
    return block
  },
}

function displayCloser(line: string): number {
  const end = line.trimEnd().length - 2
  if (end < 0 || line.slice(end, end + 2) !== '$$' || line[end - 1] === '$') return -1
  let escape = end
  while (line[escape - 1] === '\\') escape--
  return (end - escape) % 2 === 0 ? end : -1
}

function displayMath(state: StateBlock, first: number, end: number, silent: boolean): boolean {
  const lineText = (line: number) => state.src.slice(state.bMarks[line] + state.tShift[line], state.eMarks[line])
  const opening = lineText(first)
  if (!opening.startsWith('$$') || opening[2] === '$' || state.sCount[first] - state.blkIndent >= 4) return false

  const parts: string[] = []
  for (let line = first; line < end; line++) {
    if (state.sCount[line] < state.blkIndent && !state.isEmpty(line)) return false
    const text = line === first ? opening.slice(2) : lineText(line)
    const closing = displayCloser(text)
    if (closing < 0) {
      parts.push(text)
      continue
    }
    parts.push(text.slice(0, closing))
    const source = parts.join('\n').trim()
    if (!source) return false
    if (!silent) {
      const token = state.push('cy_math_display', 'div', 0)
      token.map = [first, line + 1]
      token.content = source
      state.line = line + 1
    }
    return true
  }
  return false
}

export function markdownMath(md: MarkdownIt): void {
  md.block.ruler.after('fence', 'cy_math_display', displayMath, { alt: ['paragraph', 'reference', 'blockquote', 'list'] })
  md.inline.ruler.before('escape', 'cy_math_inline', (state, silent) => {
    const math = readInlineMath(state.src, state.pos, state.posMax)
    if (!math) return false
    if (!silent) state.push('cy_math_inline', 'span', 0).content = math.source
    state.pos = math.to
    return true
  })
  md.renderer.rules.cy_math_inline = (tokens, index) => mathMarkup(tokens[index].content, false)
  md.renderer.rules.cy_math_display = (tokens, index, _options, _env, renderer) => {
    const token = tokens[index]
    return `<div class="cy-math-block"${renderer.renderAttrs(token)}>${mathMarkup(token.content, true)}</div>\n`
  }
}
