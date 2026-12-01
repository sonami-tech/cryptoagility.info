import { useId } from 'react'
import { Comet } from './Comet'
import { Stage } from './Stage'
import {
  C,
  EMERALD,
  ROSE,
  SKY,
  VIOLET,
  arc,
  easeIn,
  easeInOut,
  easeOut,
  f,
  mix,
  paintComet,
  polar,
  rotate,
  seg,
  smooth,
  type Paint,
} from './shared'

// "Molt". A bright core inside one thin ring. A new ring starts to grow from
// the core; the old ring cracks into three arcs that drift away and fade; the
// new ring reaches full size, settles, and its edge lights up.

const LOOP = 7
const R = 106
// Fine companion lines on each side of the ring: offset, width, opacity.
const LINES = [
  { dr: 0, w: 1.3, o: 0.62 },
  { dr: -5.5, w: 0.6, o: 0.22 },
  { dr: 5.5, w: 0.6, o: 0.12 },
] as const

// The cracks, and the gap each one opens (degrees).
const CRACKS = [-62, 58, 178]
const GAP = 0.5
// How far the rose spreads from each crack (degrees).
const TINT = 22
// The light runs this many laps per loop, so it meets itself at the seam.
const LAPS = 2
const TAIL = 120

const T = {
  born: 1.5, // new ring leaves the core
  dim: 2.3, // light on the old ring fades
  crack: 2.75, // hairlines start
  shed: 3.25, // the arcs separate
  full: 5.3, // new ring reaches full size
  lit: 4.9, // new ring's light begins
}

const head = (t: number) => -90 + (360 * LAPS * t) / LOOP

