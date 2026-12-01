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
  clamp,
  cssMove,
  easeIn,
  easeOut,
  f,
  mix,
  polar,
  random,
  seg,
  smooth,
  spring,
  svgMove,
  type Paint,
} from './shared'

// The engine behind the Molt demos. Identical rings sit in slots around a
// bright core. Each loop the outermost ring cracks and sheds as arcs, every
// other ring springs out one slot, and a new ring grows from the core.
// Slot k starts at position k and ends at k + 1, so the last frame is the
// first frame again.

type Line = { dr: number; w: number; o: number }

export type RingsConfig = {
  loop: number
  // Rings in place at rest, the first ring's radius, and the step between rings.
  count: number
  r0: number
  step: number
  // Lines that make up one ring (offset from its radius, width, opacity), and soft halo lines.
  lines: readonly Line[]
  glow: readonly Line[]
  // Outer ring brightness relative to the first ring.
  fade: number
  // Running lights: turn per loop and per slot (degrees; must match mod 360),
  // tail length, head size (0 for none), brightness near and far, bloom strength.
  turn: number
  phase: number
  tail: number
  head: number
  light: readonly [near: number, far: number]
  bloom: number
  // Crack angles on the outer ring, rose spread from each crack, and drift of the arcs.
  cracks: readonly number[]
  tint: number
  drift: number
  dust: number
  // A short sparkle along the new ring while it grows.
  glints: number
  // Seconds into the loop.
  times: {
    born: number // new ring leaves the core
    rest: number // all rings reach their new slots
    dim: number // the outer ring's light starts to fade
    crack: number // hairlines start
    shed: number // arcs separate
    gone: number // arcs have faded out
    lit: readonly [number, number] // the new ring's light fades in
    ignite: readonly [number, number] // the new ring glows once
  }
  ignite: number
  // Delay of the spring (1 for none; higher starts slower), and the core flash radius.
  warp: number
  flash: number
  // How fast a new ring appears (position 0 to 1), and the reduced-motion frame.
  appear: number
  still: number
}

const GAP = 0.5

export function Rings({ cfg }: { cfg: RingsConfig }) {
  const id = useId()
  return (
    <Stage paint={painter(cfg)} loop={cfg.loop} still={cfg.still}>
      <Drawing id={id} cfg={cfg} />
    </Stage>
  )
}

// Everything that depends only on the config, computed once per config.
const built = new WeakMap<RingsConfig, ReturnType<typeof build>>()
function geometry(cfg: RingsConfig) {
  let g = built.get(cfg)
  if (!g) built.set(cfg, (g = build(cfg)))
  return g
}

function build(cfg: RingsConfig) {
  const radius = (p: number) => (p <= 1 ? cfg.r0 * Math.max(0, p) : cfg.r0 + cfg.step * (p - 1))
  const outer = radius(cfg.count)
  const n = cfg.cracks.length
  const fragments = cfg.cracks.map((a, i) => {
    const b = cfg.cracks[(i + 1) % n] + (i === n - 1 ? 360 : 0)
    return { a: a + GAP, b: b - GAP, mid: (a + b) / 2 }
  })

  // Dust: motes that leave the broken ends, drift out, twinkle, and fade.
  const rnd = random(11)
  const dust = cfg.cracks.flatMap((a) =>
    Array.from({ length: cfg.dust }, () => {
      const off = (rnd() - 0.5) * 2 * cfg.tint * 0.6
      const angle = a + off
      const near = Math.abs(off) < cfg.tint * 0.25
      const born = cfg.times.shed - 0.1 + rnd() * 1.2
      const life = Math.min(1.3 + rnd() * 1.7, cfg.loop - 0.1 - born)
      return {
        angle,
        r: outer + (rnd() - 0.5) * 5,
        dir: angle + (rnd() - 0.5) * 80,
        dist: 7 + rnd() * 22,
        born,
        life,
        twinkle: 2 + rnd() * 3,
        phase: rnd(),
        size: 0.4 + rnd() * 0.45,
        color: near || rnd() < 0.5 ? ROSE : '#fff',
      }
    }),
  )

  // Glints: brief sparkles on the new ring as it grows.
  const glints = Array.from({ length: cfg.glints }, (_, i) => ({
    angle: (360 / cfg.glints) * i + rnd() * 40,
    at: mix(cfg.times.born + 0.5, cfg.times.rest - 0.7, (i + rnd() * 0.8) / cfg.glints),
    size: 0.6 + rnd() * 0.4,
  }))

  return { radius, outer, fragments, dust, glints }
}

