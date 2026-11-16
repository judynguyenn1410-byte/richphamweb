// lib/map/places.ts — places shown on the About page map.
// To add a country: copy a line, set its ISO numeric id (https://en.wikipedia.org/wiki/ISO_3166-1_numeric),
// a point to pin [longitude, latitude], and an optional note shown in the pop-up.
// A place without an id (e.g. a whole region) gets a pin but no shaded country.
// `sea: true` = part of the "Southeast Asia" zoom.
export type Place = { id?: string; key: string; name: string; pin: [number, number]; note?: string; sea?: boolean }

export const PLACES: Place[] = [
  // Confirmed by the operator
  { key: 'vn', id: '704', name: 'Vietnam', pin: [106.7, 10.78], note: 'Founded Pocari Vietnam · President, EO Vietnam', sea: true },
  { key: 'th', id: '764', name: 'Thailand', pin: [100.5, 13.75], sea: true },
  { key: 'sg', id: '702', name: 'Singapore', pin: [103.82, 1.35], sea: true },
  // From the pins on the original richpham.com map (exact countries for Europe / Middle East not stated there)
  { key: 'us', id: '840', name: 'United States', pin: [-98.5, 39.5] },
  { key: 'br', id: '076', name: 'Brazil', pin: [-51.9, -14.2] },
  { key: 'ru', id: '643', name: 'Russia', pin: [90, 58] },
  { key: 'au', id: '036', name: 'Australia', pin: [151.2, -33.9] },
  { key: 'eu', name: 'Europe', pin: [10, 50] },
  { key: 'me', name: 'Middle East', pin: [54.4, 24.5] },
]
