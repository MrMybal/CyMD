import type { Env, MarkdownIt } from 'markdown-it'
import footnote from 'markdown-it-footnote'
import { tr } from '../../i18n'

export interface FootnoteEnvironment extends Env {
  docId?: string
  footnoteRanges?: Array<[number, number]>
  footnotes?: { refs?: Record<string, number> }
}

export function markdownFootnotes(md: MarkdownIt): void {
  const previousRules = new Set(md.block.ruler.getRules(''))
  md.use(footnote)
  md.inline.ruler.disable('footnote_inline')
  const definition = md.block.ruler.getRules('').find((rule) => !previousRules.has(rule))
  if (definition) {
    // Conserver les lignes des définitions avant que le plugin les déplace en bas.
    md.block.ruler.at('footnote_def', (state, start, end, silent) => {
      const matched = definition(state, start, end, silent)
      if (matched && !silent) (state.env as FootnoteEnvironment).footnoteRanges?.push([start, state.line])
      return matched
    }, { alt: ['paragraph', 'reference'] })
  }

  md.renderer.rules.footnote_caption = (tokens, index) => `[${Number(tokens[index].meta?.id) + 1}]`
  const renderBackref = md.renderer.rules.footnote_anchor!
  md.renderer.rules.footnote_anchor = (tokens, index, options, env, renderer) => {
    const label = md.utils.escapeHtml(tr("Revenir à l'appel de note"))
    return renderBackref(tokens, index, options, env, renderer).replace('<a ', `<a aria-label="${label}" `)
  }
}
