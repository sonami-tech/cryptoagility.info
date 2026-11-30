import { useId, type CSSProperties } from 'react'
import { FundsSafe } from './FundsSafe'
import { BROKEN, COLORS, FRAME, PANEL, SEQUENCE, useTimeline } from './shared'
import './hero-animation.css'

// Concept B: a chain keeps producing blocks while a signature module sits
// in a socket above it. When the module cracks, it ejects and the next one
// clicks in. Block production barely pauses.

type Phase = 'sign' | 'break' | 'swap' | 'fade'
type Step = { scheme: number; phase: Phase; ms: number; head: number }

const PRESET = 3
const SIGNS = [3, 3, 3, 4]

// Blocks already on screen when a loop starts, then one per 'sign' step.
const BLOCKS: number[] = Array<number>(PRESET).fill(0)
const STEPS: readonly Step[] = SEQUENCE.flatMap((_, s) => {
  const out: Step[] = []
  for (let k = 0; k < SIGNS[s]; k++) {
    BLOCKS.push(s)
    out.push({ scheme: s, phase: 'sign', ms: k === 0 && s > 0 ? 1300 : 1000, head: BLOCKS.length })
  }
  const head = BLOCKS.length
  if (s < SEQUENCE.length - 1) {
    out.push({ scheme: s, phase: 'break', ms: 1200, head }, { scheme: s + 1, phase: 'swap', ms: 800, head })
  } else {
    out.push({ scheme: s, phase: 'fade', ms: 700, head })
  }
  return out
})
// Still frame: the first block signed with the new scheme, after older ones.
const STILL = STEPS.findIndex((x) => x.scheme === 1 && x.phase === 'sign')

const SOCKET_Y = 104
const CHAIN_Y = 262
const STAMP_X = 200
const PITCH = 92
const CARD_W = 136
const CARD_H = 52

type CardState = 'waiting' | 'seated' | 'cracked' | 'ejected'

const CARD_MOTION: Record<CardState, CSSProperties> = {
  waiting: { transform: 'translateY(-96px)', opacity: 0 },
  seated: { transform: 'translateY(0)', opacity: 1 },
  cracked: { transform: 'translateY(0)', opacity: 1 },
  ejected: { transform: 'translate(150px, -50px) rotate(24deg)', opacity: 0 },
}

function cardState(i: number, scheme: number, phase: Phase): CardState {
  if (i > scheme) return 'waiting'
  if (i < scheme) return 'ejected'
  return phase === 'break' ? 'cracked' : 'seated'
}

function Card({ i, state }: { i: number; state: CardState }) {
  const cracked = state === 'cracked'
  const color = cracked ? BROKEN : COLORS[i]
  const x = STAMP_X - CARD_W / 2
  const y = SOCKET_Y - CARD_H / 2
  const paint = { transition: 'stroke 250ms ease, fill 250ms ease' }
  const ease = state === 'ejected' ? 'cubic-bezier(0.5, 0, 0.9, 0.5)' : 'cubic-bezier(0.25, 1.4, 0.5, 1)'
  return (
    <g
      style={{
        ...CARD_MOTION[state],
        transformBox: 'fill-box',
        transformOrigin: 'center',
        transition: `transform 650ms ${ease}, opacity 450ms ease`,
      }}
    >
      <g className={cracked ? 'ha-shake' : undefined}>
        <rect x={x} y={y} width={CARD_W} height={CARD_H} rx={12} fill={PANEL} stroke={color} strokeWidth={2} style={paint} />
        <rect x={x + 6} y={y + 6} width={CARD_W - 12} height={CARD_H - 12} rx={8} fill={color} fillOpacity={0.12} style={paint} />
        {[-36, -18, 0, 18, 36].map((dx) => (
          <rect key={dx} x={STAMP_X + dx - 4} y={y + CARD_H} width={8} height={7} rx={1.5} fill={color} fillOpacity={0.7} style={paint} />
        ))}
        <text
          x={STAMP_X}
          y={SOCKET_Y + 6}
          textAnchor="middle"
          className="font-mono"
          fontSize={17}
          fontWeight={700}
          style={{ fill: cracked ? '#fecdd3' : color, transition: 'fill 250ms ease' }}
        >
          {SEQUENCE[i]}
        </text>
        {cracked && (
          <g fill="none" stroke={BROKEN} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <line className="ha-draw" pathLength={1} x1={STAMP_X - 48} y1={SOCKET_Y} x2={STAMP_X + 48} y2={SOCKET_Y} />
            <polyline
              className="ha-draw"
              pathLength={1}
              points={`${x + CARD_W - 22},${y} ${x + CARD_W - 32},${y + 14} ${x + CARD_W - 24},${y + 24} ${x + CARD_W - 38},${y + 40}`}
            />
          </g>
        )}
      </g>
    </g>
  )
}

