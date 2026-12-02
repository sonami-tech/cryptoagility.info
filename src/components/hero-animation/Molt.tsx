import { useId } from 'react'
import { Canvas, Comet, Dust, Layer } from './Kit'
import { Stage } from './Stage'
import {
  C,
  EMERALD,
  ROSE,
  SKY,
  VIOLET,
  arc,
  bump,
  cssMove,
  easeIn,
  easeOut,
  f,
  mix,
  polar,
  random,
  seg,
  smooth,
  svgMove,
  type Paint,
} from './shared'

// "Molt". A bright core inside one thin ring. A new ring grows from the core;
// the old ring cracks, and its pieces spread out as one widening ring that
// fades; the new ring grows slowly, speeds up, overshoots a little, and its edge lights up. The new
// ring ends where the old one started, so the last frame is the first frame.

const LOOP = 7
const R = 106
// Lines that make up the ring: offset from its radius, width, opacity.
const LINES = [
  { dr: 0, w: 1.3, o: 0.62 },
  { dr: -5.5, w: 0.6, o: 0.22 },
  { dr: 5.5, w: 0.6, o: 0.12 },
] as const
// Soft halo lines under the ring: width, opacity.
const GLOW = [
  [8, 0.05],
  [3.5, 0.08],
] as const

// Two laps per loop, so the light meets itself at the seam.
const head = (t: number) => -90 + (720 * t) / LOOP
const TAIL = 120

// Crack angles, the rose spread from each crack, and the shed ring's growth.
const CRACKS = [-62, 58, 178]
const TINT = 22
const GROW = 38
// Each broken end pulls back from its crack by this many degrees: at once, then as it grows.
const GAP = 0.5
const SHRINK = 4.5
const DUST = 6
const GLINTS = 7

const T = {
  born: 1.0, // new ring leaves the core
  full: 4.7, // new ring first reaches full size
  dim: 2.3, // the old ring's light starts to fade
  crack: 2.75, // hairlines start
  shed: 3.25, // the pieces separate
  gone: 5.6, // the pieces have faded out
  lit: [4.4, 5.6], // the new ring's light fades in
  glow: [4.0, 5.6], // the new ring glows once
  rest: 6.2, // the new ring has settled
}
// The new ring's growth: share of a constant slow speed, and how sharply it then speeds up.
const CRAWL = 0.45
const RUSH = 5
// Settle after full size: damping and wobble rate.
const DAMP = 5
const WOBBLE = 7
const ARRIVE = (CRAWL + (1 - CRAWL) * RUSH) / (T.full - T.born)

// Size of the new ring from 0 to 1. It starts slow, speeds up, then overshoots
// and settles with the speed it arrived at, so the motion has no sudden stop.
function growth(t: number) {
  if (t >= T.rest) return 1
  if (t >= T.full) {
    const s = t - T.full
    return 1 + (ARRIVE / WOBBLE) * Math.exp(-DAMP * s) * Math.sin(WOBBLE * s)
  }
  const u = seg(t, T.born, T.full)
  return CRAWL * u + (1 - CRAWL) * u ** RUSH
}

// The pieces of the old ring, between the cracks.
const PIECES = CRACKS.map((a, i) => ({ a, b: CRACKS[(i + 1) % CRACKS.length] + (i === CRACKS.length - 1 ? 360 : 0) }))

// Radius of the shed ring, and how far each end has pulled back, t seconds into the loop.
const shedRadius = (t: number) => R + GROW * easeOut(seg(t, T.shed, LOOP))
const pullBack = (t: number) => GAP + SHRINK * easeOut(seg(t, T.shed, T.shed + 1.6))

// Dust: motes that leave the broken ends, drift out, twinkle, and fade.
const rnd = random(11)
const MOTES = CRACKS.flatMap((a) =>
  Array.from({ length: DUST }, () => {
    const off = (rnd() - 0.5) * 2 * TINT * 0.6
    const born = T.shed - 0.1 + rnd() * 1.2
    return {
      angle: a + off,
      dr: (rnd() - 0.5) * 5,
      dir: a + off + (rnd() - 0.5) * 80,
      dist: 7 + rnd() * 22,
      born,
      life: Math.min(1.3 + rnd() * 1.7, LOOP - 0.1 - born),
      twinkle: 2 + rnd() * 3,
      phase: rnd(),
      size: 0.4 + rnd() * 0.45,
      color: Math.abs(off) < TINT * 0.25 || rnd() < 0.5 ? ROSE : '#fff',
    }
  }),
)

