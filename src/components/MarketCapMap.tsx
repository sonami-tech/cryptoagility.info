import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { SECTIONS, mapChainAnchor } from '../data/anchors'
import { chainLogo } from '../data/chainLogos'
import { COVERAGE, ecosystems } from '../data/ecosystems'
import {
  CAP_HEIGHT, CAP_LOGO_RADIUS, CAP_PLOT, MARKET_CAP_MAP_TITLE, agilityScore, createMarketCapMap,
  MAP_WIDTH, marketCapLabel, marketCapTick, type MarketCapScales, type MarketCapMarker,
} from '../data/marketCapChart'
import { matchingEcosystems, type RatingFilters } from '../data/ratingFilters'
import { LEVEL_INFO, levelKey } from '../data/status'
import { PROGRESS_STATES, type AgilityLevel, type Ecosystem } from '../data/types'
import { ChainDialog, MapDialog, MarkerButton } from './MapInteractions'
import { RatingsFilters } from './RatingsFilters'
import { MapLogo } from './MapLogo'
import { UpdatePrompt } from './UpdatePrompt'
import { useRatingsMotion } from './useRatingsMotion'

const defaultScales: MarketCapScales = { score: 'linear', cap: 'log' }
const bounds = { x: 0, y: 0, width: MAP_WIDTH, height: CAP_HEIGHT }
const levels: AgilityLevel[] = [3, 2, 1]
const marketCapNotes = ecosystems.flatMap((chain) => chain.marketCapNote ? [{ chain, ...chain.marketCapNote }] : [])
  .sort((a, b) => a.chain.name.localeCompare(b.chain.name, 'en'))

const NO_FILTERS: RatingFilters = { level: 'All', state: 'All' }
const MAP_CHAIN_BY_ANCHOR = new Map(ecosystems.filter((e) => e.marketCapAsset !== null).map((e) => [mapChainAnchor(e.name), e.name]))
const linkedMapChain = () => MAP_CHAIN_BY_ANCHOR.get(decodeURIComponent(location.hash.slice(1)))

const SCORE_GUIDE_TITLE = 'How the Score Works'
const toolbarButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:border-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300 disabled:opacity-50'

