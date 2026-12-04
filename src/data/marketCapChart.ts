import { marketQuote } from './ecosystems'
import { levelKey } from './status'
import type { Ecosystem, ProgressState } from './types'

const SCORE_WEIGHTS = {
  'No Public Plan': [0, 0],
  Planned: [10, 4],
  'In Development': [20, 10],
  'Partially Live': [30, 30],
  'Fully Operational': [40, 40],
  Mature: [50, 50],
} satisfies Record<ProgressState, [progress: number, flexibilityBonus: number]>

const LEVEL_MULTIPLIER = { None: 0, L3: 0, L2: 0.5, L1: 1 }

export function agilityScore(chain: Pick<Ecosystem, 'state' | 'level'>) {
  const [progress, bonus] = SCORE_WEIGHTS[chain.state]
  return progress + bonus * LEVEL_MULTIPLIER[levelKey(chain.level)]
}

export type MapMarker = {
  chain: Ecosystem
  seed: number
  x: number
  y: number
  radius: number
  limits: { left: number; right: number; top: number; bottom: number }
}

export const MARKET_CAP_MAP_TITLE = 'Crypto Agility by Market Cap'
export const MAP_WIDTH = 1320
export const CAP_PLOT = { left: 148, right: MAP_WIDTH - 26, top: 52, bottom: 787 }
const ZERO_LANE_RIGHT = CAP_PLOT.left + 170
const ZERO_SCORE_X = (CAP_PLOT.left + ZERO_LANE_RIGHT) / 2
export const CAP_HEIGHT = 863
export const CAP_LOGO_RADIUS = 14
const GROUP_RADIUS = 28
const GROUP_SPAN = GROUP_RADIUS * 2
const DRIFT = 5
const SCORE_TICKS = { linear: [10, 25, 50, 75, 100], log: [10, 20, 50, 100] }
export const marketCapLabel = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const marketCapTick = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1,
})

export type MarketCapPoint = { chain: Ecosystem; seed: number; quote: NonNullable<ReturnType<typeof marketQuote>>; score: number; exactX: number; exactY: number }
export type MarketCapMarker = MapMarker & MarketCapPoint
export type MarketCapGroup = { members: MarketCapPoint[]; x: number; y: number; radius: number; exactX: number; exactY: number; score: number }
export type AxisScale = 'linear' | 'log'
type AxisOptions = { scale: AxisScale; inverted: boolean }
export type MarketCapAxes = { score: AxisOptions; cap: AxisOptions }

// Pack in concentric rings around each exact coordinate. Leader lines show the offset.
const spacing = CAP_LOGO_RADIUS * 2 + 2
const offsets = [{ x: 0, y: 0 }]
for (let ring = 1; ring <= 22; ring++) {
  const radius = spacing * ring / 4
  for (let i = 0; i < ring * 8; i++) {
    const heading = i / (ring * 8) * 2 * Math.PI
    offsets.push({ x: radius * Math.cos(heading), y: radius * Math.sin(heading) })
  }
}

// Prefer horizontal offsets to keep the market-cap ordering readable in dense groups.
offsets.sort((a, b) => Math.hypot(a.x, a.y * 2.5) - Math.hypot(b.x, b.y * 2.5))

function mapSeed(name: string) {
  let n = 0
  for (const char of name) n = Math.imul(n, 31) + char.codePointAt(0)!
  return n >>> 0
}

function capAxis(first: number, last: number, scale: AxisScale) {
  const yAt = (fraction: number) => CAP_PLOT.top + 28 + fraction * (CAP_PLOT.bottom - CAP_PLOT.top - 56)
  if (scale === 'log') {
    const start = Math.floor(Math.log10(first))
    const end = Math.max(start + 1, Math.log10(last) + 0.05)
    const capY = (cap: number) => yAt((Math.log10(cap) - start) / (end - start))
    const ticks = Array.from({ length: Math.floor(end) - start + 1 }, (_, i) => 10 ** (start + i))
    return { capY, ticks }
  }
  const rawStep = last / 6
  const unit = 10 ** Math.floor(Math.log10(rawStep))
  const step = ([1, 2, 2.5, 5].find((factor) => rawStep <= factor * unit) ?? 10) * unit
  const steps = Math.ceil(last / step)
  const capY = (cap: number) => yAt(cap / (steps * step))
  return { capY, ticks: Array.from({ length: steps + 1 }, (_, i) => i * step) }
}

// A group covers at most one bubble's height at the same score.
function groupPoints(points: MarketCapPoint[]) {
  const byScore = new Map<number, MarketCapPoint[]>()
  for (const point of points) {
    const column = byScore.get(point.score)
    if (column) column.push(point)
    else byScore.set(point.score, [point])
  }
  const groups: Omit<MarketCapGroup, 'x' | 'y'>[] = []
  const singles: MarketCapPoint[] = []
  for (const column of byScore.values()) {
    for (let start = 0; start < column.length;) {
      const first = column[start]
      let end = start + 1
      while (end < column.length && column[end].exactY - first.exactY <= GROUP_SPAN) end++
      const members = column.slice(start, end)
      if (members.length >= 3) {
        groups.push({ members, score: first.score, exactX: first.exactX, exactY: (first.exactY + column[end - 1].exactY) / 2, radius: GROUP_RADIUS })
        start = end
      } else {
        singles.push(first)
        start++
      }
    }
  }
  return { groups, singles }
}

