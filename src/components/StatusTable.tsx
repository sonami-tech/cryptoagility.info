import { Fragment, useMemo, useState } from 'react'
import { ecosystems } from '../data/ecosystems'
import { LEVEL_INFO, levelKey } from '../data/status'
import type { Ecosystem } from '../data/types'
import { PROGRESS_STATES } from '../data/types'
import { LevelBadge, ProgressMeter, StateBadge } from './Badges'

type Filter = 'All' | keyof typeof LEVEL_INFO

const FILTERS: Filter[] = ['All', 'L1', 'L2', 'L3', 'None']

// Lower level number means more agile. "None" sorts last.
function rank(e: Ecosystem) {
  const level = e.level ?? 4
  return level * 10 - PROGRESS_STATES.indexOf(e.state)
}

export function StatusTable() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<string | null>(null)

  const rows = useMemo(
    () =>
      ecosystems
        .filter((e) => filter === 'All' || levelKey(e.level) === filter)
        .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)),
    [filter],
  )

  const count = (f: Filter) =>
    f === 'All' ? ecosystems.length : ecosystems.filter((e) => levelKey(e.level) === f).length

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by agility level">
        {FILTERS.map((f) => {
          const active = filter === f
          const label = f === 'All' ? 'All' : LEVEL_INFO[f].label
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f)
                setOpen(null)
              }}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-inset transition ${
                active
                  ? 'bg-slate-100 text-slate-900 ring-slate-100'
                  : 'bg-slate-900 text-slate-300 ring-slate-700 hover:ring-slate-500'
              }`}
            >
              {label} <span className="opacity-60">({count(f)})</span>
            </button>
          )
        })}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-3">Ecosystem</th>
              <th scope="col" className="px-4 py-3">Agility Level</th>
              <th scope="col" className="px-4 py-3">Progress</th>
              <th scope="col" className="px-4 py-3">Post-Quantum Schemes</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Details</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No ecosystems match this filter.
                </td>
              </tr>
            )}
            {rows.map((e) => {
              const isOpen = open === e.name
              return (
                <Fragment key={e.name}>
                  <tr
                    onClick={() => setOpen(isOpen ? null : e.name)}
                    className={`cursor-pointer border-b border-slate-800/70 transition hover:bg-slate-800/40 ${
                      e.name === 'CKB' ? 'bg-emerald-400/[0.04]' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-100">{e.name}</div>
                      <div className="text-xs text-slate-500">{e.ticker}</div>
                    </td>
                    <td className="px-4 py-3">
                      <LevelBadge level={e.level} />
                      <div className="mt-1 text-xs text-slate-500">{LEVEL_INFO[levelKey(e.level)].short}</div>
                    </td>
                    <td className="px-4 py-3">
                      <StateBadge state={e.state} />
                      <div className="mt-2">
                        <ProgressMeter state={e.state} />
                      </div>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-slate-300">{e.pqSchemes}</td>
                    <td className="px-4 py-3 text-right">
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
                    <tr className="border-b border-slate-800/70 bg-slate-950/60">
                      <td colSpan={5} className="px-4 py-5">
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
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">How New Schemes Are Added</dt>
            <dd className="text-slate-300">{e.mechanism}</dd>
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