// Glints: brief sparkles on the new ring as it grows.
const SPARKLES = Array.from({ length: GLINTS }, (_, i) => ({
  angle: (360 / GLINTS) * i + rnd() * 40,
  at: mix(T.born + 0.5, T.rest - 0.7, (i + rnd() * 0.8) / GLINTS),
  size: 0.6 + rnd() * 0.4,
}))

const paint: Paint = (t, set) => {
  // New ring: grows from the core to full size.
  const p = growth(t)
  const r = R * p
  LINES.forEach(({ dr }, j) => set(`new-${j}`, { r: f(Math.max(0.1, r + dr * p)) }))
  set('new-g', { r: f(Math.max(0.1, r)) })
  // Born emerald; takes the title gradient as it reaches full size.
  const shown = smooth(seg(p, 0, 0.15))
  const ripe = smooth(seg(p, 0.45, 1))
  set('new-young', { opacity: f(shown * (1 - ripe)) })
  set('new-ripe', { opacity: f(shown * ripe) })
  set('new-light', { transform: svgMove(0, 0, head(t), Math.max(p, 0.01)), opacity: f(smooth(seg(t, T.lit[0], T.lit[1]))) })
  set('ignite', { transform: cssMove(0, 0, 0, Math.max(0.8, p)), opacity: f(0.6 * bump(t, T.glow[0], T.glow[1])) })
  SPARKLES.forEach(({ angle, at }, i) => {
    const [x, y] = polar(r, angle)
    set(`glint${i}`, { transform: `translate(${f(x)} ${f(y)})`, opacity: f(bump(t, at - 0.3, at + 0.3)) })
  })

  // Old ring: whole until it sheds.
  const whole = t < T.shed
  set('old', { opacity: whole ? 1 : 0 })
  set('old-light', { transform: svgMove(0, 0, head(t), 1), opacity: f(1 - smooth(seg(t, T.dim, T.crack + 0.2))) })

  // The cracks ride outward with the gaps, then fade.
  const rs = shedRadius(t)
  set('cracks', { opacity: f(t < T.crack ? 0 : 1 - smooth(seg(t, T.shed + 0.1, T.shed + 0.7))) })
  set('crack-line', { 'stroke-dashoffset': f(1 - easeOut(seg(t, T.crack, T.shed - 0.05))) })
  set('spark', { opacity: f(0.8 * bump(t, T.shed - 0.4, T.shed + 0.5)) })
  CRACKS.forEach((a, i) => {
    const [dx, dy] = polar(rs - R, a, 0, 0)
    set(`crack${i}`, { transform: `translate(${f(dx)} ${f(dy)})` })
  })

  // The pieces stay on one circle that widens as they fade; the gaps open as the ends pull back.
  const fade = 1 - easeIn(seg(t, T.shed + 0.1, T.gone)) ** 0.7
  const soft = smooth(seg(t, T.shed + 0.2, T.gone - 0.2))
  const crisp = whole ? 0 : fade * (1 - 0.75 * soft)
  const back = whole ? GAP : pullBack(t)
  const warn = smooth(seg(t, T.crack - 0.1, T.shed))
  PIECES.forEach(({ a, b }, i) => {
    const [a0, b0] = [a + back, b - back]
    LINES.forEach(({ dr }, j) => {
      set(`piece${i}-${j}`, { d: arc(rs + dr, a0, b0) })
      set(`tint${i}-${j}-0`, { d: arc(rs + dr, a0, a0 + TINT) })
      set(`tint${i}-${j}-1`, { d: arc(rs + dr, b0 - TINT, b0) })
    })
    const ends = [
      [a0, a0 + TINT],
      [b0, b0 - TINT],
    ]
    ends.forEach(([from, to], e) => {
      const [x1, y1] = polar(rs, from)
      const [x2, y2] = polar(rs, to)
      set(`tint-grad${i}-${e}`, { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) })
    })
    set(`piece${i}`, { opacity: f(crisp) })
    set(`tint${i}`, { opacity: f(whole ? warn : crisp) })
  })
  // The soft copy is drawn once on the final gaps and scaled with the ring about its center.
  set('shed-blur', { transform: cssMove(0, 0, 0, rs / R), opacity: f(whole ? 0 : fade * soft) })

  MOTES.forEach(({ angle, dr, dir, dist, born, life, twinkle, phase }, i) => {
    const age = (t - born) / life
    if (age < 0 || age > 1) return set(`dust${i}`, { opacity: 0 })
    const [ox, oy] = polar(rs + dr, angle)
    const [vx, vy] = polar(dist * easeOut(age), dir, 0, 0)
    const shine = 0.65 + 0.35 * Math.sin(2 * Math.PI * (twinkle * age * life + phase))
    const env = smooth(seg(age, 0, 0.12)) * (1 - smooth(seg(age, 0.35, 1)))
    set(`dust${i}`, { transform: `translate(${f(ox + vx)} ${f(oy + vy)})`, opacity: f(env * shine) })
  })

  // The core brightens as it gives off the new ring.
  const swell = bump(t, T.born - 0.4, T.born + 1.4)
  set('core', { transform: svgMove(0, 0, 0, 1 + 0.3 * swell) })
  set('flash', { opacity: f(swell) })
}

