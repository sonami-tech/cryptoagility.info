import { ecosystems } from '../data/ecosystems'
import { LEVEL_INFO, STATE_INFO } from '../data/status'
import { PROGRESS_STATES } from '../data/types'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'

const LEVEL_FILTERS = ['All', 'L1', 'L2', 'L3', 'None'] as const
const STATE_FILTERS = ['All', ...PROGRESS_STATES.toReversed()] as const

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset transition lg:px-3 lg:text-sm ${
        active
          ? 'bg-slate-100 text-slate-900 ring-slate-100'
          : 'bg-slate-900 text-slate-300 ring-slate-700 hover:ring-slate-500'
      }`}
    >
      {children}
    </button>
  )
}

export function RatingsFilters({ filters: { level, state }, onChange }: {
  filters: RatingFilters
  onChange: (filters: RatingFilters) => void
}) {
  // Each count reflects the other active filter.
  const levelCount = (f: RatingFilters['level']) => matchingEcosystems(ecosystems, { level: f, state }).length
  const stateCount = (f: RatingFilters['state']) => matchingEcosystems(ecosystems, { level, state: f }).length

  return (
    <div className="mb-4 space-y-2 sm:space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 lg:gap-2" role="group" aria-label="Filter by agility level">
        {LEVEL_FILTERS.map((f) => (
          <Chip
            key={f}
            active={level === f}
            onClick={() => onChange({ level: f, state })}
          >
            {f !== 'All' && <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${LEVEL_INFO[f].dot}`} />}
            {f === 'All' ? 'All' : LEVEL_INFO[f].label} <span className="opacity-60">({levelCount(f)})</span>
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 lg:gap-2" role="group" aria-label="Filter by progress state">
        {STATE_FILTERS.map((f) => (
          <Chip
            key={f}
            active={state === f}
            onClick={() => onChange({ level, state: f })}
          >
            {f !== 'All' && <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${STATE_INFO[f].bar}`} />}
            {f === 'All' ? (
              'All'
            ) : (
              // Full labels fit on one row only at the page's widest layout. Short labels and the small chip size keep the row on one line on tablets in portrait.
              <>
                <span className="min-[1152px]:hidden">{STATE_INFO[f].short}</span>
                <span className="hidden min-[1152px]:inline">{f}</span>
              </>
            )}{' '}
            <span className="opacity-60">({stateCount(f)})</span>
          </Chip>
        ))}
      </div>
    </div>
  )
}
