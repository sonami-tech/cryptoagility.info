import { useEffect, useRef, useState } from 'react'
import type { Ecosystem } from '../data/types'
import { ecosystems as allChains } from '../data/ecosystems'
import { LEVEL_INFO, levelKey } from '../data/status'
import { MAP_AXES, MAP_WIDTH, MARKER_FONT, MARKER_HEIGHT, createRatingsMap, type MapMarker, type RatingsMap as MapLayout } from '../data/ratingsChart'
import { chainLogo } from '../data/chainLogos'
import { LevelBadge, StateBadge } from './Badges'
import { RatingDetails } from './RatingDetails'
import { RatingsFilters } from './RatingsFilters'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'
import { RatingsMapArtwork, type MapBounds } from './RatingsMapArtwork'

function ChainDialog({ chain, close }: { chain: Ecosystem; close: () => void }) {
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
    <dialog ref={dialog} aria-labelledby="chart-dialog-title" onCancel={dismiss}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(54rem,94vw)] overflow-auto rounded-2xl border border-slate-700 bg-slate-950 p-5 text-slate-200 shadow-2xl backdrop:bg-black/75 sm:p-8">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 id="chart-dialog-title" tabIndex={-1} ref={title} className="text-xl font-semibold">{chain.name}</h3>
        <button type="button" onClick={dismiss} className="rounded-lg bg-slate-800 px-3 py-1 text-sm">Close</button>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <LevelBadge level={chain.level} />
        <StateBadge state={chain.state} />
      </div>
      <RatingDetails e={chain} />
    </dialog>
  )
}

function MarkerButton({ marker, bounds, active, setActive, select }: {
  marker: MapMarker
  bounds: MapBounds
  active: boolean
  setActive: (name: string | undefined) => void
  select: (chain: Ecosystem) => void
}) {
  const { chain } = marker
  const level = LEVEL_INFO[levelKey(chain.level)]
  const left = (marker.x - bounds.x) / bounds.width * 100
  return (
    <button type="button" aria-label={`${chain.name}, ${level.label}, ${chain.state}`} aria-haspopup="dialog"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(chain.name) }}
      onPointerLeave={(event) => { if (!event.currentTarget.matches(':focus-visible')) setActive(undefined) }}
      onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setActive(chain.name) }}
      onBlur={() => setActive(undefined)}
      onKeyDown={(event) => { if (event.key === 'Escape') setActive(undefined) }}
      onClick={() => { setActive(undefined); select(chain) }}
      className={`absolute rounded-full focus-visible:outline-2 focus-visible:outline-sky-300 ${active ? 'z-10 bg-white/10' : ''}`}
      style={{ left: `${left}%`, top: `${(marker.y - bounds.y - MARKER_HEIGHT / 2) / bounds.height * 100}%`,
        width: `${marker.width / bounds.width * 100}%`, height: `${MARKER_HEIGHT / bounds.height * 100}%` }}>
      {active && <span aria-hidden="true" className={`pointer-events-none absolute bottom-full mb-1 w-max max-w-52 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-left text-xs text-slate-200 shadow-lg ${left > 70 ? 'right-0' : 'left-0'}`}>
        <span className="block font-semibold">{chain.name}</span>
        {level.label} · {chain.state}
      </span>}
    </button>
  )
}

const AXIS_HELP = 'Crypto agility measures how easily a chain can adopt a new signature scheme.'
const POSITION_HELP = 'Chains cluster by rating. Spacing within a rating keeps names readable.'

// Keep the prerendered map and first client render identical until the browser can measure the labels.
const initialMap = createRatingsMap(allChains, (label) => label.length * 9)

export function RatingsMap({ labelledBy }: { labelledBy: string }) {
  const [filters, setFilters] = useState<RatingFilters>({ level: 'All', state: 'All' })
  const [paused, setPaused] = useState(false)
  const [map, setMap] = useState(initialMap)

  useEffect(() => {
    let mounted = true
    void document.fonts.ready.then(() => {
      if (!mounted) return
      const context = document.createElement('canvas').getContext('2d')
      if (!context) return
      context.font = MARKER_FONT
      setMap(createRatingsMap(allChains, (label) => context.measureText(label).width))
    })
    return () => { mounted = false }
  }, [])

  return (
    <>
      <RatingsFilters filters={filters} onChange={setFilters} />
      <RatingsChart key={`${filters.level}/${filters.state}`} ecosystems={matchingEcosystems(allChains, filters)}
        map={map} labelledBy={labelledBy} paused={paused} toggleMotion={() => setPaused((value) => !value)} />
    </>
  )
}

