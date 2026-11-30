export const PROGRESS_STATES = [
  'None',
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
  date: string
}

export interface Milestone {
  date: string
  event: string
}

export interface Ecosystem {
  name: string
  ticker: string
  level: AgilityLevel
  state: ProgressState
  currentSchemes: string
  pqSchemes: string
  pqShort: string
  mechanism: string
  // Set when contracts can verify new schemes, but not at a practical cost.
  contractWorkaround: string | null
  summary: string
  keyMilestones: Milestone[]
  sources: Source[]
  confidence: 'high' | 'medium' | 'low'
  ratingNotes: string
}
