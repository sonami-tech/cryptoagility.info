import { useId, useMemo, useRef, useState } from 'react'
import { COVERAGE, ecosystems } from '../data/ecosystems'
import {
  CAP_HEIGHT, CAP_LOGO_RADIUS, CAP_PLOT, CAP_SCORE_TICKS, MARKET_CAP_MAP_TITLE, agilityScore, createMarketCapMap,
  marketCapLabel, marketCapTick, marketQuote, scoreX,
} from '../data/marketCapChart'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'
import { MAP_WIDTH } from '../data/ratingsChart'
import { LEVEL_INFO, levelKey } from '../data/status'
import { PROGRESS_STATES, type AgilityLevel, type Ecosystem } from '../data/types'
import { ChainDialog, MarkerButton } from './MapInteractions'
import { RatingsFilters } from './RatingsFilters'
import { MapLogo } from './RatingsMapArtwork'
import { useRatingsMotion } from './useRatingsMotion'

const AXIS_HELP = 'Higher agility scores sit to the right. Larger market caps sit lower on a log scale.'
const POSITION_HELP = 'Dots show the exact positions of logos moved to make room.'
const SOURCE = `Market caps come from CoinMarketCap for ${COVERAGE.date}.`
const map = createMarketCapMap(ecosystems)
const bounds = { x: 0, y: 0, width: MAP_WIDTH, height: CAP_HEIGHT }
const levels: AgilityLevel[] = [3, 2, 1]

function ScoreGuide() {
  return (
    <details className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <summary className="font-semibold text-slate-200">How the Score Works</summary>
      <p className="my-3 text-sm text-slate-300">Progress earns up to 50 points. Level 1 and Level 2 earn a larger bonus once upgrades go live.</p>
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
    </details>
  )
}

export function MarketCapMap({ labelledBy }: { labelledBy: string }) {
  const [filters, setFilters] = useState<RatingFilters>({ level: 'All', state: 'All' })
  return (
    <>
      <RatingsFilters filters={filters} onChange={setFilters} />
      <MarketCapChart key={`${filters.level}/${filters.state}`} chains={matchingEcosystems(ecosystems, filters)} labelledBy={labelledBy} />
      <ScoreGuide />
    </>
  )
}

