import { useEffect, useState } from 'react'
import { ecosystems } from '../data/ecosystems'
import { LEVEL_INFO, levelKey } from '../data/status'

// Classical schemes that a large quantum computer can break.
const CLASSICAL = ['ECDSA', 'Ed25519', 'Schnorr', 'BLS', 'RSA', 'ECDH']
// Post-quantum replacements shown as they swap in.
const POST_QUANTUM = ['ML-DSA', 'SLH-DSA', 'FN-DSA', 'XMSS', 'LMS', 'ML-KEM']
// Order that slots break in, spread around the ring.
const ORDER = [0, 3, 1, 4, 2, 5]

type Slot = { name: string; phase: 'steady' | 'broken' | 'fresh' }

const initial = (): Slot[] => CLASSICAL.map((name) => ({ name, phase: 'steady' }))

function usePrefersReducedMotion() {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return reduced
}

// Each step one classical scheme breaks and a post-quantum scheme takes its place.
// After every slot is replaced, the ring holds and then starts over.
function SchemeOrbit() {
  const reduced = usePrefersReducedMotion()
  const [slots, setSlots] = useState<Slot[]>(initial)
  const [lockPulse, setLockPulse] = useState(false)

  useEffect(() => {
    if (reduced) return
    let step = 0
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
    const id = window.setInterval(() => {
      const cycle = step++ % (ORDER.length + 2)
      if (cycle >= ORDER.length) {
        if (cycle === ORDER.length + 1) setSlots(initial())
        return
      }
      const i = ORDER[cycle]
      setSlots((s) => s.map((x, j) => (j === i ? { ...x, phase: 'broken' } : x)))
      later(() => {
        setSlots((s) => s.map((x, j) => (j === i ? { name: POST_QUANTUM[i], phase: 'fresh' } : x)))
        setLockPulse(true)
        later(() => setLockPulse(false), 700)
      }, 1100)
    }, 2200)
    return () => {
      window.clearInterval(id)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [reduced])

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-[420px]" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full border border-dashed border-slate-700/70" />
      <div className="absolute inset-[22%] rounded-full border border-slate-800" />
      <div className="absolute inset-[30%] rounded-full bg-emerald-400/10 blur-2xl motion-safe:animate-pulse" />

      <div className="absolute inset-0 motion-safe:animate-[spin_80s_linear_infinite]">
        {slots.map((slot, i) => {
          const a = (i / slots.length) * 2 * Math.PI - Math.PI / 2
          return (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}
            >
              <span
                className={`block whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-xs font-semibold ring-1 transition-all duration-500 motion-safe:animate-[spin_80s_linear_infinite_reverse] ${
                  slot.phase === 'broken'
                    ? 'bg-rose-500/20 text-rose-300 line-through opacity-70 ring-rose-500/60'
                    : slot.phase === 'fresh'
                      ? 'bg-emerald-400/20 text-emerald-200 ring-emerald-400/60'
                      : 'bg-slate-800/80 text-slate-300 ring-slate-600'
                }`}
              >
                {slot.name}
              </span>
            </div>
          )
        })}
      </div>

      <svg viewBox="0 0 100 100" className="absolute left-1/2 top-1/2 w-[28%] -translate-x-1/2 -translate-y-1/2">
        <path
          d="M32 46 V32 a18 18 0 0 1 36 0 V46"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className={`transition-all duration-500 ${lockPulse ? 'stroke-emerald-300' : 'stroke-slate-400'}`}
          style={{ transform: lockPulse ? 'translateY(-4px)' : 'none' }}
        />
        <rect
          x="20"
          y="44"
          width="60"
          height="46"
          rx="10"
          className={`transition-colors duration-500 ${lockPulse ? 'fill-emerald-400' : 'fill-slate-200'}`}
        />
        <circle cx="50" cy="63" r="6" className="fill-slate-900" />
        <rect x="47" y="64" width="6" height="14" rx="3" className="fill-slate-900" />
      </svg>
    </div>
  )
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
      <ul className="mt-3 flex flex-nowrap gap-x-3 whitespace-nowrap text-xs text-slate-400 sm:gap-x-5 sm:text-sm">
        {keys.map((k, i) => (
          <li key={k} className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className={`h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${LEVEL_INFO[k].dot}`} />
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
          <h1 className="text-[clamp(1.5rem,7vw,3rem)] font-extrabold tracking-tight whitespace-nowrap text-white md:text-[clamp(1.75rem,3.8vw,2.75rem)]">
            <span className="block">Cryptography Breaks.</span>
            <span className="block bg-gradient-to-r from-emerald-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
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
          <div className="mt-8 flex flex-wrap gap-2">
            <a
              href="#status"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Compare Ecosystems <span aria-hidden="true">↓</span>
            </a>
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
        </div>
        <SchemeOrbit />
      </div>
    </section>
  )
}
