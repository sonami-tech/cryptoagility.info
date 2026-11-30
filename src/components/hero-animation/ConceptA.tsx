import { useId, type CSSProperties } from 'react'
import { FundsSafe } from './FundsSafe'
import { BROKEN, COLORS, FRAME, PANEL, SAFE, SEQUENCE, WARN, polar, useTimeline } from './shared'
import './hero-animation.css'

// Concept A: a vault sits inside a shield made of the active scheme.
// Attacks bounce off until one cracks the shield; the next scheme's shield
// forms at once and the vault never opens.

type Phase = 'hold' | 'break' | 'fade'
type Step = { scheme: number; phase: Phase; ms: number }

const STEPS: readonly Step[] = [
  { scheme: 0, phase: 'hold', ms: 2800 },
  { scheme: 0, phase: 'break', ms: 1300 },
  { scheme: 1, phase: 'hold', ms: 2600 },
  { scheme: 1, phase: 'break', ms: 1300 },
  { scheme: 2, phase: 'hold', ms: 2600 },
  { scheme: 2, phase: 'break', ms: 1300 },
  { scheme: 3, phase: 'hold', ms: 3000 },
  { scheme: 3, phase: 'fade', ms: 700 },
]
const STILL = 2

const CX = 200
const CY = 192
const R = 116
// Where the breaking strike lands: the upper right corner of the shield.
const HIT = polar(CX, CY, R, -30)
// Angles that background attacks come from, with staggered start times.
const SHOTS = [
  { deg: -150, delay: 0 },
  { deg: -100, delay: 1.1 },
  { deg: -55, delay: 2.0 },
  { deg: 15, delay: 0.5 },
  { deg: 45, delay: 1.6 },
  { deg: 140, delay: 0.9 },
  { deg: 200, delay: 2.3 },
]

const hexagon = (r: number) =>
  Array.from({ length: 6 }, (_, k) => polar(CX, CY, r, -90 + 60 * k).join(',')).join(' ')

// Distance from the center to the hexagon edge in direction `deg`.
function edge(deg: number) {
  const m = ((deg % 60) + 60) % 60
  const off = m > 30 ? m - 60 : m
  return (R * Math.cos(Math.PI / 6)) / Math.cos((off * Math.PI) / 180)
}

type ShieldState = 'future' | 'active' | 'broken' | 'gone' | 'ghost'

const SHIELD_STYLE: Record<ShieldState, CSSProperties> = {
  future: { transform: 'scale(0.55)', opacity: 0 },
  active: { transform: 'scale(1)', opacity: 1 },
  broken: { transform: 'scale(1)', opacity: 1 },
  gone: { transform: 'scale(1.28)', opacity: 0 },
  ghost: { transform: 'scale(1.3)', opacity: 0.3 },
}

function Shield({ i, state }: { i: number; state: ShieldState }) {
  const cracked = state === 'broken' || state === 'ghost'
  const color = cracked ? BROKEN : COLORS[i]
  const [tx, ty] = [CX, CY - R]
  const paint = { stroke: color, transition: 'stroke 300ms ease, fill 300ms ease' }
  return (
    <g
      className="ha-box"
      style={{
        ...SHIELD_STYLE[state],
        transformOrigin: `${CX}px ${CY}px`,
        transformBox: 'view-box',
        transition: 'transform 800ms cubic-bezier(0.2, 1.3, 0.4, 1), opacity 600ms ease',
      }}
    >
      <g className={state === 'broken' ? 'ha-shake' : undefined}>
        <polygon points={hexagon(R)} fill={color} fillOpacity={0.05} strokeWidth={14} strokeOpacity={0.12} style={paint} />
        <polygon points={hexagon(R)} fill="none" strokeWidth={2.5} strokeLinejoin="round" style={paint} />
        <polygon points={hexagon(R - 13)} fill="none" strokeWidth={1} strokeOpacity={0.45} strokeDasharray="2 6" style={paint} />
        {cracked && (
          <g fill="none" stroke={BROKEN} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline className="ha-draw" pathLength={1} points={`${HIT[0]},${HIT[1]} ${HIT[0] - 14},${HIT[1] + 10} ${HIT[0] - 12},${HIT[1] + 24} ${HIT[0] - 26},${HIT[1] + 36}`} />
            <polyline className="ha-draw" pathLength={1} points={`${HIT[0]},${HIT[1]} ${HIT[0] - 20},${HIT[1] - 4} ${HIT[0] - 30},${HIT[1] - 16}`} />
            <polyline className="ha-draw" pathLength={1} points={`${HIT[0]},${HIT[1]} ${HIT[0] - 2},${HIT[1] + 20} ${HIT[0] + 4},${HIT[1] + 32}`} />
          </g>
        )}
        <rect x={tx - 54} y={ty - 16} width={108} height={32} rx={16} fill={PANEL} strokeWidth={1.5} style={paint} />
        <text
          x={tx}
          y={ty + 5}
          textAnchor="middle"
          className="font-mono"
          fontSize={14}
          fontWeight={700}
          style={{ fill: color, transition: 'fill 300ms ease' }}
        >
          {SEQUENCE[i]}
        </text>
        {cracked && <line className="ha-draw" pathLength={1} x1={tx - 36} y1={ty} x2={tx + 36} y2={ty} stroke={BROKEN} strokeWidth={2} />}
      </g>
    </g>
  )
}

