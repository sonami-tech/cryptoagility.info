import { useEffect, useId, useRef, type ReactNode } from 'react'
import { LevelBadge, StateBadge } from './Badges'
import { RatingDetails } from './RatingDetails'
import { mapChainAnchor } from '../data/anchors'
import { chainLogo } from '../data/chainLogos'
import type { MarketCapMarker } from '../data/marketCapChart'
import { LEVEL_INFO, levelKey } from '../data/status'
import type { Ecosystem } from '../data/types'

type MapBounds = { x: number; y: number; width: number; height: number }

export function MapDialog({ heading, close, children }: { heading: string; close: () => void; children: ReactNode }) {
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    title.current?.focus()
    return () => el.close()
  }, [])

  function dismiss() {
    dialog.current?.close()
    close()
  }

  return (
    <dialog ref={dialog} aria-labelledby={titleId} onCancel={dismiss}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(54rem,94vw)] overflow-auto rounded-2xl border border-slate-700 bg-slate-950 p-5 text-slate-200 shadow-2xl backdrop:bg-black/75 sm:p-8">
      <div className="mb-4 flex min-h-11 items-center justify-between gap-3">
        <h3 id={titleId} tabIndex={-1} ref={title} className="text-xl font-semibold">{heading}</h3>
        <button type="button" onClick={dismiss} aria-label="Close" title="Close"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-sky-400 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-300">
          <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  )
}

export function ChainDialog({ chain, close, children }: { chain: Ecosystem; close: () => void; children: ReactNode }) {
  return (
    <MapDialog heading={chain.name} close={close}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <img src={chainLogo(chain)} alt="" width="36" height="36" className="size-9 shrink-0 rounded-full bg-white object-cover" />
        <LevelBadge level={chain.level} />
        <StateBadge state={chain.state} />
      </div>
      {children}
      <RatingDetails e={chain} anchor={mapChainAnchor(chain.name)} />
    </MapDialog>
  )
}

export function MarkerButton({ marker, bounds, active, setActive, select, metrics }: {
  marker: MarketCapMarker
  bounds: MapBounds
  active: boolean
  setActive: (name: string | undefined) => void
  select: (marker: MarketCapMarker) => void
  metrics: string
}) {
  const { chain, radius } = marker
  const level = LEVEL_INFO[levelKey(chain.level)]
  const left = (marker.x - bounds.x) / bounds.width * 100
  const top = (marker.y - bounds.y) / bounds.height * 100
  return (
    <button type="button" aria-label={`${chain.name}, ${level.label}, ${chain.state}, ${metrics}`} aria-haspopup="dialog"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(chain.name) }}
      onPointerLeave={(event) => { if (!event.currentTarget.matches(':focus-visible')) setActive(undefined) }}
      onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setActive(chain.name) }}
      onBlur={() => setActive(undefined)}
      onKeyDown={(event) => { if (event.key === 'Escape') setActive(undefined) }}
      onClick={() => { setActive(undefined); select(marker) }}
      className={`absolute rounded-full focus-visible:outline-2 focus-visible:outline-sky-300 ${active ? 'z-10 focus-visible:outline-offset-8' : ''}`}
      data-moving-button={chain.name}
      style={{ left: `${left}%`, top: `${top}%`,
        width: `${radius * 2 / bounds.width * 100}%`, height: `${radius * 2 / bounds.height * 100}%`, transform: 'translate(-50%, -50%)' }}>
      {active && <span aria-hidden="true" className={`pointer-events-none absolute w-max max-w-52 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-left text-xs text-slate-200 shadow-lg ${left > 70 ? 'right-0' : 'left-0'} ${top < 20 ? 'top-full mt-2.5' : 'bottom-full mb-2.5'}`}>
        <span className="block font-semibold">{chain.name}</span>
        {level.label} · {chain.state}
        <span className="block">{metrics}</span>
      </span>}
    </button>
  )
}
