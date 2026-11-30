import { useId } from 'react'
import { Stage } from './Stage'
import { EMERALD, ROSE, SIZE, SKY, track, type Tracks } from './shared'

// "Carrier". Two signals run on one tape. A break hits both at the same moment.
// The top signal is clean again almost at once; the bottom one stays noise for
// a long stretch before it carries the new scheme.

const LOOP = 8
const STILL = 4
const SPEED = 125
const TRAVEL = SPEED * LOOP
// The tape travel per loop is a whole number of wavelengths, so the wrap has no jump.
const WAVE = 100
const AMP = 13
const ROWS = [SIZE / 2 - 40, SIZE / 2 + 40]
// Tape position of the break: it enters at the right edge at 2s.
const BREAK = SIZE + SPEED * 2
// Noise lengths are whole half waves, so each new wave starts on the center line.
const NOISE = [WAVE / 2, 3.5 * WAVE]
const END = SIZE + TRAVEL

const wave = (from: number, to: number, cy: number) => {
  const pts = []
  for (let x = from; x <= to + 0.01; x += 2) pts.push(`${x.toFixed(1)} ${(cy - AMP * Math.sin((2 * Math.PI * (x - BREAK)) / WAVE)).toFixed(2)}`)
  return `M${pts.join('L')}`
}

// A fixed zigzag with a repeating accent pattern, so the noise looks designed, not random.
// It swells in from the center line and settles back to it at the end.
const RHYTHM = [1, 0.45, 0.8, 0.3, 0.95, 0.6]
const STEP = 5
const noise = (from: number, to: number, cy: number) => {
  const pts = [`${from} ${cy}`]
  const count = Math.round((to - from) / STEP)
  for (let n = 1; n < count; n++) {
    const envelope = Math.min(1, n / 3, (count - n) / 3)
    const dy = (n % 2 ? -1 : 1) * 16 * RHYTHM[n % RHYTHM.length] * envelope
    pts.push(`${(from + n * ((to - from) / count)).toFixed(2)} ${(cy + dy).toFixed(2)}`)
  }
  pts.push(`${to} ${cy}`)
  return `M${pts.join('L')}`
}

const TRACKS: Tracks = {
  tape: track(LOOP, [
    [0, { transform: 'translateX(0px)' }],
    [LOOP, { transform: `translateX(${-TRAVEL}px)` }],
  ]),
  // White copies over the new waves. They hide while the new waves are on screen,
  // then fade in so the tape wraps onto plain white waves.
  white: track(LOOP, [
    [1.5, { opacity: 1 }, 'step-end'],
    [1.6, { opacity: 0 }],
    [6, { opacity: 0 }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [7.6, { opacity: 1 }],
  ]),
  color: track(LOOP, [
    [1.5, { opacity: 0 }, 'step-end'],
    [1.6, { opacity: 1 }],
    [6, { opacity: 1 }, 'cubic-bezier(0.45, 0, 0.55, 1)'],
    [7.6, { opacity: 0 }],
  ]),
}

function Line({ d, stroke, glow = 0.14 }: { d: string; stroke: string; glow?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={stroke} strokeOpacity={glow} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

export function Carrier() {
  const id = useId()
  const edge = 30
  return (
    <Stage tracks={TRACKS} loop={LOOP} still={STILL}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${id}-fade`}>
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset={edge / SIZE} stopColor="white" />
            <stop offset={1 - edge / SIZE} stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </linearGradient>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={SIZE} height={SIZE}>
            <rect width={SIZE} height={SIZE} fill={`url(#${id}-fade)`} />
          </mask>
          {ROWS.map((_, row) => {
            const from = BREAK + NOISE[row]
            return (
              <linearGradient key={row} id={`${id}-new${row}`} gradientUnits="userSpaceOnUse" spreadMethod="reflect" x1={from} x2={from + 280}>
                <stop offset="0" stopColor={EMERALD} />
                <stop offset="1" stopColor={SKY} />
              </linearGradient>
            )
          })}
        </defs>
        <g mask={`url(#${id}-mask)`}>
          <g data-track="tape">
            {ROWS.map((cy, row) => {
              const healed = BREAK + NOISE[row]
              return (
                <g key={row}>
                  <Line d={wave(-4, BREAK, cy)} stroke="#e2e8f0" glow={0.08} />
                  <Line d={noise(BREAK, healed, cy)} stroke={ROSE} glow={0.12} />
                  <g data-track="color">
                    <Line d={wave(healed, END + 4, cy)} stroke={`url(#${id}-new${row})`} glow={0.16} />
                  </g>
                  <g data-track="white">
                    <Line d={wave(healed, END + 4, cy)} stroke="#e2e8f0" glow={0.08} />
                  </g>
                </g>
              )
            })}
            <line x1={BREAK} x2={BREAK} y1={ROWS[0] - 40} y2={ROWS[1] + 40} stroke={ROSE} strokeOpacity={0.22} strokeWidth={6} />
            <line x1={BREAK} x2={BREAK} y1={ROWS[0] - 40} y2={ROWS[1] + 40} stroke={ROSE} strokeWidth={1.5} />
          </g>
        </g>
      </svg>
    </Stage>
  )
}