const painters = new WeakMap<RingsConfig, Paint>()
function painter(cfg: RingsConfig): Paint {
  let p = painters.get(cfg)
  if (!p) painters.set(cfg, (p = makePaint(cfg)))
  return p
}

function makePaint(cfg: RingsConfig): Paint {
  const { radius, outer, fragments, dust, glints } = geometry(cfg)
  const T = cfg.times
  const last = Math.max(1, cfg.count - 1)
  const ringAlpha = (p: number) => (p < 1 ? smooth(clamp(p / cfg.appear)) : mix(1, cfg.fade, clamp((p - 1) / last)))
  const lightAlpha = (p: number) => mix(cfg.light[0], cfg.light[1], clamp((p - 1) / last))
  const head = (k: number, t: number) => -90 + cfg.phase * k + (cfg.turn * t) / cfg.loop

  return (t, set) => {
    // Every ring springs out one slot together.
    const move = spring(seg(t, T.born, T.rest) ** cfg.warp)
    for (let k = 0; k <= cfg.count; k++) {
      const outerRing = k === cfg.count
      const p = outerRing ? cfg.count : k + move
      const r = radius(p)
      const spread = Math.min(1, p)
      cfg.lines.forEach(({ dr }, j) => set(`r${k}-${j}`, { r: f(Math.max(0.1, r + dr * spread)) }))
      set(`r${k}-g`, { r: f(Math.max(0.1, r)) })

      // New rings are born emerald and take the title gradient as they reach their slot.
      const whole = !outerRing || t < T.shed
      const a = whole ? ringAlpha(p) : 0
      const ripe = smooth(seg(p, 0.45, 1))
      set(`r${k}-young`, { opacity: f(a * (1 - ripe)) })
      set(`r${k}-ripe`, { opacity: f(a * ripe) })

      let light = lightAlpha(p)
      if (k === 0) light *= smooth(seg(t, T.lit[0], T.lit[1]))
      if (outerRing) light *= 1 - smooth(seg(t, T.dim, T.crack + 0.2))
      const s = Math.max(r, 0.01) / outer
      set(`c${k}`, { transform: svgMove(0, 0, head(k, t), s), opacity: f(light) })

      if (k === 0) {
        // The new ring glows once as it reaches its place, then settles.
        const glow = bump(t, T.ignite[0], T.ignite[1])
        set('ignite', { transform: cssMove(0, 0, 0, Math.max(0.8, r / cfg.r0)), opacity: f(cfg.ignite * glow) })
        glints.forEach(({ angle, at }, i) => {
          const [x, y] = polar(r, angle)
          set(`glint${i}`, { transform: `translate(${f(x)} ${f(y)})`, opacity: f(bump(t, at - 0.3, at + 0.3)) })
        })
      }
    }

    // The crack.
    const whole = t < T.shed
    const warn = smooth(seg(t, T.crack - 0.1, T.shed))
    set('cracks', { opacity: f(t < T.crack ? 0 : 1 - smooth(seg(t, T.shed + 0.1, T.shed + 0.7))) })
    set('crack-line', { 'stroke-dashoffset': f(1 - easeOut(seg(t, T.crack, T.shed - 0.05))) })
    set('spark', { opacity: f(0.8 * bump(t, T.shed - 0.4, T.shed + 0.5)) })

    // The arcs drift out, grow a little, turn, and soften as they fade.
    const drift = easeOut(seg(t, T.shed, cfg.loop))
    const fade = 1 - easeIn(seg(t, T.shed + 0.1, T.gone)) ** 0.7
    const soft = smooth(seg(t, T.shed + 0.2, T.gone - 0.2))
    const alpha = ringAlpha(cfg.count)
    fragments.forEach(({ mid }, i) => {
      const [dx, dy] = polar(cfg.drift * drift, mid, 0, 0)
      const [mx, my] = polar(outer, mid)
      const spin = (i % 2 ? -1 : 1) * 4 * drift
      const grow = 1 + 0.07 * drift
      const svg = svgMove(dx, dy, spin, grow, mx, my)
      const crisp = whole ? 0 : fade * (1 - 0.75 * soft)
      set(`frag${i}`, { transform: svg, opacity: f(crisp * alpha) })
      set(`tint${i}`, { transform: svg, opacity: f(whole ? warn : crisp) })
      set(`blur${i}`, { transform: cssMove(dx, dy, spin, grow), opacity: f(whole ? 0 : fade * soft) })
    })

    dust.forEach(({ angle, r, dir, dist, born, life, twinkle, phase }, i) => {
      const age = (t - born) / life
      if (age < 0 || age > 1) return set(`dust${i}`, { opacity: 0 })
      const [ox, oy] = polar(r + cfg.drift * drift, angle)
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
}

function Drawing({ id, cfg }: { id: string; cfg: RingsConfig }) {
  const { radius, outer, fragments, dust, glints } = geometry(cfg)
  const band0 = `${id}-band`
  const band = (key: string) => (
    <linearGradient id={key} gradientUnits="userSpaceOnUse" x1={C - outer} y1={C - outer} x2={C + outer} y2={C + outer}>
      <stop offset="0.1" stopColor={EMERALD} />
      <stop offset="0.5" stopColor={SKY} />
      <stop offset="0.9" stopColor={VIOLET} />
    </linearGradient>
  )
  const tints = (key: string) =>
    fragments.flatMap(({ a, b }, i) =>
      [
        [a, a + cfg.tint],
        [b, b - cfg.tint],
      ].map(([from, to], e) => {
        const [x1, y1] = polar(outer, from)
        const [x2, y2] = polar(outer, to)
        return (
          <linearGradient key={`${i}${e}`} id={`${key}${i}${e}`} gradientUnits="userSpaceOnUse" x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)}>
            <stop offset="0" stopColor={ROSE} />
            <stop offset="1" stopColor={ROSE} stopOpacity="0" />
          </linearGradient>
        )
      }),
    )
  const arcs = (i: number, key: string, gradient: string, extra = 0) => {
    const { a, b } = fragments[i]
    return (
      <>
        <g fill="none" stroke={`url(#${gradient})`} strokeLinecap="round">
          {cfg.lines.map(({ dr, w, o }, j) => (
            <path key={j} d={arc(outer + dr, a, b)} strokeWidth={w + extra} strokeOpacity={o} />
          ))}
        </g>
        <g fill="none" strokeLinecap="round">
          {cfg.lines.map(({ dr, w }, j) => (
            <g key={j} strokeWidth={w + 0.3 + extra}>
              <path d={arc(outer + dr, a, a + cfg.tint)} stroke={`url(#${key}${i}0)`} />
              <path d={arc(outer + dr, b - cfg.tint, b)} stroke={`url(#${key}${i}1)`} />
            </g>
          ))}
        </g>
      </>
    )
  }

  return (
    <>
      {/* Ambient light behind the whole graphic. */}
      <Canvas>
        <defs>
          <radialGradient id={`${id}-ambient`}>
            <stop offset="0" stopColor={SKY} stopOpacity="0.13" />
            <stop offset="0.55" stopColor={VIOLET} stopOpacity="0.05" />
            <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r={outer + 40} fill={`url(#${id}-ambient)`} />
      </Canvas>

      {/* Pre-blurred glows. They only move and fade, near their drawn size. */}
      <Layer k="ignite" id={id} sd={4}>
        <defs>{band(`${id}-ignite`)}</defs>
        <circle cx={C} cy={C} r={cfg.r0} fill="none" stroke={`url(#${id}-ignite)`} strokeWidth="3" />
      </Layer>
      {fragments.map(({ mid }, i) => (
        <Layer key={i} k={`blur${i}`} id={id} sd={2.2} origin={polar(outer, mid)}>
          <defs>
            {band(`${id}-blurband${i}`)}
            {tints(`${id}-blurtint${i}-`)}
          </defs>
          {arcs(i, `${id}-blurtint${i}-`, `${id}-blurband${i}`, 0.6)}
        </Layer>
      ))}

      <Canvas>
        <defs>
          {band(band0)}
          {tints(`${id}-tint`)}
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

        {/* Rings. Slot `count` is the outer ring while it is whole. */}
        {Array.from({ length: cfg.count + 1 }, (_, k) => {
          const r = k ? radius(k) : 0.1
          const ring = (stroke: string, widen: number) => (
            <g fill="none" stroke={stroke}>
              {cfg.glow.map(({ w, o }, j) => (
                <circle key={`g${j}`} data-k={`r${k}-g`} cx={C} cy={C} r={r} strokeWidth={w} strokeOpacity={o} />
              ))}
              {cfg.lines.map(({ dr, w, o }, j) => (
                <circle key={j} data-k={`r${k}-${j}`} cx={C} cy={C} r={Math.max(0.1, r + dr)} strokeWidth={w * widen} strokeOpacity={o} />
              ))}
            </g>
          )
          return (
            <g key={k}>
              <g data-k={`r${k}-young`} opacity={0}>
                {ring(EMERALD, 1.15)}
              </g>
              <g data-k={`r${k}-ripe`} opacity={0}>
                {ring(`url(#${band0})`, 1)}
              </g>
            </g>
          )
        })}
        {Array.from({ length: cfg.count + 1 }, (_, k) => (
          <Comet key={k} k={`c${k}`} id={id} r={outer} tail={cfg.tail} head={cfg.head} bloom={cfg.bloom} />
        ))}

        {/* The outer ring, shed as arcs. */}
        {fragments.map(({ a, b }, i) => (
          <g key={i} data-k={`frag${i}`} opacity={0} fill="none" stroke={`url(#${band0})`} strokeLinecap="round">
            {cfg.lines.map(({ dr, w, o }, j) => (
              <path key={j} d={arc(outer + dr, a, b)} strokeWidth={w} strokeOpacity={o} />
            ))}
          </g>
        ))}
        {fragments.map(({ a, b }, i) => (
          <g key={i} data-k={`tint${i}`} opacity={0} fill="none" strokeLinecap="round">
            {cfg.lines.map(({ dr, w }, j) => (
              <g key={j} strokeWidth={w + 0.3}>
                <path d={arc(outer + dr, a, a + cfg.tint)} stroke={`url(#${id}-tint${i}0)`} />
                <path d={arc(outer + dr, b - cfg.tint, b)} stroke={`url(#${id}-tint${i}1)`} />
              </g>
            ))}
          </g>
        ))}
        <g data-k="cracks" opacity={0} fill="none" stroke={ROSE} strokeLinecap="round" strokeLinejoin="round">
          {cfg.cracks.map((a, i) => (
            <g key={i}>
              <path data-k="crack-line" d={crackLine(outer, a)} pathLength={1} strokeDasharray="1 1" strokeWidth="2.6" strokeOpacity="0.22" />
              <path data-k="crack-line" d={crackLine(outer, a)} pathLength={1} strokeDasharray="1 1" strokeWidth="0.8" />
            </g>
          ))}
          {cfg.cracks.map((a, i) => {
            const [x, y] = polar(outer, a)
            return <circle key={i} data-k="spark" cx={f(x)} cy={f(y)} r="11" fill={`url(#${id}-spark)`} stroke="none" opacity={0} />
          })}
        </g>

        <Dust id={`${id}-dust`} k="dust" motes={dust} />
        <Dust id={`${id}-glint`} k="glint" motes={glints.map(({ size }) => ({ size, color: '#fff' }))} />

        <circle data-k="flash" cx={C} cy={C} r={cfg.flash} fill={`url(#${id}-flash)`} opacity={0} />
        <g data-k="core">
          <circle cx={C} cy={C} r="24" fill={`url(#${id}-core)`} />
          <circle cx={C} cy={C} r="2.5" fill="#fff" />
        </g>
      </Canvas>
    </>
  )
}

// A fine hairline across the ring with small kinks.
function crackLine(r: number, a: number) {
  const steps = [
    [-8, 0.3],
    [-3.5, -0.45],
    [0, 0.35],
    [3.5, -0.3],
    [8, 0.2],
  ]
  return steps
    .map(([dr, da], i) => {
      const [x, y] = polar(r + dr, a + da)
      return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`
    })
    .join('')
}
