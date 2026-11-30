import { useId } from 'react'
import { Stage } from './Stage'
import { SIZE, SKY, VIOLET, closedPath, maskStyle, svgUrl, track, type Tracks } from './shared'

// "Watermark". Broad nested bands like a thumbprint, cropped off-center.
// A soft band of light drifts across and shows only on the fine upper edges.

const LOOP = 18
// The light crosses in the first 13s and stays off canvas for the last 5s.
const CROSS = 13

// Bands sit around a center below and left of the box. Inner radius, then width
// at the two ends of the visible arc, so each band swells a little along its length.
const CENTER = [-40, 375] as const
const BANDS = [
  { r: 150, w: [40, 46] },
  { r: 215, w: [46, 40] },
  { r: 275, w: [42, 48] },
  { r: 350, w: [48, 42] },
  { r: 430, w: [44, 47] },
] as const

// Ridges are not circles: slightly oval, turned, and gently uneven, like a fingertip.
const OVAL = 1.1
const TILT = (-24 * Math.PI) / 180
function contour(r: number, widthAt: (a: number) => number, seed: number) {
  const points = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * 2 * Math.PI
    const wobble = 1 + 0.012 * Math.sin(3 * a + seed) + 0.008 * Math.sin(5 * a + 2 * seed)
    const rr = (r + widthAt(a)) * wobble
    const [x, y] = [rr * OVAL * Math.cos(a), rr * Math.sin(a)]
    return [CENTER[0] + x * Math.cos(TILT) - y * Math.sin(TILT), CENTER[1] + x * Math.sin(TILT) + y * Math.cos(TILT)] as const
  })
  return closedPath(points)
}

// Width changes smoothly around the ring, from w0 at the top of the arc to w1 at its right end.
const widthAt = (w: readonly [number, number]) => (a: number) => w[0] + (w[1] - w[0]) * (0.5 - 0.5 * Math.cos(a))
const SHAPES = BANDS.map(({ r, w }, i) => ({
  inner: contour(r, () => 0, i * 1.7),
  outer: contour(r, widthAt(w), i * 1.7),
}))
// The upper edge, drawn half a unit inside the band.
const EDGES = BANDS.map(({ r, w }, i) => contour(r - 0.5, widthAt(w), i * 1.7))

const edgeStrokes = (width: number) => EDGES.map((d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${width}"/>`).join('')
// The light shows on the 1 unit edge lines, plus a faint soft bloom around them.
const EDGE_MASK = svgUrl(
  `<filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.5"/></filter>` +
    `<g opacity="0.35" filter="url(#b)">${edgeStrokes(3)}</g>${edgeStrokes(1)}`,
)

// The light is a stripe on a layer twice the box size, turned 45 degrees, so it
// lies across the bands and moves from top left to bottom right. Moving the
// layer 34% of its size each way puts the stripe fully outside the box.
const LIGHT = 120
const HALF = ((LIGHT / 2 / (2 * SIZE)) * 100).toFixed(2)
const OFF = 34
const TRACKS: Tracks = {
  light: track(LOOP, [
    [0, { transform: `translate(${-OFF}%, ${-OFF}%) rotate(45deg)` }],
    [CROSS, { transform: `translate(${OFF}%, ${OFF}%) rotate(45deg)` }],
  ]),
}
const GLOW = `linear-gradient(90deg, transparent calc(50% - ${HALF}%), ${SKY}80 calc(50% - ${HALF}% * 0.6), ${SKY} calc(50% - ${HALF}% * 0.2), ${VIOLET} calc(50% + ${HALF}% * 0.25), ${VIOLET}80 calc(50% + ${HALF}% * 0.6), transparent calc(50% + ${HALF}%))`

// Fades the bands out on every side, so no arc ends on a hard edge and the drawing floats on the hero.
const FADE = 'radial-gradient(closest-side at 50% 50%, #000 50%, rgba(0,0,0,0.6) 75%, transparent 100%)'

export function Watermark() {
  const id = useId()
  return (
    <Stage tracks={TRACKS} loop={LOOP} still={CROSS / 2}>
      <div className="absolute inset-0" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
          <defs>
            {/* Each band is lighter along its upper edge, like a pressed ridge. */}
            {BANDS.map(({ r, w }, i) => (
              <radialGradient key={i} id={`${id}-ridge${i}`} gradientUnits="userSpaceOnUse" cx={CENTER[0]} cy={CENTER[1]} r={(r + Math.max(...w)) * OVAL}>
                <stop offset={r / (r + Math.max(...w))} stopColor="#172033" />
                <stop offset="1" stopColor="#253249" />
              </radialGradient>
            ))}
          </defs>
          {SHAPES.map(({ inner, outer }, i) => (
            <path key={i} d={`${outer}${inner}`} fillRule="evenodd" fill={`url(#${id}-ridge${i})`} />
          ))}
          {EDGES.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#fff" strokeOpacity={0.15} />
          ))}
        </svg>
        <div className="absolute inset-0" style={maskStyle(EDGE_MASK)}>
          <div
            data-track="light"
            className="absolute -left-1/2 -top-1/2 h-[200%] w-[200%]"
            style={{ backgroundImage: GLOW, transform: `translate(${-OFF}%, ${-OFF}%) rotate(45deg)` }}
          />
        </div>
      </div>
    </Stage>
  )
}