export function createMarketCapMap(chains: Ecosystem[], visibleChains: Ecosystem[], axes: MarketCapAxes) {
  const members = chains.flatMap((chain) => {
    const quote = marketQuote(chain)
    if (!quote) return []
    return [{ chain, quote, score: agilityScore(chain), seed: mapSeed(chain.name) }]
  }).sort((a, b) => a.quote.usd - b.quote.usd || a.seed - b.seed)
  const { left, right, top, bottom } = CAP_PLOT
  // The full snapshot sets both axes. Filters only change points and groups.
  const { capY, ticks } = capAxis(members[0]?.quote.usd ?? 1e6, members.at(-1)?.quote.usd ?? 1e12, axes.cap.scale)
  const scores = SCORE_TICKS[axes.score.scale]
  const projectScore = axes.score.scale === 'log' ? Math.log10 : (score: number) => score
  const minScore = projectScore(scores[0])
  const scoreSpan = projectScore(scores[scores.length - 1]) - minScore
  const scoreX = (score: number) => score === 0 ? ZERO_SCORE_X :
    ZERO_LANE_RIGHT + 64 + (projectScore(score) - minScore) / scoreSpan * (right - ZERO_LANE_RIGHT - 104)
  const visible = new Set(visibleChains.map((chain) => chain.name))
  const points = members.filter(({ chain }) => visible.has(chain.name)).map((member) => ({
    ...member, exactX: scoreX(member.score), exactY: capY(member.quote.usd),
  }))
  const { groups, singles } = groupPoints(points)
  const packed: { x: number; y: number; radius: number; moving: boolean }[] = []

  function place({ exactX, exactY, score }: Pick<MarketCapPoint, 'exactX' | 'exactY' | 'score'>, radius: number, moving: boolean) {
    const laneLeft = score === 0 ? left : ZERO_LANE_RIGHT
    const laneRight = score === 0 ? ZERO_LANE_RIGHT : right
    const slot = offsets.find((offset) => {
      const x = exactX + offset.x
      const y = exactY + offset.y
      return x >= laneLeft + radius + 2 && x <= laneRight - radius - 2 && y >= top + radius && y <= bottom - radius
        && packed.every((other) => {
          const padding = moving === other.moving ? 2 : 2 + DRIFT * Math.SQRT2
          return Math.hypot(other.x - x, other.y - y) >= radius + other.radius + padding
        })
    })
    if (!slot) throw new Error(`No room to plot a marker at score ${score} on the market-cap map.`)
    const x = exactX + slot.x
    const y = exactY + slot.y
    packed.push({ x, y, radius, moving })
    const reach = radius + DRIFT
    return { x, y, radius, limits: {
      left: Math.max(laneLeft + 2, x - reach), right: Math.min(laneRight - 2, x + reach),
      top: Math.max(top, y - reach), bottom: Math.min(bottom, y + reach),
    } }
  }

  // Mirror the finished layout so flipping either axis preserves groups and spacing.
  const xAt = (x: number) => axes.score.inverted ? left + right - x : x
  const yAt = (y: number) => axes.cap.inverted ? top + bottom - y : y
  const orientExact = <T extends Pick<MarketCapPoint, 'exactX' | 'exactY'>>(item: T) => ({
    ...item, exactX: xAt(item.exactX), exactY: yAt(item.exactY),
  })
  function orientPosition({ x, y, radius, limits }: ReturnType<typeof place>) {
    return { x: xAt(x), y: yAt(y), radius, limits: {
      left: xAt(axes.score.inverted ? limits.right : limits.left),
      right: xAt(axes.score.inverted ? limits.left : limits.right),
      top: yAt(axes.cap.inverted ? limits.bottom : limits.top),
      bottom: yAt(axes.cap.inverted ? limits.top : limits.bottom),
    } }
  }

  // Count bubbles get first choice of positions. Single logos drift around them.
  const bubbles = groups.map((group) => ({
    ...orientExact(group), ...orientPosition(place(group, group.radius, false)), members: group.members.map(orientExact),
  }))
  const markers = singles.map((point) => ({ ...orientExact(point), ...orientPosition(place(point, CAP_LOGO_RADIUS, true)) }))
  const zeroLane = { left: xAt(axes.score.inverted ? ZERO_LANE_RIGHT : left), center: xAt(ZERO_SCORE_X), width: ZERO_LANE_RIGHT - left, divider: xAt(ZERO_LANE_RIGHT) }
  return {
    points: points.map(orientExact), markers, groups: bubbles, total: members.length, zeroLane,
    positiveScoreCenter: xAt((ZERO_LANE_RIGHT + right) / 2),
    ticks: ticks.map((usd) => ({ usd, y: yAt(capY(usd)) })),
    scoreTicks: scores.map((score) => ({ score, x: xAt(scoreX(score)) })),
  }
}