// A fine hairline across the ring with small kinks.
function crackLine(a: number) {
  const steps = [
    [-9, 0.3],
    [-4, -0.5],
    [0, 0.4],
    [4, -0.3],
    [9, 0.2],
  ]
  return steps
    .map(([dr, da], i) => {
      const [x, y] = polar(R + dr, a + da)
      return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`
    })
    .join('')
}

const FRAGMENTS = CRACKS.map((a, i) => {
  const b = (CRACKS[(i + 1) % 3] + (i === 2 ? 360 : 0)) as number
  const mid = (a + b) / 2
  return { a: a + GAP, b: b - GAP, mid }
})

const paint: Paint = (t, set) => {
  // Old ring: whole until it sheds, then three drifting arcs.
  const whole = t < T.shed
  set('old', { opacity: whole ? 1 : 0 })
  paintComet(set, 'oc', R, head(t), 1 - smooth(seg(t, T.dim, T.crack + 0.2)), TAIL)

  const warn = smooth(seg(t, T.crack - 0.1, T.shed))
  const hair = easeOut(seg(t, T.crack, T.shed - 0.05))
  const flash = Math.sin(Math.PI * seg(t, T.shed - 0.35, T.shed + 0.45))
  set('cracks', { opacity: f(t < T.crack ? 0 : (1 - smooth(seg(t, T.shed + 0.1, T.shed + 0.8))) * 0.95) })
  set('crack-line', { 'stroke-dashoffset': f(1 - hair) })
  set('spark', { opacity: f(flash * 0.9) })

  const drift = easeOut(seg(t, T.shed, LOOP - 0.4))
  const fade = 1 - easeIn(seg(t, T.shed + 0.1, LOOP - 1.4)) ** 0.7
  FRAGMENTS.forEach(({ mid }, i) => {
    const [dx, dy] = polar(38 * drift, mid, 0, 0)
    const [mx, my] = polar(R, mid)
    const spin = (i % 2 ? -1 : 1) * 4 * drift
    const transform = `translate(${f(dx)} ${f(dy)}) ${rotate(spin, mx, my)}`
    set(`frag${i}`, { transform, opacity: f(whole ? 0 : fade) })
    set(`tint${i}`, { transform, opacity: f(whole ? warn : fade) })
  })

  // New ring: grows from the core, overshoots a hair, and settles.
  const g = easeInOut(seg(t, T.born, T.full))
  const settle = 0.018 * Math.sin(Math.PI * seg(t, T.full - 0.5, T.full + 1.1)) ** 2
  const r = t < T.born ? 0 : mix(5, R, g) + R * settle
  const born = smooth(seg(t, T.born, T.born + 0.5))
  LINES.forEach(({ dr }, j) => set(`new-l${j}`, { r: f(Math.max(0.1, r + dr * g)) }))
  // The new ring is emerald while it grows and takes the settled colors at full size.
  const ripe = smooth(seg(t, T.full - 0.8, T.full + 0.6))
  set('new', { opacity: f(t < T.born ? 0 : born) })
  set('new-young', { opacity: f(1 - ripe) })
  set('new-ripe', { opacity: f(ripe) })
  paintComet(set, 'nc', Math.max(r, 1), head(t), smooth(seg(t, T.lit, T.full + 0.9)), TAIL)

  // Core: steady glow that swells while it gives off the new ring.
  const swell = Math.sin(Math.PI * seg(t, T.born - 0.6, T.born + 1.4)) ** 2
  set('core', { transform: `translate(${C} ${C}) scale(${f(1 + 0.35 * swell)}) translate(${-C} ${-C})` })
}

function Band({ k, r, stroke, widen = 1 }: { k?: string; r: number; stroke: string; widen?: number }) {
  return (
    <g fill="none" stroke={stroke}>
      <circle data-k={k ? `${k}0` : undefined} cx={C} cy={C} r={r} strokeWidth="8" strokeOpacity="0.05" />
      <circle data-k={k ? `${k}0` : undefined} cx={C} cy={C} r={r} strokeWidth="3.5" strokeOpacity="0.08" />
      {LINES.map(({ dr, w, o }, j) => (
        <circle key={j} data-k={k ? `${k}${j}` : undefined} cx={C} cy={C} r={Math.max(0.1, r + dr)} strokeWidth={w * widen} strokeOpacity={o} />
      ))}
    </g>
  )
}

export function Molt() {
  const id = useId()
  return (
    <Stage paint={paint} loop={LOOP} still={3.9}>
      <defs>
        <linearGradient id={`${id}-ring`} gradientUnits="userSpaceOnUse" x1={C - R} y1={C - R} x2={C + R} y2={C + R}>
          <stop offset="0.1" stopColor={EMERALD} />
          <stop offset="0.5" stopColor={SKY} />
          <stop offset="0.9" stopColor={VIOLET} />
        </linearGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.3" stopColor={SKY} stopOpacity="0.35" />
          <stop offset="1" stopColor={EMERALD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={SKY} stopOpacity="0.12" />
          <stop offset="1" stopColor={SKY} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-spark`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor={ROSE} stopOpacity="0.6" />
          <stop offset="1" stopColor={ROSE} stopOpacity="0" />
        </radialGradient>
        {/* Rose at each broken end, fading along the arc. */}
        {FRAGMENTS.flatMap(({ a, b }, i) =>
          [
            [a, a + TINT],
            [b, b - TINT],
          ].map(([from, to], e) => {
            const [x1, y1] = polar(R, from)
            const [x2, y2] = polar(R, to)
            return (
              <linearGradient key={`${i}${e}`} id={`${id}-tint${i}${e}`} gradientUnits="userSpaceOnUse" x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)}>
                <stop offset="0" stopColor={ROSE} />
                <stop offset="1" stopColor={ROSE} stopOpacity="0" />
              </linearGradient>
            )
          }),
        )}
      </defs>

      <circle cx={C} cy={C} r={R * 1.25} fill={`url(#${id}-halo)`} />

      {/* Old ring, whole. */}
      <g data-k="old">
        <Band r={R} stroke={`url(#${id}-ring)`} />
      </g>
      <Comet k="oc" id={id} />

      {/* Old ring, shed as three arcs. The tint shows on the whole ring before it breaks. */}
      {FRAGMENTS.map(({ a, b }, i) => (
        <g key={i} data-k={`frag${i}`} opacity={0}>
          <g fill="none" stroke={`url(#${id}-ring)`} strokeLinecap="round">
            {LINES.map(({ dr, w, o }, j) => (
              <path key={j} d={arc(R + dr, a, b)} strokeWidth={w} strokeOpacity={o} />
            ))}
          </g>
        </g>
      ))}
      {FRAGMENTS.map(({ a, b }, i) => (
        <g key={i} data-k={`tint${i}`} opacity={0} fill="none" strokeLinecap="round">
          {LINES.map(({ dr, w }, j) => (
            <g key={j} strokeWidth={w + 0.3}>
              <path d={arc(R + dr, a, a + TINT)} stroke={`url(#${id}-tint${i}0)`} />
              <path d={arc(R + dr, b - TINT, b)} stroke={`url(#${id}-tint${i}1)`} />
            </g>
          ))}
        </g>
      ))}
      <g data-k="cracks" opacity={0} fill="none" stroke={ROSE} strokeLinecap="round" strokeLinejoin="round">
        {CRACKS.map((a, i) => (
          <g key={i}>
            <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="3" strokeOpacity="0.25" />
            <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="0.9" />
          </g>
        ))}
        {CRACKS.map((a, i) => {
          const [x, y] = polar(R, a)
          return <circle key={i} data-k="spark" cx={f(x)} cy={f(y)} r="12" fill={`url(#${id}-spark)`} stroke="none" opacity={0} />
        })}
      </g>

      {/* New ring. */}
      <g data-k="new" opacity={0}>
        <g data-k="new-young">
          <Band k="new-l" r={0} stroke={EMERALD} widen={1.15} />
        </g>
        <g data-k="new-ripe" opacity={0}>
          <Band k="new-l" r={0} stroke={`url(#${id}-ring)`} />
        </g>
      </g>
      <Comet k="nc" id={id} />

      <g data-k="core">
        <circle cx={C} cy={C} r="26" fill={`url(#${id}-core)`} />
        <circle cx={C} cy={C} r="2.6" fill="#fff" />
      </g>
    </Stage>
  )
}
