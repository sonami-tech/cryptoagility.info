import { Fragment, useMemo, useState } from 'react'
import { ecosystems, ISSUES_URL } from '../data/ecosystems'
import { LEVEL_INFO, STATE_INFO, levelKey } from '../data/status'
import type { Ecosystem, ProgressState } from '../data/types'
import { PROGRESS_STATES } from '../data/types'
import { LevelBadge, ProgressMeter, StateBadge } from './Badges'

type LevelFilter = 'All' | keyof typeof LEVEL_INFO
type StateFilter = 'All' | ProgressState

const LEVEL_FILTERS: LevelFilter[] = ['All', 'L1', 'L2', 'L3', 'None']
const STATE_FILTERS: StateFilter[] = ['All', ...[...PROGRESS_STATES].reverse()]

type SortKey = 'name' | 'level' | 'state'
type SortDir = 'ascending' | 'descending'
type Sort = { key: SortKey; dir: SortDir }

const SORT_COLUMNS: { key: SortKey; label: string; short: string }[] = [
  { key: 'name', label: 'Ecosystem', short: 'Name' },
  { key: 'level', label: 'Agility Level', short: 'Level' },
  { key: 'state', label: 'Progress', short: 'Progress' },
]

// First click on a column shows the most useful order: A to Z, most agile first, most progress first.
const FIRST_DIR: Record<SortKey, SortDir> = { name: 'ascending', level: 'ascending', state: 'descending' }

// Level ascending with its tie-breaks matches the original rank order, so it is the default.
const DEFAULT_SORT: Sort = { key: 'level', dir: 'ascending' }

// Lower level number means more agile. "None" sorts last.
const byLevel = (a: Ecosystem, b: Ecosystem) => (a.level ?? 4) - (b.level ?? 4)
const byState = (a: Ecosystem, b: Ecosystem) => PROGRESS_STATES.indexOf(a.state) - PROGRESS_STATES.indexOf(b.state)
const byName = (a: Ecosystem, b: Ecosystem) => a.name.localeCompare(b.name)

// The direction flips only the main key. Ties always list the most agile, most progress, then A to Z.
function compare({ key, dir }: Sort) {
  const sign = dir === 'ascending' ? 1 : -1
  return (a: Ecosystem, b: Ecosystem) => {
    if (key === 'name') return sign * byName(a, b)
    if (key === 'level') return sign * byLevel(a, b) || byState(b, a) || byName(a, b)
    return sign * byState(a, b) || byLevel(a, b) || byName(a, b)
  }
}

function SortArrow({ dir }: { dir: SortDir }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-3 w-3 shrink-0 transition-transform ${dir === 'descending' ? 'rotate-180' : ''}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6 2.5 10 8.5H2z" />
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 4.5 13 10l-5.5 5.5" />
    </svg>
  )
}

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

