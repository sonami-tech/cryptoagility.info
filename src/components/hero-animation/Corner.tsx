import { useId, useLayoutEffect, useRef } from 'react'
import { Stage } from './Stage'
import { SIZE, svgData, useReducedMotion } from './shared'

// "Lifted Corner". A matte sheet lies a little off square. Its lower-right
// corner rolls softly back to show a deep emerald underside, then settles.

const LOOP = 16
const HALF = 102
const TURN = 4
// Distance from the corner along each edge to where the paper lifts.
const OPEN_MIN = 36
const OPEN_MAX = 68
const OPEN_STILL = 52
// The roll is drawn for this opening and scaled about the corner.
const BASE = 52
const LIP = 1.5

const f = (n: number) => +n.toFixed(2)

// Points on the corner diagonal, `k` openings from the middle of the lift line.
// Positive `k` is toward the corner. The corner is at 0 0, the sheet is up and left.
const onDiagonal = (k: number) => -BASE / 2 + (k * BASE) / Math.SQRT2
// Cubic control points either side of the diagonal, so each edge of the roll is a soft arc.
const arc = (k: number, width: number) => {
  const p = onDiagonal(k)
  const w = (width * BASE) / 2
  return [f(p + w), f(p - w), f(p - w), f(p + w)]
}

// The fold edge bulges out toward the corner. The lip bulges back over the sheet.
const FOLD_DEPTH = 0.4
const LIP_DEPTH = 0.2
const [o1x, o1y, o2x, o2y] = arc(FOLD_DEPTH * 1.33, 0.85)
const [i1x, i1y, i2x, i2y] = arc(-LIP_DEPTH * 1.33, 0.6)
const FOLD = `C${o1x} ${o1y} ${o2x} ${o2y} ${-BASE} 0`
const LIP_EDGE = `C${i2x} ${i2y} ${i1x} ${i1y} 0 ${-BASE}`
const ROLL = `M0 ${-BASE}${FOLD}${LIP_EDGE}Z`
const LIP_PATH = `M${-BASE} 0${LIP_EDGE}`

// The sheet with round corners. The lower-right corner is cut along the fold edge.
const R = 7
function sheet(open: number) {
  const h = HALF
  const s = open / BASE
  const p = (x: number, y: number) => `${f(h + x * s)} ${f(h + y * s)}`
  return (
    `M${-h + R} ${-h}H${h - R}Q${h} ${-h} ${h} ${-h + R}V${f(h - open)}` +
    `C${p(o1x, o1y)} ${p(o2x, o2y)} ${f(h - open)} ${h}` +
    `H${-h + R}Q${-h} ${h} ${-h} ${h - R}V${-h + R}Q${-h} ${-h} ${-h + R} ${-h}Z`
  )
}

const rollTransform = (open: number) => `translate(${HALF} ${HALF}) scale(${f(open / BASE)})`

// Fine static grain keeps the sheet matte.
const GRAIN = svgData(
  '<filter id="g" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="3" stitchTiles="stitch"/>' +
    '<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.6 0.6 0.6 0 -0.75"/></filter>' +
    `<rect width="${SIZE}" height="${SIZE}" filter="url(#g)"/>`,
)

export function Corner() {
  const id = useId()
  const reduced = useReducedMotion()
  const sheetRef = useRef<SVGPathElement>(null)
  const rootRef = useRef<SVGGElement>(null)

  // One frame loop moves the sheet edge and scales the roll. React renders once.
  useLayoutEffect(() => {
    const path = sheetRef.current
    const root = rootRef.current
    if (!path || !root) return
    const rolls = root.querySelectorAll<SVGGElement>('[data-roll]')
    const lip = root.querySelector<SVGPathElement>('[data-lip]')
    const apply = (open: number) => {
      path.setAttribute('d', sheet(open))
      rolls.forEach((g) => g.setAttribute('transform', rollTransform(open)))
      lip?.setAttribute('stroke-width', `${f((LIP * BASE) / open)}`)
    }
    if (reduced) {
      apply(OPEN_STILL)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const phase = (((now - start) / 1000) % LOOP) / LOOP
      apply(OPEN_STILL - ((OPEN_MAX - OPEN_MIN) / 2) * Math.cos(2 * Math.PI * phase))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced])

  const sheetId = `${id}-sheet`
  // Shading across the roll, from the dark fold edge to the lit lip.
  const from = onDiagonal(FOLD_DEPTH * 0.75)
  const to = onDiagonal(-LIP_DEPTH * 0.75)
  return (
    <Stage>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        <defs>
          <path id={sheetId} ref={sheetRef} d={sheet(OPEN_STILL)} />
          <clipPath id={`${id}-clip`}>
            <use href={`#${sheetId}`} />
          </clipPath>
          <linearGradient id={`${id}-face`} gradientUnits="userSpaceOnUse" x1={-HALF} y1={-HALF} x2={HALF} y2={HALF}>
            <stop offset="0" stopColor="#4b5b7a" />
            <stop offset="0.6" stopColor="#37455f" />
            <stop offset="1" stopColor="#2b364c" />
          </linearGradient>
          <linearGradient id={`${id}-under`} gradientUnits="userSpaceOnUse" x1={from} y1={from} x2={to} y2={to}>
            <stop offset="0" stopColor="#011510" />
            <stop offset="0.45" stopColor="#065443" />
            <stop offset="0.78" stopColor="#0f8f6d" />
            <stop offset="0.92" stopColor="#16a37f" />
            <stop offset="1" stopColor="#0b6e55" />
          </linearGradient>
          <filter id={`${id}-wide`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={f(BASE * 0.07)} />
          </filter>
        </defs>
        <g ref={rootRef} transform={`translate(${SIZE / 2} ${SIZE / 2}) rotate(${TURN})`}>
          <use href={`#${sheetId}`} fill="#000" opacity={0.45} transform="translate(0 12)" filter={`url(#${id}-wide)`} />
          {/* Contact shadow under the roll. The roll is thin at both ends, so the shadow tapers there. */}
          <g data-roll="" transform={rollTransform(OPEN_STILL)}>
            <path d={ROLL} fill="#000" opacity={0.75} transform={`translate(${f(BASE * 0.04)} ${f(BASE * 0.07)})`} filter={`url(#${id}-soft)`} />
          </g>
          <use href={`#${sheetId}`} fill={`url(#${id}-face)`} />
          <g clipPath={`url(#${id}-clip)`}>
            <image href={GRAIN} x={-SIZE / 2} y={-SIZE / 2} width={SIZE} height={SIZE} opacity={0.16} style={{ mixBlendMode: 'overlay' }} />
            {/* The roll shades the sheet just under its lip. */}
            <g data-roll="" transform={rollTransform(OPEN_STILL)}>
              <path d={ROLL} fill="#000" opacity={0.55} transform={`translate(${f(-BASE * 0.07)} ${f(-BASE * 0.05)})`} filter={`url(#${id}-soft)`} />
            </g>
          </g>
          <g data-roll="" transform={rollTransform(OPEN_STILL)}>
            <path d={ROLL} fill={`url(#${id}-under)`} />
            <path data-lip="" d={LIP_PATH} fill="none" stroke="#bae6fd" strokeWidth={LIP} strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </Stage>
  )
}
