import { PROGRESS_STATES, type Ecosystem } from './types'
import { levelKey } from './status'

export const MAP_WIDTH = 1320
export const LOGO_RADIUS = 19
export const LOGO_SIZE = LOGO_RADIUS * 2
export const MAP_AXES = {
  left: 'Difficult to Upgrade', right: 'Easy to Upgrade',
  top: 'Proven in Production', bottom: 'No Public Plan',
}

const GUTTER = 22
const HEADER = 54
const SPACING = LOGO_SIZE + 3
const QUADRANTS = [
  { name: 'Limited Design, Active Work', fill: '#251e2c', ink: '#fdbaaa' },
  { name: 'Flexible Design, Active Work', fill: '#112d31', ink: '#99f6dd' },
  { name: 'Limited Design, Early Progress', fill: '#25212e', ink: '#fbcfe8' },
  { name: 'Flexible Design, Early Progress', fill: '#18273a', ink: '#bfdbfe' },
] as const

const BANDS = [
  { level: 'None', left: 24, right: 365 },
  { level: 'L3', left: 376, right: 638 },
  { level: 'L2', left: 682, right: 1106 },
  { level: 'L1', left: 1116, right: 1296 },
] as const

export function mapSeed(name: string) {
  let n = 0
  for (const char of name) n = Math.imul(n, 31) + char.codePointAt(0)!
  return n >>> 0
}

function clusterSlots(count: number, width: number) {
  const reach = Math.ceil(Math.sqrt(count))
  const slots = []
  for (let row = -reach; row <= reach; row++) {
    for (let column = -reach; column <= reach; column++) {
      const x = (column + (row % 2) / 2) * SPACING
      const y = row * SPACING * Math.sqrt(3) / 2
      if (Math.abs(x) + LOGO_RADIUS + 10 <= width / 2) slots.push({ x, y })
    }
  }
  const distance = ({ x, y }: { x: number; y: number }) => Math.hypot(x / 1.5, y)
  return slots.sort((a, b) => distance(a) - distance(b)).slice(0, count)
}

export type MapMarker = {
  chain: Ecosystem
  seed: number
  x: number
  y: number
  quadrant: number
  radius: number
  limits: { left: number; right: number; top: number; bottom: number }
}

export function createRatingsMap(chains: Ecosystem[]) {
  // Invisible bands keep both ratings ordered. Only the circle size sets the spacing.
  const stages = PROGRESS_STATES.toReversed().map((state) => {
    const bands = BANDS.map((band) => {
      const members = chains.filter((chain) => chain.state === state && levelKey(chain.level) === band.level)
        .map((chain) => ({ chain, seed: mapSeed(chain.name) }))
        .sort((a, b) => a.seed - b.seed)
      const slots = clusterSlots(members.length, band.right - band.left)
      return { ...band, members, slots }
    })
    return { bands, height: Math.max(0, ...bands.flatMap(({ slots }) => slots.map(({ y }) => Math.abs(y)))) * 2 + 78 }
  })
  const active = stages.slice(0, 4)
  const early = stages.slice(4)
  const sum = (stages: { height: number }[]) => stages.reduce((height, stage) => height + stage.height, 0)
  const half = Math.max(sum(active), sum(early)) + HEADER + 12
  const split = GUTTER + half
  const bottom = split + half
  const height = bottom + GUTTER
  const markers: MapMarker[] = [active, early].flatMap((stages, halfIndex) => {
    const extent = half - HEADER - sum(stages)
    let y = (halfIndex === 0 ? GUTTER : split) + HEADER + extent / (2 * stages.length)
    return stages.flatMap(({ bands, height }) => {
      const top = y
      const stageBottom = Math.min(top + height, halfIndex === 0 ? split - 18 : bottom - 14)
      y += height + extent / stages.length
      return bands.flatMap(({ members, slots, left, right }, index) => members.map((member, slot) => ({
        ...member, x: (left + right) / 2 + slots[slot].x, y: top + height / 2 + slots[slot].y,
        radius: LOGO_RADIUS, quadrant: halfIndex * 2 + (index < 2 ? 0 : 1),
        limits: { left, right, top, bottom: stageBottom },
      })))
    })
  })
  const quadrants = QUADRANTS.map((q, index) => ({
    ...q, x: index % 2 ? MAP_WIDTH / 2 : 0, y: index < 2 ? GUTTER : split, width: MAP_WIDTH / 2, height: half,
  }))
  return { height, split, bottom, quadrants, markers }
}

export type RatingsMap = ReturnType<typeof createRatingsMap>
