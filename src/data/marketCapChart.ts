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
export const CAP_LOGO_RADIUS = 8
const DRIFT = 4
const SCORE_TICKS = { linear: [10, 25, 50, 75, 100], log: [10, 20, 50, 100] }
export const marketCapLabel = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const marketCapTick = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1,
})

export type MarketCapMarker = MapMarker & { quote: NonNullable<ReturnType<typeof marketQuote>>; score: number }
type AxisScale = 'linear' | 'log'
type AxisOptions = { scale: AxisScale; inverted: boolean }
export type MarketCapAxes = { score: AxisOptions; cap: AxisOptions }

// Pack in concentric rings around each exact coordinate.
const spacing = CAP_LOGO_RADIUS * 2 + 3
const offsets = [{ x: 0, y: 0 }]
for (let ring = 1; ring <= 40; ring++) {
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

export function createMarketCapMap(chains: Ecosystem[], visibleChains: Ecosystem[], axes: MarketCapAxes) {
  const members = chains.flatMap((chain) => {
    const quote = marketQuote(chain)
    if (!quote) return []
    return [{ chain, quote, score: agilityScore(chain), seed: mapSeed(chain.name) }]
  }).sort((a, b) => a.quote.usd - b.quote.usd || a.seed - b.seed)
  const { left, right, top, bottom } = CAP_PLOT
  // The full snapshot sets both axes. Filters only change which logos are packed.
  const { capY, ticks } = capAxis(members[0]?.quote.usd ?? 1e6, members.at(-1)?.quote.usd ?? 1e12, axes.cap.scale)
  const scores = SCORE_TICKS[axes.score.scale]
  const projectScore = axes.score.scale === 'log' ? Math.log10 : (score: number) => score
  const minScore = projectScore(scores[0])
  const scoreSpan = projectScore(scores[scores.length - 1]) - minScore
  const scoreX = (score: number) => score === 0 ? ZERO_SCORE_X :
    ZERO_LANE_RIGHT + 64 + (projectScore(score) - minScore) / scoreSpan * (right - ZERO_LANE_RIGHT - 104)
  const visible = new Set(visibleChains.map((chain) => chain.name))
  // Mirror the finished layout so flipping either axis preserves the spacing.
  const xAt = (x: number) => axes.score.inverted ? left + right - x : x
  const yAt = (y: number) => axes.cap.inverted ? top + bottom - y : y
  const markers: MarketCapMarker[] = []
  const radius = CAP_LOGO_RADIUS
  const reach = radius + DRIFT
  for (const member of members) {
    if (!visible.has(member.chain.name)) continue
    const exactX = scoreX(member.score)
    const exactY = capY(member.quote.usd)
    const laneLeft = (member.score === 0 ? left : ZERO_LANE_RIGHT) + 2
    const laneRight = (member.score === 0 ? ZERO_LANE_RIGHT : right) - 2
    const slot = offsets.find((offset) => {
      const x = exactX + offset.x
      const y = exactY + offset.y
      return x >= laneLeft + radius && x <= laneRight - radius && y >= top + radius && y <= bottom - radius
        && markers.every((other) => Math.hypot(other.x - xAt(x), other.y - yAt(y)) >= spacing)
    })
    if (!slot) throw new Error(`No room to plot ${member.chain.name} on the market-cap map.`)
    const x = xAt(exactX + slot.x)
    const y = yAt(exactY + slot.y)
    markers.push({ ...member, x, y, radius, limits: {
      left: Math.max(axes.score.inverted ? xAt(laneRight) : laneLeft, x - reach),
      right: Math.min(axes.score.inverted ? xAt(laneLeft) : laneRight, x + reach),
      top: Math.max(top, y - reach), bottom: Math.min(bottom, y + reach),
    } })
  }
  const zeroLane = { left: xAt(axes.score.inverted ? ZERO_LANE_RIGHT : left), center: xAt(ZERO_SCORE_X), width: ZERO_LANE_RIGHT - left, divider: xAt(ZERO_LANE_RIGHT) }
  return {
    markers, total: members.length, zeroLane,
    positiveScoreCenter: xAt((ZERO_LANE_RIGHT + right) / 2),
    ticks: ticks.map((usd) => ({ usd, y: yAt(capY(usd)) })),
    scoreTicks: scores.map((score) => ({ score, x: xAt(scoreX(score)) })),
  }
}