function shieldState(i: number, scheme: number, phase: Phase, still: boolean): ShieldState {
  if (i > scheme) return 'future'
  if (i < scheme) return still && i === scheme - 1 ? 'ghost' : 'gone'
  return phase === 'break' ? 'broken' : 'active'
}

function Vault({ color }: { color: string }) {
  return (
    <g>
      <circle cx={CX} cy={CY} r={58} fill={PANEL} stroke="#334155" strokeWidth={1.5} />
      <circle cx={CX} cy={CY} r={48} fill="none" stroke="#1e293b" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, k) => {
        const [x1, y1] = polar(CX, CY, 42, k * 30)
        const [x2, y2] = polar(CX, CY, 46, k * 30)
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth={1.5} strokeLinecap="round" />
      })}
      <g style={{ color, transition: 'color 400ms ease' }}>
        <path d={`M${CX - 11} ${CY - 2} v-8 a11 11 0 0 1 22 0 v8`} fill="none" stroke="currentColor" strokeWidth={4.5} strokeLinecap="round" />
        <rect x={CX - 18} y={CY - 3} width={36} height={28} rx={6} fill="currentColor" />
        <circle cx={CX} cy={CY + 8} r={3.6} fill={PANEL} />
        <rect x={CX - 1.8} y={CY + 9} width={3.6} height={8} rx={1.8} fill={PANEL} />
      </g>
    </g>
  )
}

export function ConceptA() {
  const id = useId()
  const { step, index, loop, still } = useTimeline(STEPS, STILL)
  const { scheme, phase } = step
  const color = phase === 'break' ? BROKEN : COLORS[scheme]

  return (
    <div className={FRAME} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.28, transition: 'stop-color 500ms ease' }} />
            <stop offset="100%" style={{ stopColor: color, stopOpacity: 0, transition: 'stop-color 500ms ease' }} />
          </radialGradient>
          <linearGradient id={`${id}-trail`}>
            <stop offset="0%" stopColor={WARN} />
            <stop offset="100%" stopColor={WARN} stopOpacity={0} />
          </linearGradient>
        </defs>

        <g key={loop} className="ha-fade" style={{ opacity: phase === 'fade' ? 0 : 1, transition: 'opacity 600ms ease' }}>
          <circle cx={CX} cy={CY} r={190} fill={`url(#${id}-glow)`} />
          <g className="ha-spin-slow">
            <circle cx={CX} cy={CY} r={172} fill="none" stroke="#334155" strokeWidth={1} strokeDasharray="1 9" />
            {[0, 90, 180, 270].map((d) => {
              const [x, y] = polar(CX, CY, 172, d + 45)
              return <circle key={d} cx={x} cy={y} r={2.5} fill="#475569" />
            })}
          </g>
          <circle cx={CX} cy={CY} r={150} fill="none" stroke="#1e293b" strokeWidth={1} />

          {!still && (
            <g style={{ opacity: phase === 'hold' ? 1 : 0.4, transition: 'opacity 300ms ease' }}>
              {SHOTS.map(({ deg, delay }) => {
                const d = edge(deg)
                return (
                  <g key={deg} transform={`rotate(${deg} ${CX} ${CY})`}>
                    <g className="ha-shot" style={{ animationDelay: `${delay}s` }}>
                      <rect x={CX + d + 6} y={CY - 1.25} width={26} height={2.5} rx={1.25} fill={`url(#${id}-trail)`} />
                      <circle cx={CX + d + 6} cy={CY} r={2.6} fill="#fde68a" />
                    </g>
                    <circle
                      className="ha-spark"
                      style={{ animationDelay: `${delay}s`, stroke: COLORS[scheme], transition: 'stroke 300ms ease' }}
                      cx={CX + d}
                      cy={CY}
                      r={7}
                      fill="none"
                      strokeWidth={2}
                    />
                  </g>
                )
              })}
            </g>
          )}

          {SEQUENCE.map((_, i) => (
            <Shield key={i} i={i} state={shieldState(i, scheme, phase, still)} />
          ))}

          {phase === 'break' && (
            <g key={`bolt-${index}`}>
              <path
                className="ha-bolt"
                pathLength={1}
                d={`M384 10 L350 48 L364 56 L330 92 L342 98 L${HIT[0]} ${HIT[1]}`}
                fill="none"
                stroke={BROKEN}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <circle className="ha-ping" cx={HIT[0]} cy={HIT[1]} r={22} fill={BROKEN} fillOpacity={0.35} />
            </g>
          )}
          {phase === 'hold' && scheme > 0 && !still && (
            <polygon key={`ring-${index}`} className="ha-ring" points={hexagon(R)} fill="none" stroke={COLORS[scheme]} strokeWidth={3} />
          )}

          <Vault color={SAFE} />
          <FundsSafe y={360} />
        </g>
      </svg>
    </div>
  )
}
