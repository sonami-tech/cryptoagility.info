import type { ReactNode } from 'react'
import { C, EMERALD, SIZE, SKY, VIOLET, arc, f, polar } from './shared'

// Building blocks shared by the ring demos. Glows are drawn once, blurred
// once, and then only moved or faded, so no filter runs per frame.

// The demo canvas: a square SVG drawn on the shared 335 unit grid.
export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full overflow-visible">
      {children}
    </svg>
  )
}

// A Gaussian blur over the whole canvas, in canvas units.
export function Blur({ id, sd }: { id: string; sd: number }) {
  return (
    <filter id={id} filterUnits="userSpaceOnUse" x={-SIZE / 2} y={-SIZE / 2} width={SIZE * 2} height={SIZE * 2}>
      <feGaussianBlur stdDeviation={sd} />
    </filter>
  )
}

// A canvas on its own compositor layer, blurred by `sd` canvas units. Its
// content never changes; `paint` moves it with CSS transform and opacity
// around `origin` (canvas units).
export function Layer({ k, id, sd, origin = [C, C], children }: { k: string; id: string; sd: number; origin?: readonly [number, number]; children: ReactNode }) {
  const blur = `${id}-${k}-blur`
  return (
    <div
      data-k={k}
      className="absolute inset-0"
      style={{ opacity: 0, willChange: 'transform, opacity', transformOrigin: `${f((origin[0] / SIZE) * 100)}% ${f((origin[1] / SIZE) * 100)}%` }}
    >
      <Canvas>
        <defs>
          <Blur id={blur} sd={sd} />
        </defs>
        <g filter={`url(#${blur})`}>{children}</g>
      </Canvas>
    </div>
  )
}

// Bloom strokes: width relative to the line, and opacity.
const BLOOM = [
  [11, 0.025],
  [7, 0.04],
  [4.5, 0.06],
] as const

// A light on a circle of radius r with its head at angle 0 (pointing right)
// and a tail of `tail` degrees behind it: emerald, then sky, then a violet
// head. `paint` turns and scales it. Strokes keep their width when scaled.
// The bloom is wide, faint copies of the stroke, so it needs no filter.
export function Comet({ k, id, r, tail, head = 1, bloom = 1, width = 1.4 }: { k: string; id: string; r: number; tail: number; head?: number; bloom?: number; width?: number }) {
  const grad = `${id}-${k}-grad`
  const spot = `${id}-${k}-spot`
  const [x1, y1] = polar(r, -tail)
  const d = arc(r, -tail, 0)
  return (
    <g data-k={k} opacity={0}>
      <defs>
        <CometGradient id={grad} x1={x1} y1={y1} x2={C + r} y2={C} />
        <radialGradient id={spot}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.3" stopColor={VIOLET} stopOpacity="0.45" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke={`url(#${grad})`} strokeLinecap="round">
        {BLOOM.map(([w, o], i) => (
          <path key={i} d={d} strokeWidth={width * w} strokeOpacity={o * bloom} vectorEffect="non-scaling-stroke" />
        ))}
        <path d={d} strokeWidth={width * 2.2} strokeOpacity="0.22" vectorEffect="non-scaling-stroke" />
        <path d={d} strokeWidth={width} vectorEffect="non-scaling-stroke" />
      </g>
      {head > 0 && (
        <g>
          <circle cx={C + r} cy={C} r={8 * head} fill={`url(#${spot})`} />
          <circle cx={C + r} cy={C} r={1.4 * head} fill="#fff" />
        </g>
      )}
    </g>
  )
}

function CometGradient({ id, x1, y1, x2, y2 }: { id: string; x1: number; y1: number; x2: number; y2: number }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)}>
      <stop offset="0" stopColor={EMERALD} stopOpacity="0" />
      <stop offset="0.45" stopColor={EMERALD} stopOpacity="0.5" />
      <stop offset="0.8" stopColor={SKY} stopOpacity="0.9" />
      <stop offset="1" stopColor={VIOLET} />
    </linearGradient>
  )
}

// Tiny glowing motes: a bright point inside a soft halo of its own color.
// `paint` places each one with `{k}{i}`.
export function Dust({ id, k, motes }: { id: string; k: string; motes: readonly { size: number; color: string }[] }) {
  const palette = [...new Set(motes.map((m) => m.color))]
  return (
    <>
      <defs>
        {palette.map((color, i) => (
          <radialGradient key={i} id={`${id}-mote${i}`}>
            <stop offset="0" stopColor={color} stopOpacity="0.55" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {motes.map(({ size, color }, i) => (
        <g key={i} data-k={`${k}${i}`} opacity={0}>
          <circle r={size * 3.2} fill={`url(#${id}-mote${palette.indexOf(color)})`} />
          <circle r={size} fill={color} />
          <circle r={size * 0.45} fill="#fff" fillOpacity="0.8" />
        </g>
      ))}
    </>
  )
}
