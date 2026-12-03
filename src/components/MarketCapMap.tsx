import { useId, useMemo, useRef, useState } from 'react'
import { chainLogo } from '../data/chainLogos'
import { COVERAGE, ecosystems } from '../data/ecosystems'
import {
  CAP_HEIGHT, CAP_LOGO_RADIUS, CAP_PLOT, MARKET_CAP_MAP_TITLE, agilityScore, createMarketCapMap, type MarketCapMarker,
  MAP_WIDTH, marketCapLabel, marketCapTick, type ScoreScale,
} from '../data/marketCapChart'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'
import { LEVEL_INFO, levelKey } from '../data/status'
import { PROGRESS_STATES, type AgilityLevel, type Ecosystem } from '../data/types'
import { ChainDialog, MapDialog, MarkerButton } from './MapInteractions'
import { RatingsFilters } from './RatingsFilters'
import { MapLogo } from './MapLogo'
import { useRatingsMotion } from './useRatingsMotion'

const AXIS_HELP = {
  linear: 'Higher agility scores sit to the right. Larger market caps sit lower on a log scale.',
  even: 'Score groups have equal spacing. Larger market caps sit lower on a log scale.',
} satisfies Record<ScoreScale, string>
const POSITION_HELP = 'Dots show the exact positions of logos moved to make room.'
const SOURCE = `Market caps come from CoinMarketCap for ${COVERAGE.date}.`
const maps = { linear: createMarketCapMap(ecosystems, 'linear'), even: createMarketCapMap(ecosystems, 'even') }
const bounds = { x: 0, y: 0, width: MAP_WIDTH, height: CAP_HEIGHT }
const levels: AgilityLevel[] = [3, 2, 1]
const marketCapNotes = ecosystems.flatMap((chain) => chain.marketCapNote ? [{ chain, ...chain.marketCapNote }] : [])
  .sort((a, b) => a.chain.name.localeCompare(b.chain.name, 'en'))

const SCORE_GUIDE_TITLE = 'How the Score Works'
const toolbarButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:border-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300 disabled:opacity-50'