// Rose at a broken end, fading along the piece. `paint` keeps it on the shed ring.
function TintGradient({ id, k, from, to }: { id: string; k?: string; from: number; to: number }) {
  const [x1, y1] = polar(R, from)
  const [x2, y2] = polar(R, to)
  return (
    <linearGradient id={id} data-k={k} gradientUnits="userSpaceOnUse" x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)}>
      <stop offset="0" stopColor={ROSE} />
      <stop offset="1" stopColor={ROSE} stopOpacity="0" />
    </linearGradient>
  )
}

function Band({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={C - R} y1={C - R} x2={C + R} y2={C + R}>
      <stop offset="0.1" stopColor={EMERALD} />
      <stop offset="0.5" stopColor={SKY} />
      <stop offset="0.9" stopColor={VIOLET} />
    </linearGradient>
  )
}

// One ring of LINES at radius r. With `k`, `paint` sets each line's radius.
function Ring({ k, r, stroke, widen = 1 }: { k?: string; r: number; stroke: string; widen?: number }) {
  return (
    <g fill="none" stroke={stroke}>
      {GLOW.map(([w, o], j) => (
        <circle key={`g${j}`} data-k={k && `${k}-g`} cx={C} cy={C} r={r} strokeWidth={w} strokeOpacity={o} />
      ))}
      {LINES.map(({ dr, w, o }, j) => (
        <circle key={j} data-k={k && `${k}-${j}`} cx={C} cy={C} r={Math.max(0.1, r + dr)} strokeWidth={w * widen} strokeOpacity={o} />
      ))}
    </g>
  )
}

