import { useId } from 'react'
import { Stage } from './Stage'
import { C, EMERALD, ROSE, SKY, VIOLET, easeIn, easeInOut, easeOut, f, mix, rotate, seg, smooth, type Paint } from './shared'

// "Spare Shackles". A padlock with identical thin shackles stacked above it.
// The seated shackle cracks at the top and its halves fall away; the stack
// drops one step, the next shackle seats, and a light runs along its edge.

const LOOP = 4.8
// Shackle radius, leg length, and the step between shackles.
const R = 43
const LEG = 22
const STEP = 24
// The seated shackle, four spares, and one that fades in at the top.
const SLOTS = 6

const BODY = { w: 132, h: 94, rx: 18, top: 200 }
// Where the seated shackle's arc meets its legs. The legs end 8 inside the body.
const END = BODY.top - LEG + 8
const LEFT = C - R
const RIGHT = C + R

// One shackle with its arc ends at y = 0: a half circle and two legs.
const U = `M${LEFT} ${LEG}V0A${R} ${R} 0 0 1 ${RIGHT} 0V${LEG}`
const HALF_L = `M${LEFT} ${LEG}V0A${R} ${R} 0 0 1 ${C} ${-R}`
const HALF_R = `M${C} ${-R}A${R} ${R} 0 0 1 ${RIGHT} 0V${LEG}`

const T = {
  rest: 0.4, // the light has finished its run
  crack: 1.35, // hairline starts at the top
  shed: 1.85, // the halves separate
  drop: 2.05, // the stack starts down
  seat: 3.15, // the next shackle seats
  light: 3.3, // its light starts
  run: 1.7, // the light takes this long
}

// The running light: a long soft tail, a sky body, and a short white head.
const RUN = [
  { len: 0.4, width: 7, color: EMERALD, alpha: 0.1 },
  { len: 0.3, width: 2, color: '#a7f3d0', alpha: 0.35 },
  { len: 0.18, width: 2, color: '#bae6fd', alpha: 0.55 },
  { len: 0.1, width: 7, color: VIOLET, alpha: 0.3 },
  { len: 0.08, width: 2, color: '#ddd6fe', alpha: 0.8 },
  { len: 0.035, width: 2.2, color: '#fff', alpha: 1 },
]

// Brightness of a shackle by its place: 0 is seated, 1 to 4 wait above, 5 is not yet shown.
const ALPHA = [1, 0.5, 0.32, 0.2, 0.1, 0]
const alphaAt = (p: number) => {
  const i = Math.min(Math.floor(p), ALPHA.length - 2)
  return mix(ALPHA[i], ALPHA[i + 1], p - i)
}

// Light position along the shackle (0 at the left leg, 1 at the right), wrapping across the loop seam.
function lightAt(t: number) {
  const since = (t - T.light + LOOP) % LOOP
  return since < T.run ? easeInOut(since / T.run) : -1
}

