import { useLayoutEffect, useRef } from 'react'
import { ecosystems } from '../data/ecosystems'
import { Molt } from './hero-animation/Molt'
import { LEVEL_INFO, levelKey } from '../data/status'

const TITLE_MAX_PX = 64

// Grows the title until its longer line fills the column. CSS cannot measure
// text width, and that width depends on which system font the device uses.
function useFitTitle() {
  const ref = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const lines = [...el.children] as HTMLElement[]
    let lastWidth = 0
    const fit = (force = false) => {
      const width = el.clientWidth
      if (!force && width === lastWidth) return
      lastWidth = width
      el.style.fontSize = '100px'
      const widest = Math.max(...lines.map((l) => l.offsetWidth))
      const size = Math.min(TITLE_MAX_PX, (width / widest) * 100 * 0.99)
      el.style.fontSize = `${Math.floor(size * 2) / 2}px`
    }
    fit()
    const observer = new ResizeObserver(() => fit())
    observer.observe(el)
    void document.fonts.ready.then(() => fit(true))
    return () => observer.disconnect()
  }, [])
  return ref
}

function LevelDistribution() {
  const keys = ['L1', 'L2', 'L3', 'None'] as const
  const counts = keys.map((k) => ecosystems.filter((e) => levelKey(e.level) === k).length)
  return (
    <div className="max-w-xl">
      {/* Gaps split the segments, and a minimum width keeps a one-chain level visible past the rounded end. */}
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-slate-800">
        {keys.map((k, i) =>
          counts[i] ? (
            <div
              key={k}
              className={`${LEVEL_INFO[k].dot} h-full min-w-3 origin-left motion-safe:animate-[grow_1.2s_ease-out_both]`}
              style={{ flex: `${counts[i]} 1 0`, animationDelay: `${i * 150}ms` }}
            />
          ) : null,
        )}
      </div>
      <ul className="mt-3 flex flex-nowrap gap-x-1.5 whitespace-nowrap text-xs sm:gap-x-2 sm:text-sm">
        {keys.map((k, i) => (
          <li
            key={k}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 ring-1 ring-inset sm:px-2.5 ${LEVEL_INFO[k].badge}`}
          >
            {LEVEL_INFO[k].label}
            <span className="font-semibold tabular-nums text-white">{counts[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  const titleRef = useFitTitle()
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.18),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 min-w-0">
          <h1
            ref={titleRef}
            className="text-4xl font-extrabold tracking-tight whitespace-nowrap text-white"
          >
            <span className="block w-fit">Cryptography Breaks.</span>
            {/* bg-clip-text paints only inside the box, so padding keeps glyph edges from being cut off. */}
            <span className="-mb-[0.1em] block w-fit bg-gradient-to-r from-emerald-300 via-sky-300 to-violet-300 bg-clip-text pr-[0.1em] pb-[0.1em] text-transparent">
              Can Your Chain Adapt?
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Crypto agility is how fast a blockchain can replace a broken signature scheme. Here is how{' '}
            {ecosystems.length} ecosystems compare.
          </p>
          <div className="mt-8">
            <LevelDistribution />
          </div>
          {/* Keep the section links together when they wrap below the main action. */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#status"
              className="inline-flex items-center rounded-full bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Compare Chains
            </a>
            <div className="flex flex-wrap gap-x-5 text-sm font-semibold">
              <a href="#market-cap-map" className="py-2 text-slate-300 underline-offset-4 transition hover:text-white hover:underline">
                Market Cap Map
              </a>
              <a href="#ratings" className="py-2 text-slate-300 underline-offset-4 transition hover:text-white hover:underline">
                How to Read
              </a>
              <a href="#why" className="py-2 text-slate-300 underline-offset-4 transition hover:text-white hover:underline">
                Why It Matters
              </a>
            </div>
          </div>
        </div>
        {/* Until the hero has two columns, the graphic sits behind the text so it never wraps below it. */}
        <div className="pointer-events-none absolute top-1/2 -right-28 w-[335px] -translate-y-1/2 md:-right-20 md:w-[460px] lg:static lg:w-auto lg:translate-y-0">
          <Molt />
        </div>
      </div>
    </section>
  )
}