function ScoreGuide() {
  return (
    <>
      <p className="mb-3 text-sm text-slate-300">Progress earns up to 50 points. Level 1 and Level 2 earn a larger bonus once upgrades go live.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-300">
          <thead>
            <tr className="text-slate-100">
              <th scope="col" className="pb-1 text-left">Progress</th>
              {levels.map((level) => <th key={level} scope="col" className="px-1 pb-1">{LEVEL_INFO[levelKey(level)].label}</th>)}
            </tr>
          </thead>
          <tbody>
            {PROGRESS_STATES.map((state) => (
              <tr key={state} className="border-t border-slate-800">
                <th scope="row" className="py-1 text-left font-medium">{state}</th>
                {levels.map((level) => <td key={level} className="text-center tabular-nums">{agilityScore({ level, state })}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-slate-300">The linear scale shows the size of each score difference. Even Score Spacing puts the same gap between distinct scores.</p>
      {marketCapNotes.length > 0 && <div className="mt-5 border-t border-slate-800 pt-4 text-sm text-slate-300">
        <h4 className="font-semibold text-slate-100">Market Cap Coverage</h4>
        <p className="mt-1">CoinMarketCap ranks assets. The ratings table also covers selected chains outside the top {COVERAGE.cutoff}. The chains below stay in the table and have no point on the map for {COVERAGE.date}.</p>
        <ul className="mt-3 space-y-2">
          {marketCapNotes.map(({ chain, reason, url }) => <li key={chain.name} className="flex items-start gap-2">
            <img src={chainLogo(chain)} alt="" width="24" height="24" className="size-6 shrink-0 rounded-full bg-white object-cover" />
            <div>
              <a href={url} target="_blank" rel="noreferrer" className="font-semibold text-sky-300 hover:underline">{chain.name}</a>
              <p>{reason}</p>
            </div>
          </li>)}
        </ul>
      </div>}
    </>
  )
}

export function MarketCapMap({ labelledBy }: { labelledBy: string }) {
  const [filters, setFilters] = useState<RatingFilters>({ level: 'All', state: 'All' })
  const [scale, setScale] = useState<ScoreScale>('linear')
  return (
    <>
      <RatingsFilters filters={filters} onChange={setFilters} />
      <MarketCapChart key={`${filters.level}/${filters.state}`} chains={matchingEcosystems(ecosystems, filters)}
        labelledBy={labelledBy} scale={scale} onScaleChange={setScale} />
    </>
  )
}

function MarketCapChart({ chains, labelledBy, scale, onScaleChange }: {
  chains: Ecosystem[]; labelledBy: string; scale: ScoreScale; onScaleChange: (scale: ScoreScale) => void
}) {
  const [selected, setSelected] = useState<MarketCapMarker>()
  const [active, setActive] = useState<string>()
  const [showScoreGuide, setShowScoreGuide] = useState(false)
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  const plot = useRef<HTMLDivElement>(null)
  const artwork = useRef<SVGSVGElement>(null)
  const clip = useId()
  const map = maps[scale]
  const markers = useMemo(() => {
    const names = new Set(chains.map((chain) => chain.name))
    return map.markers.filter(({ chain }) => names.has(chain.name))
  }, [chains, map])
  useRatingsMotion(plot, markers, active ?? selected?.chain.name)
  const { left, right, top, bottom } = CAP_PLOT
  const downloadLabel = download === 'busy' ? 'Preparing Image' : 'Download Image'

  async function saveImage() {
    if (!artwork.current) return
    const svg = artwork.current.cloneNode(true) as SVGSVGElement
    setDownload('busy')
    try {
      const { downloadRatingsChart } = await import('./downloadRatingsChart')
      await downloadRatingsChart(svg, markers.length, map.markers.length, AXIS_HELP[scale], POSITION_HELP, {
        title: MARKET_CAP_MAP_TITLE, source: SOURCE, scope: 'Plotted Chains',
        filename: scale === 'even' ? 'crypto-agility-by-market-cap-even-spacing.png' : 'crypto-agility-by-market-cap.png',
      })
      setDownload('idle')
    } catch {
      setDownload('error')
    }
  }

  return (
    <>
      <figure aria-labelledby={labelledBy} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <figcaption className="grid grid-cols-[1fr_auto] items-start gap-3 p-4 md:p-5">
          <div className="text-sm text-slate-300">
            <p>{AXIS_HELP[scale]}</p>
            <p>{POSITION_HELP}</p>
            <p className="text-slate-400">Each point uses its associated asset’s market cap from <a href={COVERAGE.rankingUrl} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">CoinMarketCap</a> on {COVERAGE.date}.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label={downloadLabel} title={downloadLabel}
              disabled={download === 'busy' || markers.length === 0} onClick={saveImage} className={toolbarButton}>
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                {download === 'busy'
                  ? <path className="origin-center motion-safe:animate-spin" d="M12 3a9 9 0 1 1-9 9" />
                  : <path d="M12 3v12m-5-5 5 5 5-5M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />}
              </svg>
            </button>
            <button type="button" aria-label={SCORE_GUIDE_TITLE} title={SCORE_GUIDE_TITLE} aria-haspopup="dialog"
              onClick={() => setShowScoreGuide(true)} className={toolbarButton}>
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" />
              </svg>
            </button>
          </div>
          <label className="col-span-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-slate-200">
            <input type="checkbox" role="switch" checked={scale === 'even'} className="peer sr-only"
              onChange={(event) => onScaleChange(event.currentTarget.checked ? 'even' : 'linear')} />
            <span aria-hidden="true" className="relative h-5 w-10 rounded-full bg-slate-700 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-sky-600 peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-300 motion-reduce:transition-none motion-reduce:after:transition-none" />
            Even Score Spacing
          </label>
          {download === 'error' && <p role="alert" className="col-span-2 text-sm text-amber-300">The image could not be saved. Please try again.</p>}
        </figcaption>
        {markers.length > 0 ? <>
          <label className="block px-4 pb-3 text-sm text-slate-200 lg:hidden">
            View Chain Details
            <select className="mt-1 block w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-100" value=""
              onChange={(event) => setSelected(markers.find(({ chain }) => chain.name === event.currentTarget.value))}>
              <option value="" disabled>Select a Chain</option>
              {markers.toSorted((a, b) => a.chain.name.localeCompare(b.chain.name, 'en')).map(({ chain }) => (
                <option key={chain.name} value={chain.name}>{chain.name}</option>
              ))}
            </select>
          </label>
          <p className="px-4 pb-2 text-xs text-slate-400 min-[760px]:hidden">Swipe the chart to see higher scores.</p>
          <div className="overflow-x-auto">
            <div ref={plot} className="relative min-w-[720px]">
              <svg xmlns="http://www.w3.org/2000/svg" ref={artwork} aria-hidden="true" viewBox={`0 0 ${MAP_WIDTH} ${CAP_HEIGHT}`} className="block w-full" fontFamily="system-ui, sans-serif">
                <defs><clipPath id={clip}><circle r={CAP_LOGO_RADIUS} /></clipPath></defs>
                <rect width={MAP_WIDTH} height={CAP_HEIGHT} fill="#0c1423" />
                <rect x={left} y={top} width={right - left} height={bottom - top} rx="8" fill="#121e30" stroke="#38465c" />
                <g fill="#cbd5e1" fontSize="22" fontWeight="550">
                  {map.ticks.map(({ usd, y }) => <g key={usd}>
                    <path d={`M ${left} ${y} H ${right}`} stroke="#38465c" />
                    <text x={left - 12} y={y} dominantBaseline="middle" textAnchor="end">{marketCapTick.format(usd)}</text>
                  </g>)}
                  {map.scoreTicks.map(({ score, x }) => <g key={score}>
                    <path d={`M ${x} ${top} V ${bottom}`} stroke="#38465c" />
                    <text x={x} y={bottom + 28} textAnchor="middle">{score}</text>
                  </g>)}
                </g>
                <g fill="#f8fafc" fontSize="25" fontWeight="700">
                  <text transform={`translate(20 ${(top + bottom) / 2}) rotate(90)`} textAnchor="middle" dominantBaseline="middle">Market Cap (USD)</text>
                  <text x={(left + right) / 2} y={CAP_HEIGHT - 13} textAnchor="middle">{scale === 'even' ? 'Agility Score (Even Spacing)' : 'Agility Score'}</text>
                </g>
                {markers.map(({ chain, x, y, exactX, exactY }) => (
                  <g key={chain.name} stroke="#91a5c1" strokeWidth="1.5">
                    <line data-moving-leader={chain.name} x1={exactX} y1={exactY} x2={x} y2={y} />
                    <circle cx={exactX} cy={exactY} r="2" fill="#91a5c1" />
                  </g>
                ))}
                {markers.map((marker) => <MapLogo key={marker.chain.name} marker={marker} clip={clip} />)}
              </svg>
              <div className="absolute inset-0">
                {markers.map((marker) => <MarkerButton key={marker.chain.name} marker={marker} bounds={bounds} active={active === marker.chain.name}
                  setActive={setActive} select={setSelected} metrics={`${marker.score}/100 · ${marketCapLabel.format(marker.quote.usd)} (${marker.quote.symbol})`} />)}
              </div>
            </div>
          </div>
        </> : <p className="border-t border-slate-800 p-6 text-center text-sm text-slate-400">
          {chains.length ? 'The matching chains have no verified market cap for this date.' : 'No ecosystems match these filters.'}
        </p>}
      </figure>
      {showScoreGuide && <MapDialog heading={SCORE_GUIDE_TITLE} close={() => setShowScoreGuide(false)}>
        <ScoreGuide />
      </MapDialog>}
      {selected && <ChainDialog chain={selected.chain} close={() => setSelected(undefined)}>
        <dl className="mb-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-300">
          <div><dt className="font-semibold text-slate-100">Agility Score</dt><dd>{selected.score} / 100</dd></div>
          <div><dt className="font-semibold text-slate-100">Asset Market Cap</dt><dd>
            {marketCapLabel.format(selected.quote.usd)} (<a href={`https://coinmarketcap.com/currencies/${selected.quote.asset}/historical-data/`} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">{selected.quote.symbol}</a>)
          </dd></div>
        </dl>
      </ChainDialog>}
    </>
  )
}