export function Molt() {
  const id = useId()
  const band = `url(#${id}-band)`
  // The soft copy uses the pieces as they look once the gaps have opened.
  const back = GAP + SHRINK
  return (
    <Stage paint={paint} loop={LOOP} still={3.9}>
      {/* Ambient light behind the whole graphic. */}
      <Canvas>
        <defs>
          <radialGradient id={`${id}-ambient`}>
            <stop offset="0" stopColor={SKY} stopOpacity="0.13" />
            <stop offset="0.55" stopColor={VIOLET} stopOpacity="0.05" />
            <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r={R + 40} fill={`url(#${id}-ambient)`} />
      </Canvas>

      {/* Pre-blurred glows. They only scale and fade. */}
      <Layer k="ignite" id={id} sd={4}>
        <defs>
          <Band id={`${id}-ignite-band`} />
        </defs>
        <circle cx={C} cy={C} r={R} fill="none" stroke={`url(#${id}-ignite-band)`} strokeWidth="3" />
      </Layer>
      <Layer k="shed-blur" id={id} sd={2.2}>
        <defs>
          <Band id={`${id}-blur-band`} />
          {PIECES.map(({ a, b }, i) => (
            <g key={i}>
              <TintGradient id={`${id}-blur-tint${i}-0`} from={a + back} to={a + back + TINT} />
              <TintGradient id={`${id}-blur-tint${i}-1`} from={b - back} to={b - back - TINT} />
            </g>
          ))}
        </defs>
        {PIECES.map(({ a, b }, i) => (
          <g key={i} fill="none" strokeLinecap="round">
            {LINES.map(({ dr, w, o }, j) => (
              <g key={j} strokeWidth={w + 0.6}>
                <path d={arc(R + dr, a + back, b - back)} stroke={`url(#${id}-blur-band)`} strokeOpacity={o} />
                <path d={arc(R + dr, a + back, a + back + TINT)} stroke={`url(#${id}-blur-tint${i}-0)`} strokeWidth={w + 0.9} />
                <path d={arc(R + dr, b - back - TINT, b - back)} stroke={`url(#${id}-blur-tint${i}-1)`} strokeWidth={w + 0.9} />
              </g>
            ))}
          </g>
        ))}
      </Layer>

      <Canvas>
        <defs>
          <Band id={`${id}-band`} />
          {PIECES.map(({ a, b }, i) => (
            <g key={i}>
              <TintGradient id={`${id}-tint${i}-0`} k={`tint-grad${i}-0`} from={a + GAP} to={a + GAP + TINT} />
              <TintGradient id={`${id}-tint${i}-1`} k={`tint-grad${i}-1`} from={b - GAP} to={b - GAP - TINT} />
            </g>
          ))}
          <radialGradient id={`${id}-core`}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.12" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="0.3" stopColor={SKY} stopOpacity="0.35" />
            <stop offset="1" stopColor={EMERALD} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-flash`}>
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.35" stopColor={EMERALD} stopOpacity="0.14" />
            <stop offset="1" stopColor={EMERALD} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-spark`}>
            <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="0.25" stopColor={ROSE} stopOpacity="0.5" />
            <stop offset="1" stopColor={ROSE} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Old ring, whole. */}
        <g data-k="old">
          <Ring r={R} stroke={band} />
        </g>
        <Comet k="old-light" id={id} r={R} tail={TAIL} />

        {/* New ring. */}
        <g data-k="new-young" opacity={0}>
          <Ring k="new" r={0.1} stroke={EMERALD} widen={1.15} />
        </g>
        <g data-k="new-ripe" opacity={0}>
          <Ring k="new" r={0.1} stroke={band} />
        </g>
        <Comet k="new-light" id={id} r={R} tail={TAIL} />

        {/* Old ring, shed: pieces on one widening circle. The tint shows on the whole ring before it breaks. */}
        {PIECES.map(({ a, b }, i) => (
          <g key={i} data-k={`piece${i}`} opacity={0} fill="none" stroke={band} strokeLinecap="round">
            {LINES.map(({ dr, w, o }, j) => (
              <path key={j} data-k={`piece${i}-${j}`} d={arc(R + dr, a + GAP, b - GAP)} strokeWidth={w} strokeOpacity={o} />
            ))}
          </g>
        ))}
        {PIECES.map(({ a, b }, i) => (
          <g key={i} data-k={`tint${i}`} opacity={0} fill="none" strokeLinecap="round">
            {LINES.map(({ dr, w }, j) => (
              <g key={j} strokeWidth={w + 0.3}>
                <path data-k={`tint${i}-${j}-0`} d={arc(R + dr, a + GAP, a + GAP + TINT)} stroke={`url(#${id}-tint${i}-0)`} />
                <path data-k={`tint${i}-${j}-1`} d={arc(R + dr, b - GAP - TINT, b - GAP)} stroke={`url(#${id}-tint${i}-1)`} />
              </g>
            ))}
          </g>
        ))}
        <g data-k="cracks" opacity={0} fill="none" stroke={ROSE} strokeLinecap="round" strokeLinejoin="round">
          {CRACKS.map((a, i) => {
            const [x, y] = polar(R, a)
            return (
              <g key={i} data-k={`crack${i}`}>
                <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="2.6" strokeOpacity="0.22" />
                <path data-k="crack-line" d={crackLine(a)} pathLength={1} strokeDasharray="1 1" strokeWidth="0.8" />
                <circle data-k="spark" cx={f(x)} cy={f(y)} r="11" fill={`url(#${id}-spark)`} stroke="none" opacity={0} />
              </g>
            )
          })}
        </g>

        <Dust id={`${id}-dust`} k="dust" motes={MOTES} />
        <Dust id={`${id}-glint`} k="glint" motes={SPARKLES.map(({ size }) => ({ size, color: '#fff' }))} />

        <circle data-k="flash" cx={C} cy={C} r="46" fill={`url(#${id}-flash)`} opacity={0} />
        <g data-k="core">
          <circle cx={C} cy={C} r="24" fill={`url(#${id}-core)`} />
          <circle cx={C} cy={C} r="2.5" fill="#fff" />
        </g>
      </Canvas>
    </Stage>
  )
}

// A fine hairline across the ring at angle a, with small kinks.
function crackLine(a: number) {
  const steps = [
    [-8, 0.3],
    [-3.5, -0.45],
    [0, 0.35],
    [3.5, -0.3],
    [8, 0.2],
  ]
  return steps
    .map(([dr, da], i) => {
      const [x, y] = polar(R + dr, a + da)
      return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`
    })
    .join('')
}
