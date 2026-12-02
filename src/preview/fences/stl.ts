import type { FencePlugin } from './index'

export const stlPlugin: FencePlugin = {
  languages: ['stl'],
  async render(source, interactive) {
    return (await import('./stlViewer')).renderStl(source, interactive)
  },
}