function MarketCapChart({ chains, labelledBy }: { chains: Ecosystem[]; labelledBy: string }) {
  const [selected, setSelected] = useState<Ecosystem>()
  const [active, setActive] = useState<string>()
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  const plot = useRef<HTMLDivElement>(null)
  const artwork = useRef<SVGSVGElement>(null)
  const clip = useId()
  const markers = useMemo(() => {
    const names = new Set(chains.map((chain) => chain.name))
    return map.markers.filter(({ chain }) => names.has(chain.name))
  }, [chains])
  useRatingsMotion(plot, markers, undefined, active ?? selected?.name)
  const unplotted = chains.filter((chain) => !marketQuote(chain)).toSorted((a, b) => a.name.localeCompare(b.name, 'en'))
  const selectedQuote = selected && marketQuote(selected)
  const { left, right, top, bottom } = CAP_PLOT

  async function saveImage() {
    if (!artwork.current) return
    const svg = artwork.current.cloneNode(true) as SVGSVGElement
    setDownload('busy')
    try {
      const { downloadRatingsChart } = await import('./downloadRatingsChart')
      await downloadRatingsChart(svg, markers.length, map.markers.length, AXIS_HELP, POSITION_HELP, {
        title: MARKET_CAP_MAP_TITLE, filename: 'crypto-agility-by-market-cap.png', source: SOURCE, scope: 'Plotted Chains',
      })
      setDownload('idle')
    } catch {
      setDownload('error')
    }
  }

  return (
    <>
      <figure aria-labelledby={labelledBy} className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/60">
        <figcaption className="flex flex-wrap items-start justify-between gap-3 p-4 md:p-5">
          <div className="text-sm text-slate-300">
            <p>{AXIS_HELP}</p>
            <p>{POSITION_HELP}</p>
            <p className="text-slate-400">Each point uses its associated asset’s market cap from <a href={COVERAGE.rankingUrl} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">CoinMarketCap</a> on {COVERAGE.date}.</p>
          </div>
          {markers.length > 0 && <button type="button" disabled={download === 'busy'} onClick={saveImage}
            className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:border-sky-400 disabled:opacity-60">
            {download === 'busy' ? 'Preparing Image' : 'Download Image'}
          </button>}
          {download === 'error' && <p role="alert" className="w-full text-sm text-amber-300">The image could not be saved. Please try again.</p>}
        </figcaption>
        {markers.length > 0 ? <>
          <label className="block px-4 pb-3 text-sm text-slate-200 lg:hidden">
            View Chain Details
            <select className="mt-1 block w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-100" value=""
              onChange={(event) => setSelected(markers.find(({ chain }) => chain.name === event.currentTarget.value)?.chain)}>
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
                  {CAP_SCORE_TICKS.map((score) => <g key={score}>
                    <path d={`M ${scoreX(score)} ${top} V ${bottom}`} stroke="#38465c" />
                    <text x={scoreX(score)} y={bottom + 28} textAnchor="middle">{score}</text>
                  </g>)}
                </g>
                <g fill="#f8fafc" fontSize="25" fontWeight="700">
                  <text x={left} y={top - 15}>Market Cap (USD)</text>
                  <text x={(left + right) / 2} y={CAP_HEIGHT - 13} textAnchor="middle">Agility Score →</text>
                </g>
                {markers.map(({ chain, x, y, exactX, exactY }) => (
                  <g key={chain.name} stroke="#91a5c1" strokeWidth="1.5">
                    <line data-moving-leader={chain.name} x1={exactX} y1={exactY} x2={x} y2={y} />
                    <circle cx={exactX} cy={exactY} r="2" fill="#91a5c1" />
                  </g>
                ))}
                {markers.map((marker) => <MapLogo key={marker.chain.name} marker={marker} clip={clip} ink="#bfdbfe" />)}
              </svg>
              <div className="absolute inset-0">
                {markers.map((marker) => <MarkerButton key={marker.chain.name} marker={marker} bounds={bounds} active={active === marker.chain.name}
                  setActive={setActive} select={setSelected} metrics={`${marker.score}/100 · ${marketCapLabel.format(marker.quote.usd)} (${marker.quote.symbol})`} />)}
              </div>
            </div>
          </div>
          <p className="p-4 text-sm text-slate-400">Select a chain to view its score, market cap, and sources.</p>
        </> : <p className="border-t border-slate-800 p-6 text-center text-sm text-slate-400">
          {chains.length ? 'The matching chains have no verified market cap for this date.' : 'No ecosystems match these filters.'}
        </p>}
        {unplotted.length > 0 && <div className="border-t border-slate-800 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-100">Chains Without a Verified Market Cap</h3>
          <ul className="flex flex-wrap gap-2">
            {unplotted.map((chain) => <li key={chain.name}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(chain)}
                className="rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-100 hover:border-sky-400">{chain.name}</button>
            </li>)}
          </ul>
        </div>}
      </figure>
      {selected && <ChainDialog chain={selected} close={() => setSelected(undefined)}>
        <dl className="mb-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-300">
          <div><dt className="font-semibold text-slate-100">Agility Score</dt><dd>{agilityScore(selected)} / 100</dd></div>
          <div><dt className="font-semibold text-slate-100">Asset Market Cap</dt><dd>{selectedQuote ? <>
            {marketCapLabel.format(selectedQuote.usd)} (<a href={`https://coinmarketcap.com/currencies/${selectedQuote.asset}/historical-data/`} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">{selectedQuote.symbol}</a>)
          </> : 'Unavailable'}</dd></div>
        </dl>
      </ChainDialog>}
    </>
  )
}
