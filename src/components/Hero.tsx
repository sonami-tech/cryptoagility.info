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
  const total = ecosystems.length
  const counts = keys.map((k) => ecosystems.filter((e) => levelKey(e.level) === k).length)
  return (
    <div className="max-w-xl">
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-800">
        {keys.map((k, i) =>
          counts[i] ? (
            <div
              key={k}
              className={`${LEVEL_INFO[k].dot} h-full origin-left motion-safe:animate-[grow_1.2s_ease-out_both]`}
              style={{ width: `${(counts[i] / total) * 100}%`, animationDelay: `${i * 150}ms` }}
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
            <span className="block w-fit bg-gradient-to-r from-emerald-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
              Can Your Chain Adapt?
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Crypto agility is how fast a blockchain can replace a broken signature scheme. Here is how{' '}
            {ecosystems.length} major ecosystems compare.
          </p>
          <div className="mt-8">
            <LevelDistribution />
          </div>
          {/* The two section links stay together; the main action wraps below them when space runs out. */}
          <div className="mt-8 flex flex-wrap gap-2">
            <div className="flex gap-2">
              <a
                href="#why"
                className="inline-flex items-center rounded-full px-4 py-3 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-slate-600 transition hover:bg-slate-800/60 hover:ring-slate-400"
              >
                Why It Matters
              </a>
              <a
                href="#ratings"
                className="inline-flex items-center rounded-full px-4 py-3 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-slate-600 transition hover:bg-slate-800/60 hover:ring-slate-400"
              >
                How to Read
              </a>
            </div>
            <a
              href="#status"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Compare Ecosystems <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        {/* Until the hero has two columns, the graphic sits faintly behind the text instead of below it. */}
        <div className="pointer-events-none absolute top-1/2 -right-28 w-[335px] -translate-y-1/2 opacity-30 md:-right-20 md:w-[460px] lg:static lg:w-auto lg:translate-y-0 lg:opacity-100">
          <Molt />
        </div>
      </div>
    </section>
  )
}
