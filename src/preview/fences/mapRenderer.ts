import { geoArea, geoEquirectangular, geoGraticule10, geoPath } from 'd3-geo'
import type { Feature, GeoJSON, Geometry, GeometryCollection, Polygon } from 'geojson'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import atlas from 'world-atlas/land-110m.json'

const width = 560
const height = 320
const landTopology = atlas as unknown as Topology
const land = feature(landTopology, landTopology.objects.land)
const graticule = geoGraticule10()

function geoFeatures(data: GeoJSON<Geometry | null> | Topology, topology: boolean): Feature<Geometry | null>[] {
  if (!data || typeof data !== 'object') throw new Error('Invalid map data')
  if (topology) {
    if (data.type !== 'Topology') throw new Error('Invalid TopoJSON topology')
    return Object.values(data.objects).flatMap((object) => {
      const converted = feature(data, object)
      return converted.type === 'FeatureCollection' ? converted.features : [converted]
    })
  }
  if (data.type === 'Topology') throw new Error('Expected GeoJSON')
  if (data.type === 'FeatureCollection') return data.features
  if (data.type === 'Feature') return [data]
  return [{ type: 'Feature', properties: null, geometry: data }]
}

function polygonRings(coordinates: Polygon['coordinates']): Polygon['coordinates'] {
  // D3 attend les contours extérieurs des petits polygones dans le sens horaire.
  return geoArea({ type: 'Polygon', coordinates }) > 2 * Math.PI
    ? coordinates.map((ring) => ring.slice().reverse())
    : coordinates
}

type MapShapes = { polygons: Geometry[]; lines: Geometry[]; points: Geometry[] }

function addGeometry(geometry: Geometry, shapes: MapShapes): void {
  switch (geometry.type) {
    case 'Polygon':
      shapes.polygons.push({ ...geometry, coordinates: polygonRings(geometry.coordinates) })
      break
    case 'MultiPolygon':
      shapes.polygons.push({ ...geometry, coordinates: geometry.coordinates.map(polygonRings) })
      break
    case 'GeometryCollection':
      for (const child of geometry.geometries) addGeometry(child, shapes)
      break
    case 'Point':
    case 'MultiPoint':
      shapes.points.push(geometry)
      break
    case 'LineString':
    case 'MultiLineString':
      shapes.lines.push(geometry)
      break
    default: throw new Error('Unsupported map geometry')
  }
}

export function renderMap(source: string, topology: boolean): string {
  const shapes: MapShapes = { polygons: [], lines: [], points: [] }
  for (const item of geoFeatures(JSON.parse(source), topology)) {
    if (item.type !== 'Feature') throw new Error('Invalid map feature')
    if (item.geometry !== null) addGeometry(item.geometry, shapes)
  }
  const collection = (geometries: Geometry[]): GeometryCollection => ({ type: 'GeometryCollection', geometries })

  const projection = geoEquirectangular().scale(1).translate([0, 0])
  const path = geoPath(projection).pointRadius(4).digits(2)
  const [[left, top], [right, bottom]] = path.bounds(collection([...shapes.polygons, ...shapes.lines, ...shapes.points]))
  if ([left, top, right, bottom].every(Number.isFinite)) {
    const scale = Math.min((width - 48) / Math.max(right - left, 0.1), (height - 48) / Math.max(bottom - top, 0.1))
    projection.scale(scale).translate([width / 2 - scale * (left + right) / 2, height / 2 - scale * (top + bottom) / 2])
  } else {
    projection.fitExtent([[10, 10], [width - 10, height - 10]], { type: 'Sphere' })
  }
  projection.clipExtent([[0, 0], [width, height]])

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
    <rect width="${width}" height="${height}" fill="#ebf5fb"/>
    <path d="${path(land) ?? ''}" fill="#d5e0dc" stroke="#afc3bc"/>
    <path d="${path(graticule) ?? ''}" fill="none" stroke="#a8beca" stroke-opacity=".42"/>
    <path d="${path(collection(shapes.polygons)) ?? ''}" fill="#487bdb" fill-opacity=".42" stroke="#2355aa" stroke-width="2" stroke-linejoin="round"/>
    <path d="${path(collection(shapes.lines)) ?? ''}" fill="none" stroke="#2355aa" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${path(collection(shapes.points)) ?? ''}" fill="#2355aa" stroke="#fff" stroke-width="1.5"/>
  </svg>`
}
