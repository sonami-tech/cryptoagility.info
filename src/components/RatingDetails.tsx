import { chainAnchor } from '../data/anchors'
import type { Ecosystem } from '../data/types'
import { CopyLink } from './CopyLink'

const evaluationDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export function RatingDetails({ e }: { e: Ecosystem }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <p className="text-slate-200">{e.summary}</p>
          <CopyLink anchor={chainAnchor(e.name)} label={`Copy link to ${e.name}`} text="Copy Link" />
        </div>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Last Evaluated</dt>
            <dd className="text-slate-300">
              <time dateTime={e.evaluatedOn}>{evaluationDate.format(new Date(e.evaluatedOn))}</time>
            </dd>
          </div>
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