function RatingsChart({ ecosystems, map, labelledBy, paused, toggleMotion }: {
  ecosystems: Ecosystem[]; map: MapLayout; labelledBy: string; paused: boolean; toggleMotion: () => void
}) {
  const [selected, setSelected] = useState<Ecosystem>()
  const [active, setActive] = useState<string>()
  const [zoom, setZoom] = useState<number>()
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  const artwork = useRef<SVGSVGElement>(null)
  const quadrantButton = useRef<HTMLButtonElement>(null)
  const overviewButton = useRef<HTMLButtonElement>(null)
  const updateZoom = (value?: number) => {
    setActive(undefined)
    setZoom(value)
  }
  useEffect(() => {
    if (zoom !== undefined) overviewButton.current?.focus()
    else quadrantButton.current?.focus()
  }, [zoom])

  const showing = new Set(ecosystems.map((chain) => chain.name))
  const markers = map.markers.filter((marker) => showing.has(marker.chain.name))
  const quadrants = map.quadrants.map((q, i) => ({ ...q, markers: markers.filter((marker) => marker.quadrant === i) }))
  const group = zoom === undefined ? undefined : quadrants[zoom]
  const bounds = { x: 0, y: 0, width: MAP_WIDTH, height: map.height }
  async function saveImage() {
    if (!artwork.current) return
    const svg = artwork.current.cloneNode(true) as SVGSVGElement
    setDownload('busy')
    try {
      const { downloadRatingsChart } = await import('./downloadRatingsChart')
      await downloadRatingsChart(svg, ecosystems.length, allChains.length, AXIS_HELP, POSITION_HELP)
      setDownload('idle')
    } catch {
      setDownload('error')
    }
  }
  if (!ecosystems.length) return <p className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-slate-400">No ecosystems match these filters.</p>

  const interactiveMarkers = (markers: MapMarker[], bounds: MapBounds) => markers.map((marker) => (
    <MarkerButton key={marker.chain.name} marker={marker} bounds={bounds} active={active === marker.chain.name} setActive={setActive} select={setSelected} />
  ))
  const axisLabels = <>
    <p className="text-center text-sm font-semibold text-slate-100">{MAP_AXES.top} ↑</p>
    <div className="flex flex-wrap justify-between gap-1 text-xs font-semibold text-slate-200">
      <p>← {MAP_AXES.left}</p><p className="text-right">{MAP_AXES.right} →</p>
    </div>
  </>
  return (
    <figure aria-labelledby={labelledBy} className="rounded-2xl border border-slate-800 bg-slate-900/60">
      <figcaption className="flex flex-wrap items-start justify-between gap-3 p-4 md:p-5">
        <div>
          <p className="text-sm text-slate-300">{AXIS_HELP}</p>
          <p className="text-sm text-slate-400">{POSITION_HELP}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={paused} onClick={toggleMotion} className="map-motion-control rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:border-sky-400">Pause Motion</button>
          <button type="button" disabled={download === 'busy'} onClick={saveImage} className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:border-sky-400 disabled:opacity-60">{download === 'busy' ? 'Preparing Image' : 'Download Image'}</button>
        </div>
        {download === 'error' && <p role="alert" className="w-full text-sm text-amber-300">The image could not be saved. Please try again.</p>}
      </figcaption>
      <div className={paused ? 'map-paused' : undefined}>
        <div className={`relative ${group ? 'hidden lg:block' : ''}`}>
          <div className="space-y-2 px-4 pb-2 lg:hidden">{axisLabels}</div>
          <div className="map-overview relative">
            <RatingsMapArtwork map={map} markers={markers} active={active} svgRef={artwork} />
            <div className="absolute inset-0 hidden lg:block">{interactiveMarkers(markers, bounds)}</div>
            <div className="absolute inset-0 lg:hidden">
              {quadrants.map((q, i) => q.markers.length > 0 && (
                <button key={q.name} type="button" aria-label={`${q.name}: ${q.markers.length} chains`}
                  onClick={(event) => { quadrantButton.current = event.currentTarget; updateZoom(i) }}
                  className="absolute flex flex-col items-center justify-center gap-1.5 px-2 text-center hover:bg-slate-950/30 focus-visible:outline-2 focus-visible:outline-sky-300"
                  style={{ left: `${q.x / MAP_WIDTH * 100}%`, top: `${q.y / map.height * 100}%`, width: '50%', height: `${q.height / map.height * 100}%` }}>
                  <span className="rounded-full border border-slate-300/50 bg-slate-950/90 px-3 py-1 text-sm font-bold text-white">{q.markers.length}</span>
                  <span className="max-w-36 rounded-sm bg-slate-950/95 px-1 text-xs font-semibold" style={{ color: q.ink }}>{q.name}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="px-4 py-2 text-center text-sm font-semibold text-slate-100 lg:hidden">↓ {MAP_AXES.bottom}</p>
        </div>
        {group && <div className="lg:hidden">
          <div className="flex flex-wrap items-center gap-3 px-4 pb-4">
            <button type="button" ref={overviewButton} onClick={() => updateZoom()} className="rounded-lg border border-slate-600 px-3 py-2 text-sm text-slate-100">Back to Map</button>
            <h4 className="text-sm font-semibold" style={{ color: group.ink }}>{group.name}</h4>
          </div>
          <p className="mx-4 mb-2 text-xs text-slate-400 min-[580px]:hidden">Swipe the map to see the full quadrant.</p>
          <div className="overflow-x-auto">
            <div className="relative min-w-[540px]">
              <RatingsMapArtwork map={map} markers={group.markers} active={active} bounds={group} />
              <div className="absolute inset-0">{interactiveMarkers(group.markers, group)}</div>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 p-4">
            {group.markers.toSorted((a, b) => a.chain.name.localeCompare(b.chain.name, 'en')).map(({ chain }) => (
              <li key={chain.name}>
                <button type="button" aria-haspopup="dialog" onClick={() => setSelected(chain)} className="flex min-h-11 items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100">
                  {chainLogo(chain) && <img src={chainLogo(chain)} alt="" width="20" height="20" className="rounded-full bg-white" />}
                  {chain.name}
                </button>
              </li>
            ))}
          </ul>
        </div>}
      </div>
      <p className="p-4 text-sm text-slate-400">
        <span className="lg:hidden">Tap a quadrant to zoom in. </span>Select a chain to view its ratings and sources.
      </p>
      {selected && <ChainDialog chain={selected} close={() => setSelected(undefined)} />}
    </figure>
  )
}
