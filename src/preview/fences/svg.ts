import { tr } from '../../i18n'
import type { FencePlugin } from './index'

export function svgFence(
  languages: readonly string[],
  label: string,
  render: (source: string) => Promise<string | SVGSVGElement>,
): FencePlugin {
  const cache = new Map<string, Promise<HTMLImageElement>>()

  async function renderImage(source: string): Promise<HTMLImageElement> {
    let svg = await render(source)
    if (typeof svg === 'string') {
      const template = document.createElement('template')
      template.innerHTML = svg
      const diagram = template.content.querySelector('svg')
      if (!diagram) throw new Error('Missing SVG')
      svg = diagram
    }

    // L'image isole les styles du SVG et l'emporte dans l'export autonome.
    const image = new Image()
    const { width, height } = svg.viewBox.baseVal
    if (width > 0 && height > 0) {
      image.width = Math.ceil(width)
      image.height = Math.ceil(height)
    }
    image.alt = svg.querySelector(':scope > title')?.textContent?.trim() ?? ''
    image.className = `cy-fence-image cy-${languages[0]}`
    const content = new XMLSerializer().serializeToString(svg)
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(content)}`
    await image.decode()
    return image
  }

  return {
    languages,
    async render(source) {
      let rendered = cache.get(source)
      if (!rendered) {
        // L'aperçu reconstruit son HTML après chaque modification.
        if (cache.size >= 32) cache.delete(cache.keys().next().value!)
        rendered = renderImage(source)
        cache.set(source, rendered)
      }
      const image = (await rendered).cloneNode() as HTMLImageElement
      if (!image.alt) image.alt = tr(label)
      return image
    },
  }
}