function ScoreGuide() {
  return (
    <>
      <p className="mb-3 text-sm text-slate-300">Progress earns up to 30 points. Level 1 adds a bonus of up to 70 points, and Level 2 adds half of it. The bonus rewards the engineering a flexible design needs, and it grows most once a new scheme is live. Level 3 gets no bonus, and None scores 0.</p>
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
      <p className="mt-4 text-sm text-slate-300">A scheme added after launch also counts toward Progress. It is In Development once its verifier ships, Partially Live once a transfer uses it, Fully Operational once any user has a documented route, and Mature after three years of steady use.</p>
      <p className="mt-4 text-sm text-slate-300">Linear scales give equal space to equal differences. Log scales give equal space to equal ratios. Score 0 has its own lane.</p>
      {marketCapNotes.length > 0 && <div className="mt-5 border-t border-slate-800 pt-4 text-sm text-slate-300">
        <h4 className="font-semibold text-slate-100">Market Cap Coverage</h4>
        <p className="mt-1">CoinMarketCap ranks assets. The ratings table also covers selected chains outside the top {COVERAGE.cutoff}. The chains below appear only in the table.</p>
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

function AxisSwitch({ label, checked, change }: { label: string; checked: boolean; change: (checked: boolean) => void }) {
  return (
    <label className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
      <input type="checkbox" role="switch" checked={checked} className="peer sr-only"
        onChange={(event) => change(event.currentTarget.checked)} />
      <span aria-hidden="true" className="relative h-5 w-9 shrink-0 rounded-full bg-slate-700 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-sky-600 peer-checked:after:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-300 motion-reduce:transition-none motion-reduce:after:transition-none" />
      {label}
    </label>
  )
}

export function MarketCapMap({ labelledBy }: { labelledBy: string }) {
  const [filters, setFilters] = useState<RatingFilters>(NO_FILTERS)
  const [scales, setScales] = useState(defaultScales)
  const [selected, setSelected] = useState<string>()

  // A map chain link such as #map-bitcoin opens that chain's map details, even when filters would hide it.
  useEffect(() => {
    function openFromHash() {
      const name = linkedMapChain()
      if (!name) return
      setFilters(NO_FILTERS)
      setSelected(name)
      document.getElementById(SECTIONS.map)?.scrollIntoView({ block: 'start' })
    }
    openFromHash()
    addEventListener('hashchange', openFromHash)
    return () => removeEventListener('hashchange', openFromHash)
  }, [])

  function changeFilters(next: RatingFilters) {
    setFilters(next)
    setSelected(undefined)
  }

  // Leave the chain link so the same link opens the chain again later.
  function closeChain() {
    setSelected(undefined)
    if (linkedMapChain()) history.replaceState(null, '', `#${SECTIONS.map}`)
  }

  return (
    <>
      <RatingsFilters filters={filters} onChange={changeFilters} />
      <MarketCapChart key={`${filters.level}/${filters.state}`} chains={matchingEcosystems(ecosystems, filters)}
        labelledBy={labelledBy} scales={scales} changeScales={setScales}
        selectedName={selected} select={setSelected} closeChain={closeChain} />
      <UpdatePrompt />
    </>
  )
}

function MarketCapChart({ chains, labelledBy, scales, changeScales, selectedName, select, closeChain }: {
  chains: Ecosystem[]; labelledBy: string; scales: MarketCapScales; changeScales: (scales: MarketCapScales) => void
  selectedName: string | undefined; select: (name: string) => void; closeChain: () => void
}) {
  const [active, setActive] = useState<string>()
  const [showScoreGuide, setShowScoreGuide] = useState(false)
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle')
  const plot = useRef<HTMLDivElement>(null)
  const artwork = useRef<SVGSVGElement>(null)
  const clip = useId()
  const map = useMemo(() => createMarketCapMap(ecosystems, chains, scales), [chains, scales])
  const { markers, zeroLane } = map
  const selected = markers.find(({ chain }) => chain.name === selectedName)
  const highlightedName = showScoreGuide ? undefined : selected?.chain.name ?? active
  const highlighted = markers.find(({ chain }) => chain.name === highlightedName)
  // Draw the enlarged logo above its neighbors and keep the button order fixed.
  const logos = highlighted ? [...markers.filter((marker) => marker !== highlighted), highlighted] : markers
  useRatingsMotion(plot, markers, highlightedName)
  const { left, right, top, bottom } = CAP_PLOT
  const downloadLabel = download === 'busy' ? 'Preparing Image' : 'Download Image'

  function changeScale(axis: keyof MarketCapScales, checked: boolean) {
    setActive(undefined)
    changeScales({ ...scales, [axis]: checked ? 'log' : 'linear' })
  }

  async function saveImage() {
    if (!artwork.current) return
    const svg = artwork.current.cloneNode(true) as SVGSVGElement
    setDownload('busy')
    try {
      const { downloadRatingsChart } = await import('./downloadRatingsChart')
      const suffix = [scales.score === 'log' && '-log-score', scales.cap === 'linear' && '-linear-cap'].filter(Boolean).join('')
      await downloadRatingsChart(svg, {
        title: MARKET_CAP_MAP_TITLE, filename: `crypto-agility-by-market-cap${suffix}.png`,
      })
      setDownload('idle')
    } catch {
      setDownload('error')
    }
  }

  return (
    <>
      <figure aria-labelledby={labelledBy} className="@container overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5">
        <figcaption className="mb-3 space-y-2">
          <div className="grid gap-1 @min-[720px]:flex @min-[720px]:items-center @min-[720px]:justify-end @min-[720px]:gap-4">
            <div className="flex flex-wrap items-center justify-end gap-x-3">
              <AxisSwitch label="Log Agility Score" checked={scales.score === 'log'} change={(checked) => changeScale('score', checked)} />
              <AxisSwitch label="Log Market Cap" checked={scales.cap === 'log'} change={(checked) => changeScale('cap', checked)} />
            </div>
            <div className="flex items-center justify-end gap-2">
              {markers.length > 0 && <p className="mr-auto text-xs text-slate-400 @min-[720px]:hidden">Swipe to see the rest of the chart.</p>}
              <button type="button" aria-label={SCORE_GUIDE_TITLE} title={SCORE_GUIDE_TITLE} aria-haspopup="dialog"
                onClick={() => { setActive(undefined); setShowScoreGuide(true) }} className={toolbarButton}>
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" />
                </svg>
              </button>
              <button type="button" aria-label={downloadLabel} title={downloadLabel}
                disabled={download === 'busy' || markers.length === 0} onClick={saveImage} className={toolbarButton}>
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  {download === 'busy'
                    ? <path className="origin-center motion-safe:animate-spin" d="M12 3a9 9 0 1 1-9 9" />
                    : <path d="M12 3v12m-5-5 5 5 5-5M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />}
                </svg>
              </button>
            </div>
          </div>
          {download === 'error' && <p role="alert" className="text-sm text-amber-300">The image could not be saved. Please try again.</p>}
        </figcaption>
        {markers.length > 0 ? <>
          <div className="overflow-x-auto">
            <div ref={plot} className="relative min-w-[720px]">
              <svg xmlns="http://www.w3.org/2000/svg" ref={artwork} aria-hidden="true" viewBox={`0 0 ${MAP_WIDTH} ${CAP_HEIGHT}`} className="block w-full" fontFamily="system-ui, sans-serif">
                <defs><clipPath id={clip}><circle r={CAP_LOGO_RADIUS} /></clipPath></defs>
                <rect width={MAP_WIDTH} height={CAP_HEIGHT} fill="#0c1423" />
                <rect x={left} y={top} width={right - left} height={bottom - top} rx="8" fill="#121e30" stroke="#38465c" />
                <rect x={zeroLane.left + 1} y={top + 1} width={zeroLane.width - 2} height={bottom - top - 2} rx="7" fill="#1d293c" />
                <g fill="#cbd5e1" fontSize="22" fontWeight="550">
                  {map.ticks.map(({ usd, y }) => <g key={usd}>
                    <path d={`M ${left} ${y} H ${right}`} stroke="#2d3c51" />
                    <text x={left - 12} y={y} dominantBaseline="middle" textAnchor="end">{marketCapTick.format(usd)}</text>
                  </g>)}
                  {map.scoreTicks.map(({ score, x }) => <g key={score}>
                    <path d={`M ${x} ${top} V ${bottom}`} stroke="#2d3c51" />
                    <text x={x} y={bottom + 28} textAnchor="middle">{score}</text>
                  </g>)}
                </g>
                <path d={`M ${zeroLane.divider} ${top} V ${bottom}`} stroke="#6c809e" strokeDasharray="5 5" />
                <g fill="#f8fafc" fontSize="25" fontWeight="700">
                  <text x={zeroLane.center} y={top - 15} textAnchor="middle">Score 0</text>
                  <text transform={`translate(20 ${(top + bottom) / 2}) rotate(90)`} textAnchor="middle" dominantBaseline="middle">Market Cap (USD, {scales.cap === 'log' ? 'Log Scale' : 'Linear Scale'})</text>
                  <text x={map.positiveScoreCenter} y={CAP_HEIGHT - 13} textAnchor="middle">Agility Score ({scales.score === 'log' ? 'Log Scale' : 'Linear Scale'})</text>
                </g>
                {logos.map((marker) => <MapLogo key={marker.chain.name} marker={marker} clip={clip} enlarged={marker === highlighted} />)}
              </svg>
              <div className="absolute inset-0">
                {markers.map((marker) => <MarkerButton key={marker.chain.name} marker={marker} bounds={bounds} active={active === marker.chain.name}
                  setActive={setActive} select={(marker: MarketCapMarker) => select(marker.chain.name)} metrics={`${marker.score}/100 · ${marketCapLabel.format(marker.quote.usd)} (${marker.quote.symbol})`} />)}
              </div>
            </div>
          </div>
        </> : <p className="border-t border-slate-800 p-6 text-center text-sm text-slate-400">
          {chains.length ? 'The matching chains have no verified market cap in the snapshot.' : 'No ecosystems match these filters.'}
        </p>}
      </figure>
      {showScoreGuide && <MapDialog heading={SCORE_GUIDE_TITLE} close={() => setShowScoreGuide(false)}>
        <ScoreGuide />
      </MapDialog>}
      {selected && <ChainDialog chain={selected.chain} close={closeChain}>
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
