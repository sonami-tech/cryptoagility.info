import { PROGRESS_STATES, type Ecosystem } from './types'
import { levelKey } from './status'

export const MAP_WIDTH = 1320
export const MARKER_FONT = '600 14px system-ui, sans-serif'
export const MARKER_HEIGHT = 32
export const MAP_AXES = {
  left: 'Difficult to Upgrade', right: 'Easy to Upgrade',
  top: 'Proven in Production', bottom: 'No Public Plan',
}

const GUTTER = 22
const HEADER = 54
const ROW = 38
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

export function chainInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()
}

function seed(name: string) {
  let n = 0
  for (const char of name) n = Math.imul(n, 31) + char.codePointAt(0)!
  return n >>> 0
}

export function createRatingsMap(chains: Ecosystem[], measure: (label: string) => number) {
  // These invisible bands keep each rating ordered on both axes. The extra room absorbs drift.
  const stages = PROGRESS_STATES.toReversed().map((state) => {
    const bands = BANDS.map((band) => {
      const rows: { chain: Ecosystem; width: number; seed: number }[][] = []
      const members = chains.filter((chain) => chain.state === state && levelKey(chain.level) === band.level)
        .map((chain) => ({ chain, width: 38 + Math.ceil(measure(chain.name)), seed: seed(chain.name) }))
        .sort((a, b) => a.seed - b.seed)
      const capacity = band.right - band.left
      for (const member of members) {
        const row = rows.find((row) => row.reduce((sum, m) => sum + m.width + 9, 0) + member.width <= capacity)
        if (row) row.push(member)
        else rows.push([member])
      }
      return { ...band, rows }
    })
    return { bands, height: Math.max(1, ...bands.map((band) => band.rows.length)) * ROW }
  })
  const active = stages.slice(0, 4)
  const early = stages.slice(4)
  const sum = (stages: { height: number }[]) => stages.reduce((height, stage) => height + stage.height, 0)
  const half = Math.max(sum(active), sum(early)) + HEADER + 12
  const split = GUTTER + half
  const bottom = split + half
  const height = bottom + GUTTER
  const markers = [active, early].flatMap((stages, halfIndex) => {
    const extent = half - HEADER - sum(stages)
    let y = (halfIndex === 0 ? GUTTER : split) + HEADER + extent / (2 * stages.length)
    return stages.flatMap(({ bands, height }) => {
      const top = y
      y += height + extent / stages.length
      return bands.flatMap(({ rows, left, right }, index) => rows.flatMap((row, rowIndex) => {
        const space = right - left - row.reduce((sum, member) => sum + member.width + 9, -9)
        let x = left + space * (rowIndex % 2 === 0 ? 0.43 : 0.57)
        return row.map((member) => {
          const marker = { ...member, x, y: top + height / 2 + (rowIndex - (rows.length - 1) / 2) * ROW + member.seed % 5 - 2,
            quadrant: halfIndex * 2 + (index < 2 ? 0 : 1) }
          x += member.width + 9
          return marker
        })
      }))
    })
  })
  const quadrants = QUADRANTS.map((q, index) => ({
    ...q, x: index % 2 ? MAP_WIDTH / 2 : 0, y: index < 2 ? GUTTER : split, width: MAP_WIDTH / 2, height: half,
  }))
  return { height, split, bottom, quadrants, markers }
}

export type RatingsMap = ReturnType<typeof createRatingsMap>
export type MapMarker = RatingsMap['markers'][number]
