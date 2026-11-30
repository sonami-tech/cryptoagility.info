import { useId } from 'react'
import { Stage } from './Stage'
import { SIZE, SKY, closedPath, svgData, track, type Tracks } from './shared'

// "Two Stones". Two matte pebbles rock gently in opposite directions, so the
// curved gap between them narrows and widens. A faint light lives in the gap.

const LOOP = 20
const TILT = 4

type Stone = {
  // Half width and half height, superellipse power, taper from top to bottom,
  // sideways bend, and turn in degrees. Bend gives each face its curve.
  a: number
  b: number
  n: number
  egg: number
  bend: number
  turn: number
  cx: number
  cy: number
  // Rocking pivot near the base, away from the gap.
  pivot: [number, number]
  // Rotation that closes the gap.
  close: number
  base: string
  light: string
  dark: string
}

// The gap is about 7 units at its narrowest and 16 at its widest, with unequal faces.
const STONES: Stone[] = [
  { a: 75, b: 54, n: 2.2, egg: -0.06, bend: -0.04, turn: -8, cx: 96, cy: 166, pivot: [53, 201], close: TILT, base: '#8fcfb6', light: '#a9ddc8', dark: '#3f7565' },
  { a: 59, b: 44, n: 2.4, egg: 0.08, bend: -0.24, turn: 10, cx: 234, cy: 176, pivot: [278, 206], close: -TILT, base: '#4b3a8c', light: '#5e4ca6', dark: '#211848' },
]

function outline({ a, b, n, egg, bend, turn, cx, cy }: Stone) {
  const rad = (turn * Math.PI) / 180
  const [cos, sin] = [Math.cos(rad), Math.sin(rad)]
  return closedPath(
    Array.from({ length: 64 }, (_, i) => {
      const t = (i / 64) * 2 * Math.PI
      const [c, s] = [Math.cos(t), Math.sin(t)]
      const y = b * Math.sign(s) * Math.abs(s) ** (2 / n)
      const x = a * Math.sign(c) * Math.abs(c) ** (2 / n) * (1 + egg * (y / b)) + bend * a * ((y / b) ** 2 - 0.5)
      return [cx + x * cos - y * sin, cy + x * sin + y * cos] as const
    }),
  )
}

const PATHS = STONES.map(outline)

// Fine static grain. As an image it is drawn once, then moves with its stone.
const GRAIN = svgData(
  '<filter id="g" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" stitchTiles="stitch"/>' +
    '<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.6 0.6 0.6 0 -0.75"/></filter>' +
    `<rect width="${SIZE}" height="${SIZE}" filter="url(#g)"/>`,
)

const swing = (close: number) =>
  track(LOOP, [
    [0, { transform: `rotate(${-close}deg)` }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [LOOP / 2, { transform: `rotate(${close}deg)` }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [LOOP, { transform: `rotate(${-close}deg)` }],
  ])

const TRACKS: Tracks = {
  stone0: swing(STONES[0].close),
  stone1: swing(STONES[1].close),
  glow: track(LOOP, [
    [0, { opacity: 0.15 }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [LOOP / 2, { opacity: 1 }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [LOOP, { opacity: 0.15 }],
  ]),
}

const pct = (n: number) => `${+((n / SIZE) * 100).toFixed(3)}%`

export function Stones() {
  const id = useId()
  return (
    <Stage tracks={TRACKS} loop={LOOP} still={LOOP / 4}>
      {/* Contact shadows stay on the ground while the stones rock. */}
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        <defs>
          <filter id={`${id}-wide`} x="-50%" y="-300%" width="200%" height="700%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id={`${id}-soft`} x="-50%" y="-300%" width="200%" height="700%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <g filter={`url(#${id}-wide)`} fill="#000" opacity={0.6}>
          <ellipse cx={98} cy={222} rx={70} ry={9} />
          <ellipse cx={234} cy={220} rx={54} ry={8} />
        </g>
        <g filter={`url(#${id}-soft)`} fill="#000" opacity={0.8}>
          <ellipse cx={96} cy={217} rx={50} ry={4} />
          <ellipse cx={232} cy={217} rx={38} ry={3.5} />
        </g>
      </svg>
      {/* Light in the gap. The stones cover most of it, so it shows through the gap. */}
      <svg data-track="glow" viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        <defs>
          <filter id={`${id}-glow`} x="-200%" y="-100%" width="500%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <ellipse cx={167} cy={169} rx={9} ry={44} transform="rotate(12 167 169)" fill={SKY} opacity={0.55} filter={`url(#${id}-glow)`} />
      </svg>
      {STONES.map((stone, i) => (
        <div
          key={i}
          data-track={`stone${i}`}
          className="absolute inset-0"
          style={{ transformOrigin: `${pct(stone.pivot[0])} ${pct(stone.pivot[1])}` }}
        >
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
            <defs>
              <radialGradient id={`${id}-lit${i}`} cx="0.3" cy="0.22" r="0.95">
                <stop offset="0" stopColor={stone.light} />
                <stop offset="0.55" stopColor={stone.base} />
                <stop offset="1" stopColor={stone.dark} />
              </radialGradient>
              {/* Soft darkening toward the rim, so the stone reads as round. */}
              <radialGradient id={`${id}-rim${i}`} cx="0.42" cy="0.36" r="0.68">
                <stop offset="0.62" stopColor="#020617" stopOpacity={0} />
                <stop offset="1" stopColor="#020617" stopOpacity={0.4} />
              </radialGradient>
              <clipPath id={`${id}-clip${i}`}>
                <path d={PATHS[i]} />
              </clipPath>
              <filter id={`${id}-core${i}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="11" />
              </filter>
            </defs>
            <path d={PATHS[i]} fill={`url(#${id}-lit${i})`} />
            <g clipPath={`url(#${id}-clip${i})`}>
              {/* Core shadow on the lower right: the outside of the stone, moved up-left and blurred. */}
              <path
                d={`M-20 -20H${SIZE + 20}V${SIZE + 20}H-20Z${PATHS[i]}`}
                fillRule="evenodd"
                fill={stone.dark}
                opacity={0.9}
                transform="translate(-12 -16)"
                filter={`url(#${id}-core${i})`}
              />
              <path d={PATHS[i]} fill={`url(#${id}-rim${i})`} />
              <image href={GRAIN} width={SIZE} height={SIZE} opacity={0.22} style={{ mixBlendMode: 'overlay' }} />
            </g>
          </svg>
        </div>
      ))}
    </Stage>
  )
}