const paint: Paint = (t, set) => {
  // The stack drops with a short, soft settle at the end.
  const fall = easeIn(seg(t, T.drop, T.seat)) ** 0.75
  const bounce = Math.sin(Math.PI * seg(t, T.seat, T.seat + 0.55)) * (1 - seg(t, T.seat, T.seat + 0.55)) * 0.09
  const move = Math.min(1, fall) + (t >= T.seat ? bounce : 0)

  const whole = t < T.shed
  for (let k = 0; k < SLOTS; k++) {
    const p = k - move
    const shown = k === 0 ? (whole ? 1 : 0) : alphaAt(Math.max(0, p))
    set(`sh${k}`, { transform: `translate(0 ${f(END - p * STEP)})`, opacity: f(shown) })
  }

  // The seated shackle's own color and glow: off from the crack until it seats again.
  const lit = t < T.crack ? 1 : smooth(seg(t, T.seat - 0.1, T.seat + 0.5))
  const cool = 1 - smooth(seg(t, T.crack - 0.1, T.shed))
  const seatY = END + (t > T.drop ? (1 - move) * STEP : 0)
  set('seated', { transform: `translate(0 ${f(seatY)})`, opacity: f(t < T.shed ? cool : lit) })

  // Each layer is a dash whose front end sits at `head` along the shackle.
  const at = lightAt(t)
  const head = at * (1 + RUN[0].len)
  set('run', { opacity: at < 0 ? 0 : 1 })
  RUN.forEach(({ len }, i) => set(`run${i}`, { 'stroke-dashoffset': f(len - head) }))

  // Crack and fall.
  const warn = smooth(seg(t, T.crack - 0.1, T.shed))
  const hair = easeOut(seg(t, T.crack, T.shed - 0.05))
  set('tint', { opacity: f(whole ? warn : 0) })
  set('crack', { opacity: f(t < T.crack ? 0 : 1 - smooth(seg(t, T.shed + 0.05, T.shed + 0.6))) })
  set('crack-line', { 'stroke-dashoffset': f(1 - hair) })
  set('spark', { opacity: f(Math.sin(Math.PI * seg(t, T.shed - 0.3, T.shed + 0.4)) * 0.9) })

  // The halves tip apart at the crack and slide down behind the body.
  const drop = easeIn(seg(t, T.shed, T.shed + 1.1))
  const tip = easeOut(seg(t, T.shed, T.shed + 0.9))
  const fade = whole ? 0 : 1 - smooth(seg(t, T.shed + 0.2, T.shed + 1.05))
  set('halves', { opacity: f(fade) })
  set('half-l', { transform: `translate(${f(-4 * tip)} ${f(END + 72 * drop)}) ${rotate(-16 * tip, LEFT, LEG)}` })
  set('half-r', { transform: `translate(${f(4 * tip)} ${f(END + 72 * drop)}) ${rotate(16 * tip, RIGHT, LEG)}` })

  // The lock gives a little as the new shackle seats, and glints where the legs enter.
  const give = Math.sin(Math.PI * seg(t, T.seat - 0.05, T.seat + 0.4))
  set('body', { transform: `translate(0 ${f(1.6 * give)})` })
  set('glint', { opacity: f(Math.sin(Math.PI * seg(t, T.seat - 0.1, T.seat + 0.7)) ** 2) })
}

