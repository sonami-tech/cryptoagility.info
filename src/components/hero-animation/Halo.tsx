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
  clamp,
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

// "Halo". Identical thin rings, evenly spaced like growth rings, each with a
// slow light along its edge. The outermost ring cracks and sheds; every ring
// moves out one step, and a new ring is born at the core.

const LOOP = 7
const COUNT = 5
const R0 = 27
const STEP = 25
// Radius of each slot, from the core out.
const radius = (p: number) => R0 + STEP * (p - 1)
const OUTER = radius(COUNT)

// The light turns this far per loop, so ring k+1 at the start is ring k at the end.
const TURN = 360 + 52
const TAIL = 150

// Crack positions on the outer ring and the gap each opens (degrees).
const CRACKS = [-58, 34, 128, 214]
const GAP = 0.6
const TINT = 18

const T = {
  crack: 0.7, // hairlines start
  shed: 1.45, // the arcs separate
  move: 1.25, // rings start to move out
  rest: 4.9, // rings reach their new places
}

// Ring brightness by position: born from nothing at the core, brightest near
// it, dimmer with age. Position 0 is the core and COUNT is the outer ring.
const ringAlpha = (p: number) => (p < 1 ? smooth(clamp(p)) : mix(1, 0.42, (p - 1) / (COUNT - 1)))
const lightAlpha = (p: number) => (p < 1 ? smooth(clamp(p)) ** 2 : mix(0.95, 0.5, (p - 1) / (COUNT - 1)))

const FRAGMENTS = CRACKS.map((a, i) => {
  const b = CRACKS[(i + 1) % CRACKS.length] + (i === CRACKS.length - 1 ? 360 : 0)
  return { a: a + GAP, b: b - GAP, mid: (a + b) / 2 }
})

