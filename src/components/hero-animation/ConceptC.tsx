import { useId, type CSSProperties } from 'react'
import { FundsSafe } from './FundsSafe'
import { BROKEN, COLORS, FRAME, PANEL, SEQUENCE, WARN, useTimeline } from './shared'
import './hero-animation.css'

// Concept C: a network of accounts around a core that runs the active scheme.
// When the scheme breaks, a red wave spreads out and exposes accounts. An
// upgrade wave follows close behind and re-secures each one with the next scheme.

type Phase = 'hold' | 'break' | 'swap' | 'fade'
type Step = { scheme: number; phase: Phase; ms: number }

const STEPS: readonly Step[] = [
  ...SEQUENCE.slice(0, -1).flatMap((_, s): Step[] => [
    { scheme: s, phase: 'hold', ms: s === 0 ? 2600 : 2200 },
    { scheme: s, phase: 'break', ms: 1500 },
    { scheme: s + 1, phase: 'swap', ms: 1600 },
  ]),
  { scheme: SEQUENCE.length - 1, phase: 'hold', ms: 2800 },
  { scheme: SEQUENCE.length - 1, phase: 'fade', ms: 700 },
]
const STILL = 3

const CX = 200
const CY = 178
const REACH = 168
// Time for a wave to cross from the core to the outer edge.
const BREAK_MS = 1100
const SWAP_MS = 1100
// In the still frame the upgrade wave has reached this radius.
const STILL_REACH = 128

// Accounts on a sunflower spiral, kept clear of the core and of the bottom pill.
const NODES = Array.from({ length: 46 }, (_, k) => {
  const r = 62 + 102 * Math.sqrt((k + 0.5) / 46)
  const a = k * 2.39996 - Math.PI / 2
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) * 0.92, d: r }
}).filter((n) => n.y < 312)

// Each account links to its two nearest neighbors.
const LINKS = (() => {
  const seen = new Set<string>()
  const out: [number, number][] = []
  NODES.forEach((n, i) => {
    NODES.map((m, j) => ({ j, d: Math.hypot(n.x - m.x, n.y - m.y) }))
      .filter(({ j }) => j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (!seen.has(key)) {
          seen.add(key)
          out.push([i, j])
        }
      })
  })
  return out
})()

function Node({ x, y, d, color, exposed, delay }: { x: number; y: number; d: number; color: string; exposed: boolean; delay: number }) {
  const t = `${delay}ms`
  const style: CSSProperties = { color, transition: `color 250ms ease ${t}` }
  const size = 4.2 + (d / REACH) * 1.4
  return (
    <g style={style}>
      <circle cx={x} cy={y} r={size + 4} fill="currentColor" fillOpacity={0.14} />
      <circle cx={x} cy={y} r={size} fill={PANEL} stroke="currentColor" strokeWidth={1.6} />
      <circle
        cx={x}
        cy={y}
        r={size - 2.4}
        fill="currentColor"
        style={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transform: exposed ? 'scale(0)' : 'scale(1)',
          transition: `transform 250ms ease ${t}`,
        }}
      />
    </g>
  )
}

export function ConceptC() {
  const id = useId()
  const { step, index, loop, still } = useTimeline(STEPS, STILL)
  const { scheme, phase } = step
  const coreColor = phase === 'break' ? BROKEN : COLORS[scheme]

  return (
    <div className={FRAME} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" style={{ stopColor: coreColor, stopOpacity: 0.35, transition: 'stop-color 300ms ease' }} />
            <stop offset="1" style={{ stopColor: coreColor, stopOpacity: 0, transition: 'stop-color 300ms ease' }} />
          </radialGradient>
        </defs>

        <g key={loop} className="ha-fade" style={{ opacity: phase === 'fade' ? 0 : 1, transition: 'opacity 600ms ease' }}>
          <circle cx={CX} cy={CY} r={120} fill={`url(#${id}-glow)`} />
          <g className="ha-spin-slow">
            {[60, 110, 160].map((r) => (
              <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#1e293b" strokeWidth={1} strokeDasharray="2 5" />
            ))}
          </g>

          <g stroke="#1e293b" strokeWidth={1.2}>
            {LINKS.map(([i, j]) => (
              <line key={`${i}-${j}`} x1={NODES[i].x} y1={NODES[i].y} x2={NODES[j].x} y2={NODES[j].y} />
            ))}
          </g>

          {still && (
            <ellipse cx={CX} cy={CY} rx={STILL_REACH + 6} ry={(STILL_REACH + 6) * 0.92} fill={COLORS[scheme]} fillOpacity={0.06} stroke={COLORS[scheme]} strokeWidth={2} />
          )}
          {/* Expanding fronts. They key on the step so each one replays. */}
          {!still && phase === 'break' && (
            <ellipse
              key={`break-${index}`}
              className="ha-wave"
              style={{ animationDuration: `${BREAK_MS}ms` }}
              cx={CX}
              cy={CY}
              rx={REACH}
              ry={REACH * 0.92}
              fill={BROKEN}
              fillOpacity={0.06}
              stroke={BROKEN}
              strokeWidth={2}
            />
          )}
          {!still && phase === 'swap' && (
            <ellipse
              key={`swap-${index}`}
              className="ha-wave"
              style={{ animationDuration: `${SWAP_MS}ms` }}
              cx={CX}
              cy={CY}
              rx={REACH}
              ry={REACH * 0.92}
              fill={COLORS[scheme]}
              fillOpacity={0.08}
              stroke={COLORS[scheme]}
              strokeWidth={2.5}
            />
          )}

          {NODES.map((n, k) => {
            const exposed = phase === 'break' || (still && n.d > STILL_REACH)
            const ms = phase === 'break' ? BREAK_MS : phase === 'swap' ? SWAP_MS : 0
            const delay = still ? 0 : (n.d / REACH) * ms
            return <Node key={k} {...n} color={exposed ? WARN : COLORS[scheme]} exposed={exposed} delay={delay} />
          })}

          {/* Core with the active scheme. */}
          <g className={phase === 'break' && !still ? 'ha-shake' : undefined}>
            <circle cx={CX} cy={CY} r={46} fill={PANEL} stroke={coreColor} strokeWidth={2} style={{ transition: 'stroke 250ms ease' }} />
            <circle cx={CX} cy={CY} r={39} fill={coreColor} fillOpacity={0.1} style={{ transition: 'fill 250ms ease' }} />
          </g>
          {SEQUENCE.map((name, i) => {
            const offset = i - scheme
            const broken = offset === 0 && phase === 'break'
            return (
              <g
                key={name}
                style={{
                  transform: `translateY(${offset * 18}px)`,
                  opacity: offset === 0 ? 1 : 0,
                  transition: 'transform 450ms cubic-bezier(0.3, 1.3, 0.5, 1), opacity 300ms ease',
                }}
              >
                <text
                  x={CX}
                  y={CY + 5}
                  textAnchor="middle"
                  className="font-mono"
                  fontSize={14}
                  fontWeight={700}
                  style={{ fill: broken ? '#fecdd3' : COLORS[i], transition: 'fill 250ms ease' }}
                >
                  {name}
                </text>
                {broken && <line className="ha-draw" pathLength={1} x1={CX - 30} y1={CY} x2={CX + 30} y2={CY} stroke={BROKEN} strokeWidth={2} />}
              </g>
            )
          })}

          <FundsSafe y={362} />
        </g>
      </svg>
    </div>
  )
}