export function Shackles() {
  const id = useId()
  const line = `url(#${id}-line)`
  const bodyX = C - BODY.w / 2
  const keyY = BODY.top + BODY.h * 0.44
  return (
    <Stage paint={paint} loop={LOOP} still={0.9}>
      <defs>
        {/* Fixed on screen so every shackle shows the same gradient. */}
        <linearGradient id={`${id}-line`} gradientUnits="userSpaceOnUse" x1={LEFT} y1="0" x2={RIGHT} y2="0">
          <stop offset="0" stopColor={EMERALD} />
          <stop offset="0.5" stopColor={SKY} />
          <stop offset="1" stopColor={VIOLET} />
        </linearGradient>
        <linearGradient id={`${id}-seat`} gradientUnits="userSpaceOnUse" x1={LEFT} y1={-R} x2={RIGHT} y2={LEG}>
          <stop offset="0" stopColor={EMERALD} />
          <stop offset="1" stopColor={SKY} />
        </linearGradient>
        <linearGradient id={`${id}-body`} gradientUnits="userSpaceOnUse" x1={bodyX} y1={BODY.top} x2={bodyX + BODY.w} y2={BODY.top + BODY.h}>
          <stop offset="0" stopColor={EMERALD} />
          <stop offset="1" stopColor={SKY} />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#020617" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${id}-pool`}>
          <stop offset="0" stopColor={EMERALD} stopOpacity="0.22" />
          <stop offset="0.5" stopColor={SKY} stopOpacity="0.07" />
          <stop offset="1" stopColor={SKY} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glint`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.3" stopColor={EMERALD} stopOpacity="0.5" />
          <stop offset="1" stopColor={EMERALD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-spark`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor={ROSE} stopOpacity="0.6" />
          <stop offset="1" stopColor={ROSE} stopOpacity="0" />
        </radialGradient>
        {/* Rose spreads from the top of the arc. */}
        <radialGradient id={`${id}-tint`} gradientUnits="userSpaceOnUse" cx={C} cy={-R} r={R * 1.1}>
          <stop offset="0" stopColor={ROSE} />
          <stop offset="0.6" stopColor={ROSE} stopOpacity="0.5" />
          <stop offset="1" stopColor={ROSE} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={C} cy={BODY.top + BODY.h * 0.55} rx={BODY.w * 1.05} ry={BODY.h * 1.15} fill={`url(#${id}-pool)`} />

      {/* Identical shackles. Slot 0 is the seated one. */}
      <g fill="none" stroke={line} strokeWidth="1.5" strokeLinecap="round">
        {Array.from({ length: SLOTS }, (_, k) => (
          <g key={k} data-k={`sh${k}`} opacity={ALPHA[k]} transform={`translate(0 ${END - k * STEP})`}>
            <path d={U} />
          </g>
        ))}
      </g>

      {/* The seated shackle's color, glow, and running light. */}
      <g data-k="seated" transform={`translate(0 ${END})`} fill="none" strokeLinecap="round">
        <path d={U} stroke={`url(#${id}-seat)`} strokeWidth="9" strokeOpacity="0.08" />
        <path d={U} stroke={`url(#${id}-seat)`} strokeWidth="4" strokeOpacity="0.16" />
        <path d={U} stroke={`url(#${id}-seat)`} strokeWidth="1.8" strokeOpacity="0.8" />
        <g data-k="run" opacity={0}>
          {RUN.map(({ len, width, color, alpha }, i) => (
            <path key={i} data-k={`run${i}`} d={U} pathLength={1} strokeDasharray={`${len} 3`} stroke={color} strokeWidth={width} strokeOpacity={alpha} />
          ))}
        </g>
      </g>

      {/* The broken shackle: rose at the top, then two halves that fall away. */}
      <g data-k="tint" opacity={0} transform={`translate(0 ${END})`} fill="none" stroke={`url(#${id}-tint)`} strokeLinecap="round">
        <path d={U} strokeWidth="2" />
      </g>
      <g data-k="halves" opacity={0} fill="none" strokeLinecap="round">
        <g data-k="half-l">
          <path d={HALF_L} stroke={`url(#${id}-seat)`} strokeWidth="1.8" />
          <path d={HALF_L} stroke={`url(#${id}-tint)`} strokeWidth="2" />
        </g>
        <g data-k="half-r">
          <path d={HALF_R} stroke={`url(#${id}-seat)`} strokeWidth="1.8" />
          <path d={HALF_R} stroke={`url(#${id}-tint)`} strokeWidth="2" />
        </g>
      </g>
      <g data-k="crack" opacity={0} transform={`translate(0 ${END})`} fill="none" stroke={ROSE} strokeLinecap="round" strokeLinejoin="round">
        <circle data-k="spark" cx={C} cy={-R} r="13" fill={`url(#${id}-spark)`} stroke="none" opacity={0} />
        <path data-k="crack-line" d={`M${C - 0.6} ${-R - 7}L${C + 0.9} ${-R - 3}L${C - 0.8} ${-R + 1}L${C + 0.6} ${-R + 6}`} pathLength={1} strokeDasharray="1 1" strokeWidth="0.9" />
      </g>

      {/* Lock body, as in the favicon. */}
      <g data-k="body">
        <rect x={bodyX} y={BODY.top} width={BODY.w} height={BODY.h} rx={BODY.rx} fill={`url(#${id}-body)`} />
        <rect x={bodyX} y={BODY.top} width={BODY.w} height={BODY.h} rx={BODY.rx} fill={`url(#${id}-sheen)`} />
        <rect x={bodyX + 0.5} y={BODY.top + 0.5} width={BODY.w - 1} height={BODY.h - 1} rx={BODY.rx - 0.5} fill="none" stroke="#fff" strokeOpacity="0.3" />
        <circle cx={C} cy={keyY} r="10" fill="#0b1120" />
        <rect x={C - 4.5} y={keyY} width="9" height="24" rx="4.5" fill="#0b1120" />
      </g>
      <g data-k="glint" opacity={0}>
        <circle cx={LEFT} cy={BODY.top} r="12" fill={`url(#${id}-glint)`} />
        <circle cx={RIGHT} cy={BODY.top} r="12" fill={`url(#${id}-glint)`} />
      </g>
    </Stage>
  )
}
