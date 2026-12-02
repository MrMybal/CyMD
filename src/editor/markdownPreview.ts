import type { Text } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { getLanguage, type Language } from '../i18n'
import { renderLiveMarkdown, type LiveMarkdown } from '../preview/render'

const documents = new WeakMap<Text, { language: Language; markup: LiveMarkdown }>()

export function liveMarkdown(doc: Text): LiveMarkdown {
  const cached = documents.get(doc)
  const language = getLanguage()
  if (cached?.language === language) return cached.markup
  const markup = renderLiveMarkdown(doc.toString())
  documents.set(doc, { language, markup })
  return markup
}

export function followLiveFootnote(view: EditorView, id: string): boolean {
  const doc = view.state.doc
  const line = liveMarkdown(doc).anchors.get(id)
  if (line === undefined) return false
  const find = () => view.dom.querySelector(`[id="${id}"]`)
  const target = find()
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  } else {
    const at = line < 0 ? doc.length : doc.line(line + 1).from
    view.dispatch({ effects: EditorView.scrollIntoView(at, { y: 'start' }) })
    if (line < 0) requestAnimationFrame(() => find()?.scrollIntoView({ block: 'center' }))
  }
  return true
}