function Block({ n, head, scheme, active, phase }: { n: number; head: number; scheme: number; active: number; phase: Phase }) {
  const offset = head - 1 - n
  const broken = scheme < active || (scheme === active && phase === 'break')
  const color = scheme < active ? '#64748b' : broken ? BROKEN : COLORS[scheme]
  const paint = { transition: 'stroke 400ms ease, fill 400ms ease' }
  return (
    <g style={{ transform: `translateX(${-offset * PITCH}px)`, transition: 'transform 600ms cubic-bezier(0.3, 0.7, 0.3, 1)' }}>
      <g className={offset === 0 ? 'ha-pop' : undefined}>
        <rect x={STAMP_X - 36} y={CHAIN_Y - 36} width={72} height={72} rx={12} fill={PANEL} stroke={color} strokeWidth={1.8} style={paint} />
        <rect x={STAMP_X - 24} y={CHAIN_Y - 22} width={48} height={4} rx={2} fill="#334155" />
        <rect x={STAMP_X - 24} y={CHAIN_Y - 12} width={32} height={4} rx={2} fill="#334155" />
        <text
          x={STAMP_X}
          y={CHAIN_Y + 20}
          textAnchor="middle"
          className="font-mono"
          fontSize={12}
          fontWeight={700}
          style={{ fill: color, transition: 'fill 400ms ease' }}
        >
          {SEQUENCE[scheme]}
        </text>
      </g>
    </g>
  )
}

export function ConceptB() {
  const id = useId()
  const { step, index, loop, still } = useTimeline(STEPS, STILL)
  const { scheme, phase, head } = step
  const live = phase === 'break' ? BROKEN : COLORS[scheme]
  const first = Math.max(0, head - 4)

  return (
    <div className={FRAME} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id={`${id}-fade`} x1="0" x2="1">
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset="0.22" stopColor="white" />
            <stop offset="0.78" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </linearGradient>
          <mask id={`${id}-mask`}>
            <rect width={400} height={400} fill={`url(#${id}-fade)`} />
          </mask>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" style={{ stopColor: live, stopOpacity: 0.3, transition: 'stop-color 400ms ease' }} />
            <stop offset="1" style={{ stopColor: live, stopOpacity: 0, transition: 'stop-color 400ms ease' }} />
          </radialGradient>
        </defs>

        <g key={loop} className="ha-fade" style={{ opacity: phase === 'fade' ? 0 : 1, transition: 'opacity 600ms ease' }}>
          <ellipse cx={STAMP_X} cy={SOCKET_Y} rx={170} ry={110} fill={`url(#${id}-glow)`} />

          {/* Socket that holds the active signature module. */}
          <rect x={STAMP_X - 86} y={SOCKET_Y - 44} width={172} height={88} rx={20} fill="#0f172a" stroke="#1e293b" strokeWidth={1.5} />
          <path
            d={`M${STAMP_X - 86} ${SOCKET_Y - 20} v-10 a14 14 0 0 1 14 -14 h10 M${STAMP_X + 86} ${SOCKET_Y - 20} v-10 a14 14 0 0 0 -14 -14 h-10 M${STAMP_X - 86} ${SOCKET_Y + 20} v10 a14 14 0 0 0 14 14 h10 M${STAMP_X + 86} ${SOCKET_Y + 20} v10 a14 14 0 0 1 -14 14 h-10`}
            fill="none"
            stroke={live}
            strokeWidth={2}
            strokeLinecap="round"
            style={{ transition: 'stroke 300ms ease' }}
          />
          <text x={STAMP_X} y={SOCKET_Y - 56} textAnchor="middle" fontSize={10.5} fontWeight={700} letterSpacing={2.4} fill="#64748b">
            SIGNATURE SCHEME
          </text>
          {SEQUENCE.map((_, i) => (
            <Card key={i} i={i} state={cardState(i, scheme, phase)} />
          ))}
          {phase === 'swap' && !still && (
            <rect
              key={`click-${index}`}
              className="ha-ring"
              x={STAMP_X - 86}
              y={SOCKET_Y - 44}
              width={172}
              height={88}
              rx={20}
              fill="none"
              stroke={COLORS[scheme]}
              strokeWidth={2.5}
            />
          )}

          {/* Link from the module down to the block it signs. */}
          <line
            className="ha-flow"
            x1={STAMP_X}
            y1={SOCKET_Y + 52}
            x2={STAMP_X}
            y2={CHAIN_Y - 42}
            stroke={live}
            strokeWidth={2}
            strokeLinecap="round"
            strokeOpacity={phase === 'sign' ? 0.8 : 0.25}
            style={{ transition: 'stroke 300ms ease, stroke-opacity 300ms ease' }}
          />
          {phase === 'sign' && !still && (
            <circle
              key={`pulse-${index}`}
              className="ha-ping"
              cx={STAMP_X}
              cy={CHAIN_Y}
              r={46}
              fill="none"
              stroke={COLORS[scheme]}
              strokeWidth={2}
            />
          )}

          {/* The chain. New blocks land under the module and slide left. */}
          <g mask={`url(#${id}-mask)`}>
            <line x1={0} y1={CHAIN_Y} x2={400} y2={CHAIN_Y} stroke="#1e293b" strokeWidth={2} />
            <g className="ha-breathe">
              <rect
                x={STAMP_X + PITCH - 36}
                y={CHAIN_Y - 36}
                width={72}
                height={72}
                rx={12}
                fill="none"
                stroke="#334155"
                strokeWidth={1.5}
                strokeDasharray="5 5"
              />
              <path d={`M${STAMP_X + PITCH - 8} ${CHAIN_Y} h16 M${STAMP_X + PITCH} ${CHAIN_Y - 8} v16`} stroke="#475569" strokeWidth={2} strokeLinecap="round" />
            </g>
            {BLOCKS.slice(first, head).map((s, k) => (
              <Block key={first + k} n={first + k} head={head} scheme={s} active={scheme} phase={phase} />
            ))}
          </g>

          <FundsSafe y={362} />
        </g>
      </svg>
    </div>
  )
}
