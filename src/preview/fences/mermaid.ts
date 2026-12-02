import { svgFence } from './svg'

let engine: Promise<typeof import('mermaid')['default']> | undefined
let nextId = 0

export const mermaidPlugin = svgFence(['mermaid'], 'Diagramme Mermaid', async (source) => {
  const mermaid = await (engine ??= import('mermaid').then(({ default: mermaid }) => {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true })
    return mermaid
  }))

  const container = document.createElement('div')
  container.style.position = 'fixed'
  container.style.visibility = 'hidden'
  document.body.append(container)
  try {
    const { svg } = await mermaid.render(`cymd-mermaid-${++nextId}`, source, container)
    return svg
  } finally {
    container.remove()
  }
})
