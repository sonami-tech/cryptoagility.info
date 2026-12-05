export const PROGRESS_STATES = [
  'No Public Plan',
  'Planned',
  'In Development',
  'Partially Live',
  'Fully Operational',
  'Mature',
] as const

export type ProgressState = (typeof PROGRESS_STATES)[number]

// null means the ecosystem has no cryptographic agility.
export type AgilityLevel = 1 | 2 | 3 | null

export interface Source {
  title: string
  url: string
  date?: string
}

export interface Milestone {
  date: string
  event: string
}

export interface MarketCapQuote {
  symbol: string
  usd: number
}

export interface Ecosystem {
  name: string
  ticker: string
  evaluatedOn: string
  marketCapAsset: string | null
  marketCapNote?: { reason: string; url: string }
  level: AgilityLevel
  state: ProgressState
  currentSchemes: string
  pqSchemes: string
  // Table column: what users have today, then the current work (null when nothing is pending).
  statusNow: string
  statusNext: string | null
  // Date of the first confirmed transfer by a scheme added after launch. Required for Partially Live and above.
  liveAddition?: string
  mechanism: string
  // Evidence on contract alternatives and their limits.
  contractWorkaround: string | null
  summary: string
  keyMilestones: Milestone[]
  sources: Source[]
  ratingNotes: string
}
