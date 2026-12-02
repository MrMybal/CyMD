import { svgFence } from './svg'

export const geojsonPlugin = svgFence(['geojson'], 'Carte GeoJSON', async (source) => {
  return (await import('./mapRenderer')).renderMap(source, false)
})

export const topojsonPlugin = svgFence(['topojson'], 'Carte TopoJSON', async (source) => {
  return (await import('./mapRenderer')).renderMap(source, true)
})
