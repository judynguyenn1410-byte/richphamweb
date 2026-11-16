// lib/map/world.ts — turns world map data into SVG paths at build time,
// so the browser only receives finished shapes (no map library is shipped to visitors).
import 'server-only'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection, Geometry } from 'geojson'
import type { Topology } from 'topojson-specification'
import world110 from 'world-atlas/countries-110m.json'
import world50 from 'world-atlas/countries-50m.json'
import { PLACES } from './places'

export const MAP_W = 960
export const MAP_H = 470

type Countries = FeatureCollection<Geometry, { name: string }>
const toFeatures = (w: unknown) => {
  const t = w as Topology
  return feature(t, t.objects.countries) as unknown as Countries
}

// Round coordinates to one decimal to keep the page small.
const round = (d: string | null) => (d ?? '').replace(/\d+\.\d+/g, (n) => (Math.round(parseFloat(n) * 10) / 10).toString())

export function buildWorldMap() {
  const base = toFeatures(world110)
  base.features = base.features.filter((f) => f.id !== '010') // drop Antarctica
  const projection = geoNaturalEarth1().fitExtent([[10, 10], [MAP_W - 10, MAP_H - 10]], base)
  const path = geoPath(projection)

  const detailed = toFeatures(world50) // has small countries such as Singapore
  const highlightIds = new Set(PLACES.flatMap((p) => (p.id ? [p.id] : [])))

  return {
    land: base.features.filter((f) => !highlightIds.has(String(f.id))).map((f) => round(path(f))),
    places: PLACES.map((p) => {
      const shape = p.id ? detailed.features.find((f) => String(f.id) === p.id) : undefined
      const [x, y] = projection(p.pin) ?? [0, 0]
      const [[x0, y0], [x1, y1]] = shape ? path.bounds(shape) : [[x, y], [x, y]]
      return { ...p, d: shape ? round(path(shape)) : '', x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, box: [x0, y0, x1, y1] as const }
    }),
  }
}
export type WorldMapData = ReturnType<typeof buildWorldMap>
