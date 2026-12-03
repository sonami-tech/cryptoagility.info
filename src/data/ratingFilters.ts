import { levelKey } from './status'
import type { Ecosystem, ProgressState } from './types'

export type RatingFilters = { level: 'All' | ReturnType<typeof levelKey>; state: 'All' | ProgressState }

export function matchingEcosystems(chains: Ecosystem[], { level, state }: RatingFilters) {
  return chains.filter((e) => (level === 'All' || levelKey(e.level) === level) && (state === 'All' || e.state === state))
}
