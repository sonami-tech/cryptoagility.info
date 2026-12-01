import type { AgilityLevel, ProgressState } from '../data/types'
import { PROGRESS_STATES } from '../data/types'
import { LEVEL_INFO, STATE_INFO, levelKey } from '../data/status'

export function LevelBadge({ level }: { level: AgilityLevel }) {
  const info = LEVEL_INFO[levelKey(level)]
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${info.badge}`}
      title={info.short}
    >
      <span className={`h-2 w-2 rounded-full ${info.dot}`} />
      {info.label}
    </span>
  )
}

export function StateBadge({ state }: { state: ProgressState }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATE_INFO[state].badge}`}
    >
      <span className={`h-2 w-2 rounded-full ${STATE_INFO[state].bar}`} />
      {state}
    </span>
  )
}

export function ProgressMeter({ state }: { state: ProgressState }) {
  const index = PROGRESS_STATES.indexOf(state)
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`Progress: ${state}, step ${index} of ${PROGRESS_STATES.length - 1}.`}
    >
      {PROGRESS_STATES.slice(1).map((s, i) => (
        <span
          key={s}
          className={`h-1.5 w-5 rounded-full ${i < index ? STATE_INFO[state].bar : 'bg-slate-800'}`}
        />
      ))}
    </div>
  )
}