export function StatusTable() {
  const [level, setLevel] = useState<LevelFilter>('All')
  const [state, setState] = useState<StateFilter>('All')
  const [open, setOpen] = useState<string | null>(null)
  const [sort, setSort] = useState<Sort>(DEFAULT_SORT)

  const matchLevel = (e: Ecosystem, f: LevelFilter) => f === 'All' || levelKey(e.level) === f
  const matchState = (e: Ecosystem, f: StateFilter) => f === 'All' || e.state === f

  const rows = useMemo(
    () =>
      ecosystems
        .filter((e) => matchLevel(e, level) && matchState(e, state))
        .sort(compare(sort)),
    [level, state, sort],
  )

  const sortBy = (key: SortKey) =>
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === 'ascending' ? 'descending' : 'ascending' }
        : { key, dir: FIRST_DIR[key] },
    )

  // Counts reflect the other active filter so users see what each choice will show.
  const levelCount = (f: LevelFilter) => ecosystems.filter((e) => matchLevel(e, f) && matchState(e, state)).length
  const stateCount = (f: StateFilter) => ecosystems.filter((e) => matchLevel(e, level) && matchState(e, f)).length

  return (
    <div>
      <div className="mb-4 space-y-2 sm:space-y-3">
        <div className="flex flex-wrap items-center gap-1.5 lg:gap-2" role="group" aria-label="Filter by agility level">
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
        <div className="flex flex-wrap items-center gap-1.5 lg:gap-2" role="group" aria-label="Filter by progress state">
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

      <div className="mb-3 flex items-center gap-1.5 md:hidden" role="group" aria-label="Sort ecosystems">
        <span className="mr-1 text-xs text-slate-500" aria-hidden="true">Sort</span>
        {SORT_COLUMNS.map((c) => {
          const active = sort.key === c.key
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => sortBy(c.key)}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset transition ${
                active
                  ? 'bg-slate-800 text-slate-100 ring-slate-500'
                  : 'text-slate-400 ring-slate-800 hover:ring-slate-600'
              }`}
            >
              <span className="sr-only">Sort by </span>
              {c.short}
              {active && (
                <>
                  <span className="sr-only">, {sort.dir}</span>
                  <SortArrow dir={sort.dir} />
                </>
              )}
            </button>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <table className="w-full text-left text-sm md:table-fixed">
          {/* Fixed widths stop the columns from shifting when a row's details open. */}
          <colgroup>
            <col className="md:w-[16%] lg:w-[22%]" />
            <col className="md:w-40" />
            <col className="md:w-46 lg:w-48" />
            <col />
            <col className="md:w-14" />
          </colgroup>
          <thead className="hidden border-b border-slate-800 text-xs whitespace-nowrap uppercase tracking-wider text-slate-400 md:table-header-group">
            <tr>
              {SORT_COLUMNS.map((c) => {
                const active = sort.key === c.key
                return (
                  <th key={c.key} scope="col" className="px-2 py-1.5" aria-sort={active ? sort.dir : undefined}>
                    <button
                      type="button"
                      onClick={() => sortBy(c.key)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 uppercase tracking-wider transition hover:bg-slate-800 hover:text-slate-100 ${
                        active ? 'text-slate-100' : ''
                      }`}
                    >
                      {c.label}
                      {active && <SortArrow dir={sort.dir} />}
                    </button>
                  </th>
                )
              })}
              <th scope="col" className="px-4 py-3">Where It Stands</th>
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
                    className="grid cursor-pointer grid-cols-[auto_1fr_auto] gap-x-2 gap-y-2 border-b border-slate-800/70 px-4 py-3 transition hover:bg-slate-800/40 md:table-row md:p-0"
                  >
                    <td className="col-span-2 md:px-4 md:py-3">
                      <div className="font-semibold text-slate-100">{e.name}</div>
                      <div className="text-xs text-slate-500">{e.ticker}</div>
                    </td>
                    <td className="col-start-1 flex items-center md:table-cell md:px-4 md:py-3">
                      <LevelBadge level={e.level} />
                      <div className="hidden text-xs text-slate-500 md:mt-1 md:block">{LEVEL_INFO[levelKey(e.level)].short}</div>
                    </td>
                    <td className="col-start-2 flex items-center md:table-cell md:px-4 md:py-3">
                      <StateBadge state={e.state} />
                      {/* Phones show only the badge so level and progress fit on one line. */}
                      <div className="hidden md:mt-2 md:block">
                        <ProgressMeter state={e.state} />
                      </div>
                    </td>
                    <td className="col-span-3 text-slate-300 md:table-cell md:px-4 md:py-3">
                      <div>{e.statusNow}</div>
                      {e.statusNext && <div className="text-sm text-slate-400">{e.statusNext}</div>}
                    </td>
                    <td className="col-start-3 row-start-1 text-right md:table-cell md:px-4 md:py-3">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${e.name}`}
                        onClick={(ev) => {
                          ev.stopPropagation()
                          setOpen(isOpen ? null : e.name)
                        }}
                        className="-m-1 rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                      >
                        <Chevron open={isOpen} />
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
      <p className="mt-3 text-xs text-slate-500">
        Something out of date? Missing your favorite chain?{' '}
        <a href={ISSUES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
          Request an update
        </a>
        .
      </p>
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
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sources <span className="text-slate-600">({e.sources.length})</span>
          </h4>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm marker:text-slate-600">
            {e.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
                  {s.title}
                </a>
                {s.date && s.date !== 'unknown' && <span className="text-xs text-slate-500"> ({s.date})</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
