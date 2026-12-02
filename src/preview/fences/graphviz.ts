import type { Viz } from '@viz-js/viz'
import { svgFence } from './svg'

let instance: Promise<Viz> | undefined

export function loadGraphviz(): Promise<Viz> {
  return instance ??= import('@viz-js/viz').then((viz) => viz.instance())
}

export const graphvizPlugin = svgFence(['graphviz', 'dot'], 'Graphe Graphviz', async (source) => {
  return (await loadGraphviz()).renderSVGElement(source)
})
