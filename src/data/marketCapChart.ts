import { COVERAGE } from './ecosystems'
import data from './marketCaps.json'
import { MAP_WIDTH, mapSeed, type MapMarker } from './ratingsChart'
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

type Quote = { asset: string; symbol: string; usd: number }
const quotes: Partial<Record<string, Quote | null>> = data.quotes

export function marketQuote(chain: Ecosystem) {
  return quotes[chain.name] ?? null
}

export const MARKET_CAP_MAP_TITLE = 'Crypto Agility by Market Cap'
export const CAP_PLOT = { left: 114, right: MAP_WIDTH - 26, top: 52, bottom: 787 }
export const CAP_HEIGHT = 863
export const CAP_LOGO_RADIUS = 14
export const CAP_SCORE_TICKS = [0, 25, 50, 75, 100]
export const marketCapLabel = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const marketCapTick = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 0,
})

export type MarketCapMarker = MapMarker & { quote: Quote; score: number; exactX: number; exactY: number }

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

export const scoreX = (score: number) => CAP_PLOT.left + 115 + score / 100 * (CAP_PLOT.right - CAP_PLOT.left - 155)

export function createMarketCapMap(chains: Ecosystem[]) {
  if (!COVERAGE.rankingUrl.endsWith(`/${data.date.replaceAll('-', '')}/`)) {
    throw new Error('The market caps and coverage must use the same CoinMarketCap snapshot date.')
  }
  const members = chains.flatMap((chain) => {
    const quote = marketQuote(chain)
    if (!quote) return []
    if (!Number.isFinite(quote.usd) || quote.usd <= 0) throw new Error(`Invalid market cap for ${chain.name}.`)
    return [{ chain, quote, score: agilityScore(chain), seed: mapSeed(chain.name) }]
  }).sort((a, b) => a.quote.usd - b.quote.usd || a.seed - b.seed)
  const first = members[0]?.quote.usd ?? 1e6
  const last = members.at(-1)?.quote.usd ?? 1e12
  const start = Math.floor(Math.log10(first))
  const end = Math.max(start + 1, Math.log10(last) + 0.05)
  const capY = (cap: number) => CAP_PLOT.top + 28 + (Math.log10(cap) - start) / (end - start) * (CAP_PLOT.bottom - CAP_PLOT.top - 56)
  const ticks = Array.from({ length: Math.floor(end) - start + 1 }, (_, i) => ({ usd: 10 ** (start + i), y: capY(10 ** (start + i)) }))
  const { left, right, top, bottom } = CAP_PLOT
  const inside = (x: number, y: number) => x >= left + CAP_LOGO_RADIUS && x <= right - CAP_LOGO_RADIUS && y >= top + CAP_LOGO_RADIUS && y <= bottom - CAP_LOGO_RADIUS
  const markers: MarketCapMarker[] = []
  for (const member of members) {
    const exactX = scoreX(member.score)
    const exactY = capY(member.quote.usd)
    const slot = offsets.find(({ x, y }) => inside(exactX + x, exactY + y)
      && markers.every((marker) => Math.hypot(marker.x - exactX - x, marker.y - exactY - y) >= spacing))
    if (!slot) throw new Error(`No room to plot ${member.chain.name} on the market-cap map.`)
    const x = exactX + slot.x
    const y = exactY + slot.y
    const reach = CAP_LOGO_RADIUS + 5
    markers.push({ ...member, exactX, exactY, x, y, radius: CAP_LOGO_RADIUS, quadrant: 0,
      limits: { left: Math.max(left, x - reach), right: Math.min(right, x + reach), top: Math.max(top, y - reach), bottom: Math.min(bottom, y + reach) } })
  }
  return { markers, ticks }
}
