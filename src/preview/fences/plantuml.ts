import { loadGraphviz } from './graphviz'
import { svgFence } from './svg'

type Reject = (message: string) => void
type PlantUmlHost = typeof globalThis & {
  PLANTUML_VIZ: { instance: typeof loadGraphviz }
  PLANTUML_STDLIB_LOADER: (file: string, done: () => void, reject: Reject) => void
  PLANTUML_FILE_LOADER: (file: string, from: string | null, done: (id: string, text: string) => void, reject: Reject) => void
}

const bundles = new Map<string, () => Promise<unknown>>([
  ['themes.js', () => import('@plantuml/core/themes.js')],
  ['emoji.js', () => import('@plantuml/core/emoji.js')],
  ['openiconic.js', () => import('@plantuml/core/openiconic.js')],
])

let engine: Promise<typeof import('@plantuml/core')> | undefined

function loadPlantUml() {
  const host = globalThis as PlantUmlHost
  host.PLANTUML_VIZ = { instance: loadGraphviz }
  host.PLANTUML_STDLIB_LOADER = (file, done, reject) => {
    const load = bundles.get(file)
    if (load) void load().then(done, () => reject(`Cannot load ${file}`))
    else reject(`PlantUML bundle is not packaged: ${file}`)
  }
  host.PLANTUML_FILE_LOADER = (_file, _from, _done, reject) => reject('External PlantUML includes are unavailable')
  return import('@plantuml/core')
}

export const plantumlPlugin = svgFence(['plantuml'], 'Diagramme PlantUML', async (source) => {
  const { renderToString } = await (engine ??= loadPlantUml())
  const text = source.trim()
  const start = /^\s*@start([a-z]+)\b/im.exec(text)
  const lines = text.split('\n')
  if (!start) lines.unshift('@startuml')
  if (!/^\s*@end[a-z]+\b/im.test(text)) lines.push(`@end${start?.[1] ?? 'uml'}`)
  return new Promise<string>((resolve, reject) => renderToString(lines, resolve, (message) => reject(new Error(message))))
})
