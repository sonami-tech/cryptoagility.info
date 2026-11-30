import { Fragment, useMemo, useState } from 'react'
import { ecosystems } from '../data/ecosystems'
import { LEVEL_INFO, STATE_INFO, levelKey } from '../data/status'
import type { Ecosystem, ProgressState } from '../data/types'
import { PROGRESS_STATES } from '../data/types'
import { LevelBadge, ProgressMeter, StateBadge } from './Badges'

type LevelFilter = 'All' | keyof typeof LEVEL_INFO
type StateFilter = 'All' | ProgressState

const LEVEL_FILTERS: LevelFilter[] = ['All', 'L1', 'L2', 'L3', 'None']
const STATE_FILTERS: StateFilter[] = ['All', ...[...PROGRESS_STATES].reverse()]

// Lower level number means more agile. "None" sorts last.
function rank(e: Ecosystem) {
  const level = e.level ?? 4
  return level * 10 - PROGRESS_STATES.indexOf(e.state)
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset transition ${
        active
          ? 'bg-slate-100 text-slate-900 ring-slate-100'
          : 'bg-slate-900 text-slate-300 ring-slate-700 hover:ring-slate-500'
      }`}
    >
      {children}
    </button>
  )
}

export function StatusTable() {
  const [level, setLevel] = useState<LevelFilter>('All')
  const [state, setState] = useState<StateFilter>('All')
  const [open, setOpen] = useState<string | null>(null)

  const matchLevel = (e: Ecosystem, f: LevelFilter) => f === 'All' || levelKey(e.level) === f
  const matchState = (e: Ecosystem, f: StateFilter) => f === 'All' || e.state === f

  const rows = useMemo(
    () =>
      ecosystems
        .filter((e) => matchLevel(e, level) && matchState(e, state))
        .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)),
    [level, state],
  )

  // Counts reflect the other active filter so users see what each choice will show.
  const levelCount = (f: LevelFilter) => ecosystems.filter((e) => matchLevel(e, f) && matchState(e, state)).length
  const stateCount = (f: StateFilter) => ecosystems.filter((e) => matchLevel(e, level) && matchState(e, f)).length

  return (
    <div>
      <div className="mb-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by agility level">
          <span className="w-16 text-xs font-semibold uppercase tracking-wider text-slate-500">Level</span>
          {LEVEL_FILTERS.map((f) => (
            <Chip
              key={f}
              active={level === f}
              onClick={() => {
                setLevel(f)
                setOpen(null)
              }}
            >
              {f !== 'All' && <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${LEVEL_INFO[f].dot}`} />}
              {f === 'All' ? 'All' : LEVEL_INFO[f].label} <span className="opacity-60">({levelCount(f)})</span>
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by progress state">
          <span className="w-16 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</span>
          {STATE_FILTERS.map((f) => (
            <Chip
              key={f}
              active={state === f}
              onClick={() => {
                setState(f)
                setOpen(null)
              }}
            >
              {f !== 'All' && <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${STATE_INFO[f].bar}`} />}
              {f} <span className="opacity-60">({stateCount(f)})</span>
            </Chip>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <table className="w-full text-left text-sm">
          <thead className="hidden border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 md:table-header-group">
            <tr>
              <th scope="col" className="px-4 py-3">Ecosystem</th>
              <th scope="col" className="px-4 py-3">Agility Level</th>
              <th scope="col" className="px-4 py-3">Progress</th>
              <th scope="col" className="px-4 py-3">New Scheme Status</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Details</span></th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {rows.length === 0 && (
              <tr className="block md:table-row">
                <td colSpan={5} className="block px-4 py-8 text-center text-slate-400 md:table-cell">
                  No ecosystems match these filters.
                </td>
              </tr>
            )}
            {rows.map((e) => {
              const isOpen = open === e.name
              return (
                <Fragment key={e.name}>
                  <tr
                    onClick={() => setOpen(isOpen ? null : e.name)}
                    className="grid cursor-pointer grid-cols-[1fr_auto] gap-x-3 gap-y-2 border-b border-slate-800/70 px-4 py-3 transition hover:bg-slate-800/40 md:table-row md:p-0"
                  >
                    <td className="md:px-4 md:py-3">
                      <div className="font-semibold text-slate-100">{e.name}</div>
                      <div className="text-xs text-slate-500">{e.ticker}</div>
                    </td>
                    <td className="col-start-1 flex flex-wrap items-center gap-2 md:table-cell md:px-4 md:py-3">
                      <LevelBadge level={e.level} />
                      <div className="hidden text-xs text-slate-500 md:mt-1 md:block">{LEVEL_INFO[levelKey(e.level)].short}</div>
                    </td>
                    <td className="col-start-1 flex items-center gap-3 md:table-cell md:px-4 md:py-3">
                      <StateBadge state={e.state} />
                      <div className="md:mt-2">
                        <ProgressMeter state={e.state} />
                      </div>
                    </td>
                    <td className="col-start-1 text-slate-300 md:table-cell md:px-4 md:py-3">
                      {e.pqShort}
                    </td>
                    <td className="col-start-2 row-start-1 text-right md:table-cell md:px-4 md:py-3">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${e.name}`}
                        onClick={(ev) => {
                          ev.stopPropagation()
                          setOpen(isOpen ? null : e.name)
                        }}
                        className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                      >
                        <span className={`inline-block transition ${isOpen ? 'rotate-180' : ''}`}>▾</span>
                      </button>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="block border-b border-slate-800/70 bg-slate-950/60 md:table-row">
                      <td colSpan={5} className="block px-4 py-5 md:table-cell">
                        <Details e={e} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">Select a row to see how the rating was made and its sources.</p>
    </div>
  )
}

function Details({ e }: { e: Ecosystem }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <p className="text-slate-200">{e.summary}</p>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Current Schemes</dt>
            <dd className="text-slate-300">{e.currentSchemes}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Post-Quantum Work</dt>
            <dd className="text-slate-300">{e.pqSchemes}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">How New Schemes Are Added</dt>
            <dd className="text-slate-300">{e.mechanism}</dd>
          </div>
          {e.contractWorkaround && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Contract Workaround</dt>
              <dd className="text-slate-300">{e.contractWorkaround}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Rating Notes</dt>
            <dd className="text-slate-400">{e.ratingNotes}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Research Confidence</dt>
            <dd className="capitalize text-slate-300">{e.confidence}</dd>
          </div>
        </dl>
      </div>
      <div className="space-y-4">
        {e.keyMilestones.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Key Milestones</h4>
            <ol className="mt-2 space-y-1.5 border-l border-slate-700 pl-4 text-sm">
              {e.keyMilestones.map((m) => (
                <li key={m.date + m.event}>
                  <span className="font-mono text-xs text-emerald-300">{m.date}</span>{' '}
                  <span className="text-slate-300">{m.event}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Sources</h4>
          <ul className="mt-2 space-y-1 text-sm">
            {e.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
                  {s.title}
                </a>
                {s.date !== 'unknown' && <span className="text-xs text-slate-500"> ({s.date})</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
