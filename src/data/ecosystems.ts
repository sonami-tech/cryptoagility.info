import data from './ecosystems.json'
import type { Ecosystem, MarketCapQuote } from './types'

export const COVERAGE = {
  cutoff: 150,
  date: new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(data.snapshotDate)),
  rankingUrl: `https://coinmarketcap.com/historical/${data.snapshotDate.replaceAll('-', '')}/`,
}

export const ISSUES_URL = 'https://github.com/sonami-tech/cryptoagility.info/issues'

export const RULES_URL = 'https://github.com/sonami-tech/cryptoagility.info/blob/main/research/precedents.md'

export const ecosystems = data.ecosystems as Ecosystem[]

const marketCaps: Record<string, MarketCapQuote | undefined> = data.marketCaps

export function marketQuote({ marketCapAsset: asset }: Ecosystem) {
  if (asset === null) return null
  const quote = marketCaps[asset]
  if (!quote) throw new Error(`Missing market cap for ${asset}.`)
  return { ...quote, asset }
}

