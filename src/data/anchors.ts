// URL anchors for page sections and chain rows. scripts/check-data.mjs checks that they never collide.

export const SECTIONS = {
  status: 'status',
  map: 'market-cap-map',
  mapAlias: 'map',
  ratings: 'ratings',
  why: 'why',
} as const

// Prefix for a chain's link on the Market Cap Map, such as #map-bitcoin. Table chain anchors may not use it.
export const MAP_CHAIN_PREFIX = 'map-'

// Also names each chain's research file, so it must match the naming rule in research/README.md.
export function chainAnchor(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function mapChainAnchor(name: string) {
  return MAP_CHAIN_PREFIX + chainAnchor(name)
}
