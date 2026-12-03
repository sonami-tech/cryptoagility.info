import data from './ecosystems.json'
import type { Ecosystem } from './types'

export const COVERAGE = {
  cutoff: 150,
  date: 'December 2, 2026',
  rankingUrl: 'https://coinmarketcap.com/historical/20261202/',
}

export const ISSUES_URL = 'https://github.com/sonami-tech/cryptoagility.info/issues'

export const RULES_URL = 'https://github.com/sonami-tech/cryptoagility.info/blob/main/research/precedents.md'

export const ecosystems = data as Ecosystem[]

