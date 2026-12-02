import { tr } from '../../i18n'
import { mathFence } from '../plugins/math'
import { graphvizPlugin } from './graphviz'
import { geojsonPlugin, topojsonPlugin } from './maps'
import { mermaidPlugin } from './mermaid'
import { plantumlPlugin } from './plantuml'
import { stlPlugin } from './stl'

export interface FencePlugin {
  languages: readonly string[]
  render(source: string, interactive: boolean): Promise<HTMLElement>
}

const plugins = new Map<string, FencePlugin>(
  [mermaidPlugin, mathFence, plantumlPlugin, graphvizPlugin, geojsonPlugin, topojsonPlugin, stlPlugin]
    .flatMap((plugin) => plugin.languages.map((language) => [language, plugin] as const)),
)
const languagePrefix = 'language-'

export function hasFencePlugin(info: string): boolean {
  const language = info.trim().split(/\s+/, 1)[0].toLowerCase()
  return plugins.has(language)
}

export async function hydrateFences(root: HTMLElement, interactive: boolean, onLayout?: () => void): Promise<void> {
  const blocks = root.querySelectorAll<HTMLElement>('pre > code[class]')
  await Promise.all(Array.from(blocks, async (code) => {
    const languageClass = [...code.classList].find((name) => name.startsWith(languagePrefix))
    if (!languageClass) return
    const language = languageClass.slice(languagePrefix.length).toLowerCase()
    const plugin = plugins.get(language)
    const block = code.parentElement
    if (!plugin || !block) return

    let rendered: HTMLElement
    try {
      rendered = await plugin.render(code.textContent ?? '', interactive)
    } catch {
      block.title = tr("Impossible d'afficher le bloc {0}.", language)
      return
    }
    if (!root.contains(block)) return

    const figure = root.ownerDocument.createElement('figure')
    figure.className = 'cy-rendered-fence'
    if (code.dataset.line !== undefined) figure.dataset.line = code.dataset.line
    figure.append(rendered)
    block.replaceWith(figure)
    if (figure.isConnected) onLayout?.()
  }))
}
