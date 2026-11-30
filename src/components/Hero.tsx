import { ecosystems } from '../data/ecosystems'
import { HeroAnimationPreview } from './hero-animation/PreviewSwitch'
import { LEVEL_INFO, levelKey } from '../data/status'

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
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-400">
        {keys.map((k, i) => (
          <li key={k} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${LEVEL_INFO[k].dot}`} />
            {LEVEL_INFO[k].label}
            <span className="font-semibold text-slate-200">{counts[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.18),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">Crypto Agility Tracker</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Every Algorithm Breaks.{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
              Can Your Chain Switch?
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Crypto agility is how fast a blockchain can replace a broken signature scheme. Here is how{' '}
            {ecosystems.length} major ecosystems compare.
          </p>
          <div className="mt-8">
            <LevelDistribution />
          </div>
          <a
            href="#status"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Compare Ecosystems <span aria-hidden="true">↓</span>
          </a>
        </div>
        <HeroAnimationPreview />
      </div>
    </section>
  )
}
