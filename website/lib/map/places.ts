// lib/map/places.ts — countries shown on the About page map.
// To add a country: copy a line, set its ISO numeric id (https://en.wikipedia.org/wiki/ISO_3166-1_numeric),
// a city to pin [longitude, latitude], and an optional note shown in the pop-up.
export type Place = { id: string; name: string; pin: [number, number]; note?: string }

export const PLACES: Place[] = [
  { id: '704', name: 'Vietnam', pin: [106.7, 10.78], note: 'Founded Pocari Vietnam · President, EO Vietnam' },
  { id: '764', name: 'Thailand', pin: [100.5, 13.75] },
  { id: '702', name: 'Singapore', pin: [103.82, 1.35] },
]
