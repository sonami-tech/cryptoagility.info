import { useEffect, useRef, useState } from 'react'
import type { Ecosystem } from '../data/types'
import { LEVEL_INFO, STATE_INFO } from '../data/status'
import { CHART_LEVELS, chainInitials, chartRows } from '../data/ratingsChart'
import { chainLogo } from '../data/chainLogos'
import { LevelBadge, StateBadge } from './Badges'
import { RatingDetails } from './RatingDetails'

type Group = { title: string; members: Ecosystem[] }
type Selection = { group?: Group; chain?: Ecosystem }

function ChainButton({ chain, select }: { chain: Ecosystem; select: () => void }) {
  const logo = chainLogo(chain)
  return (
    <button type="button" onClick={select} className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-2 py-1 text-left text-xs text-slate-200 hover:border-sky-400 hover:text-white">
      {logo ? <img src={logo} width="18" height="18" alt="" className="size-[18px] shrink-0 rounded-full bg-white object-contain" /> :
        <span aria-hidden="true" className="grid size-[18px] shrink-0 place-items-center rounded-full bg-slate-700 text-[9px] font-bold">{chainInitials(chain.name)}</span>}
      {chain.name}
    </button>
  )
}

function ChartDialog({ initial, close }: { initial: Selection; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [chain, setChain] = useState(initial.chain)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => { title.current?.focus() }, [chain])
  function dismiss() {
    dialog.current?.close()
    close()
  }
  return (
    <dialog ref={dialog} aria-labelledby="chart-dialog-title" onCancel={dismiss}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(54rem,94vw)] overflow-auto rounded-2xl border border-slate-700 bg-slate-950 p-5 text-slate-200 shadow-2xl backdrop:bg-black/75 sm:p-8">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 id="chart-dialog-title" tabIndex={-1} ref={title} className="text-xl font-semibold">{chain?.name ?? initial.group?.title}</h3>
        <button type="button" onClick={dismiss} className="rounded-lg bg-slate-800 px-3 py-1 text-sm">Close</button>
      </div>
      {chain ? <>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {initial.group && <button type="button" onClick={() => setChain(undefined)} className="rounded-lg bg-slate-800 px-3 py-1 text-sm">Back to Group</button>}
          <LevelBadge level={chain.level} /><StateBadge state={chain.state} />
        </div>
        <RatingDetails e={chain} />
      </> : <div className="flex flex-wrap gap-2">
        {initial.group?.members.map((e) => <ChainButton key={e.name} chain={e} select={() => setChain(e)} />)}
      </div>}
    </dialog>
  )
}

export function RatingsChart({ ecosystems }: { ecosystems: Ecosystem[] }) {
  const [selection, setSelection] = useState<Selection | null>(null)
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  async function saveImage() {
    setDownload('busy')
    try {
      const { downloadRatingsChart } = await import('./downloadRatingsChart')
      await downloadRatingsChart(ecosystems)
      setDownload('idle')
    } catch {
      setDownload('error')
    }
  }
  if (!ecosystems.length) return <p className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-slate-400">No ecosystems match these filters.</p>
  return (
    <figure aria-labelledby="chart-title" className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
      <figcaption className="flex flex-wrap items-start justify-between gap-3 p-4 md:p-5">
        <div>
          <h3 id="chart-title" className="text-lg font-semibold text-white">Crypto Agility and Progress</h3>
          <p className="mt-1 text-sm text-slate-400">Chains in each cell share both ratings.</p>
          <p className="text-sm text-slate-400 md:hidden">Tap a count to explore the chains.</p>
        </div>
        <button type="button" disabled={download === 'busy'} onClick={saveImage} className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:border-sky-400 disabled:opacity-60">{download === 'busy' ? 'Preparing Image' : 'Download Image'}</button>
        {download === 'error' && <p role="alert" className="w-full text-sm text-amber-300">The image could not be saved. Please try again.</p>}
      </figcaption>
      <table className="w-full table-fixed border-collapse text-center text-xs" aria-labelledby="chart-title">
        <colgroup><col className="w-[28%] md:w-28" />{CHART_LEVELS.map((key) => <col key={key} />)}</colgroup>
        <thead>
          <tr className="bg-slate-800/60 text-slate-200"><td /><th colSpan={4} className="py-2 text-sm">Crypto Agility <span aria-hidden="true">→</span></th></tr>
          <tr><th className="p-1 text-slate-300">Progress <span aria-hidden="true">↑</span></th>
            {CHART_LEVELS.map((level) => <th key={level} scope="col" className="border-l border-slate-800 px-0.5 py-2 text-slate-300">
              <span className={`mx-auto mb-1.5 block h-1 w-6 rounded-full ${LEVEL_INFO[level].dot}`} />
              {LEVEL_INFO[level].label}<span className="mt-1 hidden font-normal text-slate-400 md:block">{LEVEL_INFO[level].short}</span>
            </th>)}
          </tr>
        </thead>
        <tbody>{chartRows(ecosystems).map(({ state, cells }) => <tr key={state}>
          <th scope="row" className="border-t border-slate-800 px-1 py-3 font-medium text-slate-300">
            <span className={`mx-auto mb-2 block h-1 w-6 rounded-full ${STATE_INFO[state].bar}`} />{state}
          </th>
          {cells.map(({ level, members }) => {
            const title = `${LEVEL_INFO[level].short} · ${state}`
            return <td key={level} className={`border-l border-t border-slate-800 p-1.5 md:p-2 ${members.length ? 'bg-slate-800/40' : ''}`}>
              {members.length ? <>
                <button type="button" aria-label={`${title}: ${members.length} ${members.length === 1 ? 'chain' : 'chains'}`} onClick={() => setSelection({ group: { title, members } })} className="min-h-11 w-full rounded-lg bg-slate-800 font-semibold text-sky-200 hover:bg-slate-700 md:hidden">{members.length}</button>
                <div className="hidden md:block">
                  <p className="mb-2 font-medium text-slate-400">{members.length} {members.length === 1 ? 'Chain' : 'Chains'}</p>
                  <div className="flex flex-wrap justify-center gap-1.5">{members.map((e) => <ChainButton key={e.name} chain={e} select={() => setSelection({ chain: e })} />)}</div>
                </div>
              </> : <span className="text-slate-500">0</span>}
            </td>
          })}
        </tr>)}</tbody>
      </table>
      {selection && <ChartDialog initial={selection} close={() => setSelection(null)} />}
    </figure>
  )
}
