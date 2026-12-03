import { useEffect, useMemo, useRef, useState } from 'react'
import type { Ecosystem } from '../data/types'
import { ecosystems as allChains } from '../data/ecosystems'
import { MAP_AXES, MAP_WIDTH, createRatingsMap, type MapMarker, type RatingsMap as MapLayout } from '../data/ratingsChart'
import { chainLogo } from '../data/chainLogos'
import { ChainDialog, MarkerButton } from './MapInteractions'
import { RatingsFilters } from './RatingsFilters'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'
import { RatingsMapArtwork, type MapBounds } from './RatingsMapArtwork'
import { useRatingsMotion } from './useRatingsMotion'

const AXIS_HELP = 'Crypto agility measures how easily a chain can adopt a new signature scheme.'
const POSITION_HELP = 'Chains with the same ratings float together.'
const map = createRatingsMap(allChains)

export function RatingsMap({ labelledBy }: { labelledBy: string }) {
  const [filters, setFilters] = useState<RatingFilters>({ level: 'All', state: 'All' })

  return (
    <>
      <RatingsFilters filters={filters} onChange={setFilters} />
      <RatingsChart key={`${filters.level}/${filters.state}`} ecosystems={matchingEcosystems(allChains, filters)}
        map={map} labelledBy={labelledBy} />
    </>
  )
}

function RatingsChart({ ecosystems, map, labelledBy }: {
  ecosystems: Ecosystem[]; map: MapLayout; labelledBy: string
}) {
  const [selected, setSelected] = useState<Ecosystem>()
  const [active, setActive] = useState<string>()
  const [zoom, setZoom] = useState<number>()
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  const plot = useRef<HTMLDivElement>(null)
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

  const markers = useMemo(() => {
    const showing = new Set(ecosystems.map((chain) => chain.name))
    return map.markers.filter((marker) => showing.has(marker.chain.name))
  }, [ecosystems, map])
  useRatingsMotion(plot, markers, zoom, active ?? selected?.name)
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
          <button type="button" disabled={download === 'busy'} onClick={saveImage} className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:border-sky-400 disabled:opacity-60">{download === 'busy' ? 'Preparing Image' : 'Download Image'}</button>
        </div>
        {download === 'error' && <p role="alert" className="w-full text-sm text-amber-300">The image could not be saved. Please try again.</p>}
      </figcaption>
      <div ref={plot}>
        <div className={`relative ${group ? 'hidden lg:block' : ''}`}>
          <div className="space-y-2 px-4 pb-2 lg:hidden">{axisLabels}</div>
          <div className="map-overview relative">
            <RatingsMapArtwork map={map} markers={markers} svgRef={artwork} />
            <div className="absolute inset-0 hidden lg:block">{interactiveMarkers(markers, bounds)}</div>
            <div className="absolute inset-0 lg:hidden">
              {quadrants.map((q, i) => (
                <div key={q.name} className="absolute"
                  style={{ left: `${q.x / MAP_WIDTH * 100}%`, top: `${q.y / map.height * 100}%`, width: '50%', height: `${q.height / map.height * 100}%` }}>
                  <span className={`pointer-events-none absolute z-10 max-w-[calc(100%-1rem)] rounded-sm bg-slate-950/95 px-1 text-xs font-semibold ${q.x > 0 ? 'right-2 text-right' : 'left-2'} ${q.y === map.split ? 'bottom-2' : 'top-2'}`}
                    style={{ color: q.ink }}>{q.name}</span>
                  {q.markers.length > 0 && (
                    <button type="button" aria-label={`${q.name}: ${q.markers.length} ${q.markers.length === 1 ? 'chain' : 'chains'}`}
                      onClick={(event) => { quadrantButton.current = event.currentTarget; updateZoom(i) }}
                      className="absolute inset-0 hover:bg-slate-950/30 focus-visible:outline-2 focus-visible:outline-sky-300" />
                  )}
                </div>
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
              <RatingsMapArtwork map={map} markers={group.markers} bounds={group} />
              <div className="absolute inset-0">{interactiveMarkers(group.markers, group)}</div>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 p-4">
            {group.markers.toSorted((a, b) => a.chain.name.localeCompare(b.chain.name, 'en')).map(({ chain }) => (
              <li key={chain.name}>
                <button type="button" aria-haspopup="dialog" onClick={() => setSelected(chain)} className="flex min-h-11 items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100">
                  {chainLogo(chain) && <img src={chainLogo(chain)} alt="" width="20" height="20" className="size-5 rounded-full bg-white object-cover" />}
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