function crackLine(a: number) {
  const steps = [
    [-7, 0.3],
    [-3, -0.4],
    [0, 0.3],
    [3, -0.3],
    [7, 0.2],
  ]
  return steps
    .map(([dr, da], i) => {
      const [x, y] = polar(OUTER + dr, a + da)
      return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`
    })
    .join('')
}

const paint: Paint = (t, set) => {
  const move = easeInOut(seg(t, T.move, T.rest))
  // Slot k sits at position k + move. The outer slot cracks instead of moving.
  for (let k = 0; k < COUNT; k++) {
    const p = k + move
    const r = Math.max(0.1, p < 1 ? R0 * easeOut(p) : radius(p))
    set(`ring${k}`, { r: f(r), 'stroke-opacity': f(ringAlpha(p)) })
    const head = -90 + 52 * k + (TURN * t) / LOOP
    paintComet(set, `light${k}`, Math.max(r, 1), head, lightAlpha(p), TAIL)
  }

  const whole = t < T.shed
  set(`ring${COUNT}`, { 'stroke-opacity': f(whole ? ringAlpha(COUNT) : 0) })
  const outerHead = -90 + 52 * COUNT + (TURN * t) / LOOP
  paintComet(set, `light${COUNT}`, OUTER, outerHead, lightAlpha(COUNT) * (1 - smooth(seg(t, 0, T.crack + 0.3))), TAIL)

  const warn = smooth(seg(t, T.crack - 0.1, T.shed))
  const hair = easeOut(seg(t, T.crack, T.shed - 0.05))
  const flash = Math.sin(Math.PI * seg(t, T.shed - 0.3, T.shed + 0.45))
  set('cracks', { opacity: f(t < T.crack ? 0 : 1 - smooth(seg(t, T.shed + 0.1, T.shed + 0.8))) })
  set('crack-line', { 'stroke-dashoffset': f(1 - hair) })
  set('spark', { opacity: f(flash * 0.85) })

  const drift = easeOut(seg(t, T.shed, LOOP))
  const fade = 1 - easeIn(seg(t, T.shed + 0.2, T.rest + 0.6)) ** 0.6
  FRAGMENTS.forEach(({ mid }, i) => {
    const [dx, dy] = polar(26 * drift, mid, 0, 0)
    const [mx, my] = polar(OUTER, mid)
    const spin = (i % 2 ? -1 : 1) * 3 * drift
    const transform = `translate(${f(dx)} ${f(dy)}) ${rotate(spin, mx, my)}`
    set(`frag${i}`, { transform, opacity: f(whole ? 0 : fade * ringAlpha(COUNT)) })
    set(`tint${i}`, { transform, opacity: f(whole ? warn : fade) })
  })

  const swell = Math.sin(Math.PI * seg(t, T.move - 0.3, T.move + 1.6)) ** 2
  set('core', { transform: `translate(${C} ${C}) scale(${f(1 + 0.3 * swell)}) translate(${-C} ${-C})` })
}

export function Halo() {
  const id = useId()
  const ring = `url(#${id}-ring)`
  return (
    <Stage paint={paint} loop={LOOP} still={2.6}>
      <defs>
        <linearGradient id={`${id}-ring`} gradientUnits="userSpaceOnUse" x1={C - OUTER} y1={C - OUTER} x2={C + OUTER} y2={C + OUTER}>
          <stop offset="0.12" stopColor={EMERALD} />
          <stop offset="0.5" stopColor={SKY} />
          <stop offset="0.88" stopColor={VIOLET} />
        </linearGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.3" stopColor={SKY} stopOpacity="0.35" />
          <stop offset="1" stopColor={EMERALD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={SKY} stopOpacity="0.14" />
          <stop offset="0.6" stopColor={VIOLET} stopOpacity="0.05" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-spark`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor={ROSE} stopOpacity="0.6" />
          <stop offset="1" stopColor={ROSE} stopOpacity="0" />
        </radialGradient>
        {FRAGMENTS.flatMap(({ a, b }, i) =>
          [
            [a, a + TINT],
            [b, b - TINT],
          ].map(([from, to], e) => {
            const [x1, y1] = polar(OUTER, from)
            const [x2, y2] = polar(OUTER, to)
            return (
              <linearGradient key={`${i}${e}`} id={`${id}-tint${i}${e}`} gradientUnits="userSpaceOnUse" x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)}>
                <stop offset="0" stopColor={ROSE} />
                <stop offset="1" stopColor={ROSE} stopOpacity="0" />
              </linearGradient>
            )
          }),
        )}
      </defs>

      <circle cx={C} cy={C} r={OUTER + 20} fill={`url(#${id}-halo)`} />

      {/* Identical rings. Slot COUNT is the outer ring while it is still whole. */}
      <g fill="none" stroke={ring}>
        {Array.from({ length: COUNT + 1 }, (_, k) => (
          <g key={k}>
            <circle data-k={`ring${k}`} cx={C} cy={C} r={k ? radius(k) : 0.1} strokeWidth="4" strokeOpacity="0" opacity="0.1" />
            <circle data-k={`ring${k}`} cx={C} cy={C} r={k ? radius(k) : 0.1} strokeWidth="1.1" strokeOpacity="0" />
          </g>
        ))}
      </g>
      {Array.from({ length: COUNT + 1 }, (_, k) => (
        <Comet key={k} k={`light${k}`} id={id} scale={0} />
      ))}

      {/* The outer ring, shed as arcs. */}
      {FRAGMENTS.map(({ a, b }, i) => (
        <g key={i} data-k={`frag${i}`} opacity={0} fill="none" stroke={ring}>
          <path d={arc(OUTER, a, b)} strokeWidth="4" strokeOpacity="0.1" />
          <path d={arc(OUTER, a, b)} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      {FRAGMENTS.map(({ a, b }, i) => (
        <g key={i} data-k={`tint${i}`} opacity={0} fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d={arc(OUTER, a, a + TINT)} stroke={`url(#${id}-tint${i}0)`} />
          <path d={arc(OUTER, b - TINT, b)} stroke={`url(#${id}-tint${i}1)`} />
        </g>
      ))}
      <g data-k="cracks" opacity={0} fill="none" stroke={ROSE} strokeLinecap="round" strokeLinejoin="round">
        {CRACKS.map((a, i) => (
          <g key={i}>
            <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="3" strokeOpacity="0.25" />
            <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="0.8" />
          </g>
        ))}
        {CRACKS.map((a, i) => {
          const [x, y] = polar(OUTER, a)
          return <circle key={i} data-k="spark" cx={f(x)} cy={f(y)} r="11" fill={`url(#${id}-spark)`} stroke="none" opacity={0} />
        })}
      </g>

      <g data-k="core">
        <circle cx={C} cy={C} r="22" fill={`url(#${id}-core)`} />
        <circle cx={C} cy={C} r="2.4" fill="#fff" />
      </g>
    </Stage>
  )
}
