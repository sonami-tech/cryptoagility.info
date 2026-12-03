import { PROGRESS_STATES, type Ecosystem } from './types'
import { levelKey } from './status'

export const CHART_LEVELS = ['None', 'L3', 'L2', 'L1'] as const

export function chainInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()
}

export function chartRows(ecosystems: Ecosystem[]) {
  const sorted = [...ecosystems].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return [...PROGRESS_STATES].reverse().map((state) => ({
    state,
    cells: CHART_LEVELS.map((level) => ({
      level,
      members: sorted.filter((e) => e.state === state && levelKey(e.level) === level),
    })),
  }))
}
