import type { CSSProperties } from 'react'
import { Stage } from './Stage'
import { ROSE, SIZE, SKY, track, u, type Frame, type Tracks } from './shared'

// "The Two Dates". The same break hits two chains on the same day. One is
// ready the next day; the other sheds a whole year of leaves first.

const LOOP = 5
const STILL = 3.2
const CARD = { w: 136, h: 186, header: 32, gap: 20 }
const LEFT = (SIZE - 2 * CARD.w - CARD.gap) / 2
const TOP = (SIZE - CARD.h) / 2 - 2
const IVORY = '#f5f1e8'
const INK = '#0f172a'
const SLIDE_EASE = 'cubic-bezier(0.55, 0, 0.75, 0.6)'

type Leaf = { day: string; month: string; year: string; accent?: boolean }
const leaf = (date: string, accent = false): Leaf => {
  const [day, month, year] = date.split(' ')
  return { day, month, year, accent }
}

const LEFT_LEAVES = [leaf('01 JAN 2027'), leaf('02 JAN 2027', true)]
const RIGHT_LEAVES = [
  '01 JAN 2027',
  '02 JAN 2027',
  '16 JAN 2027',
  '05 FEB 2027',
  '12 MAR 2027',
  '24 APR 2027',
  '06 JUN 2027',
  '18 JUL 2027',
  '29 AUG 2027',
  '08 OCT 2027',
  '19 NOV 2027',
  '31 DEC 2027',
].map((d) => leaf(d))
RIGHT_LEAVES.push(leaf('01 JAN 2028', true))

// When each leaf starts to slide off, and for how long. Both stacks turn their
// first leaf together; the right stack then speeds up and slows to a stop at 2.5s.
const TURN = 0.36
const LEFT_SHED = [0.6]
// Start times for the right stack: the first leaf turns with the left one, then
// the rest speed up and ease to a stop so the last leaf lands at 2.5s.
const RIGHT_SHED = RIGHT_LEAVES.slice(0, -1).map((_, i, all) => {
  if (i === 0) return 0.6
  const p = (i - 1) / (all.length - 2)
  return 0.9 + (2.5 - TURN - 0.9) * (0.55 * p + 0.45 * p * p)
})

const LIFT: Frame[] = [
  [4, { transform: 'translateY(0)', opacity: 1 }, 'cubic-bezier(0.4, 0, 0.9, 0.6)'],
  [4.38, { transform: `translateY(-${u(40)})`, opacity: 0 }],
]
const RISE: Frame[] = [
  [4.28, { transform: `translateY(${u(28)})`, opacity: 0 }, 'cubic-bezier(0.3, 0.6, 0.4, 1)'],
  [4.5, { transform: `translateY(${u(9)})`, opacity: 1 }, 'cubic-bezier(0.2, 0.6, 0.3, 1)'],
  [4.95, { transform: 'translateY(0)', opacity: 1 }],
]

const shed = (start: number) =>
  track(LOOP, [
    [start, { transform: 'translateY(0)' }, SLIDE_EASE],
    [start + TURN, { transform: 'translateY(115%)' }],
  ])

const TRACKS: Tracks = {
  lift: track(LOOP, LIFT),
  rise: track(LOOP, RISE),
  slash: track(LOOP, [
    [0.5, { transform: 'scaleX(0)' }, 'cubic-bezier(0.3, 0, 0.1, 1)'],
    [0.72, { transform: 'scaleX(1)' }],
  ]),
}
LEFT_SHED.forEach((t, i) => (TRACKS[`l${i}`] = shed(t)))
RIGHT_SHED.forEach((t, i) => (TRACKS[`r${i}`] = shed(t)))

function Page({ leaf: { day, month, year, accent }, track: name, z }: { leaf: Leaf; track?: string; z: number }) {
  const big: CSSProperties = { fontSize: u(42), lineHeight: 1, letterSpacing: '-0.03em' }
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center font-sans font-bold tabular-nums"
      data-track={name}
      style={{
        zIndex: z,
        background: `linear-gradient(180deg, #faf7f0, ${IVORY})`,
        color: INK,
        boxShadow: `0 ${u(-8)} ${u(14)} ${u(-8)} rgba(15,23,42,0.45)`,
        gap: u(5),
      }}
    >
      <span style={{ fontSize: u(11), letterSpacing: '0.3em', marginLeft: '0.3em', color: '#64748b' }}>{month}</span>
      <span style={big}>{day}</span>
      <span style={{ ...big, color: '#334155' }}>{year}</span>
      {accent && <span className="absolute inset-x-0 bottom-0" style={{ height: u(4), background: SKY }} />}
    </div>
  )
}

function Calendar({ x, leaves, prefix }: { x: number; leaves: Leaf[]; prefix?: string }) {
  const ring = (cx: number) => (
    <span
      className="absolute rounded-full bg-slate-950"
      style={{ left: u(cx - 4), top: u(CARD.header / 2 - 4), width: u(8), height: u(8), boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.6)' }}
    />
  )
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        left: u(x),
        top: u(TOP),
        width: u(CARD.w),
        height: u(CARD.h),
        borderRadius: u(12),
        background: '#e7e1d4',
        boxShadow: `0 ${u(18)} ${u(40)} ${u(-16)} rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)`,
      }}
    >
      <div className="absolute inset-x-0 top-0" style={{ height: u(CARD.header), background: 'linear-gradient(180deg, #334155, #1e293b)' }}>
        {ring(CARD.w * 0.28)}
        {ring(CARD.w * 0.72)}
      </div>
      <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: u(CARD.header) }}>
        {leaves.map((l, i) => (
          <Page key={i} leaf={l} z={leaves.length - i} track={prefix && i < leaves.length - 1 ? `${prefix}${i}` : undefined} />
        ))}
      </div>
    </div>
  )
}

function Pair({ animate }: { animate: boolean }) {
  const right = LEFT + CARD.w + CARD.gap
  if (!animate) {
    return (
      <>
        <Calendar x={LEFT} leaves={[LEFT_LEAVES[0]]} />
        <Calendar x={right} leaves={[RIGHT_LEAVES[0]]} />
      </>
    )
  }
  return (
    <>
      <Calendar x={LEFT} leaves={LEFT_LEAVES} prefix="l" />
      <Calendar x={right} leaves={RIGHT_LEAVES} prefix="r" />
      <div
        className="absolute origin-left"
        data-track="slash"
        style={{ left: u(LEFT - 8), top: u(TOP + CARD.header / 2 + 6), width: u(2 * CARD.w + CARD.gap + 16), height: u(2.5), rotate: '-3deg' }}
      >
        <div className="absolute inset-0 rounded-full opacity-50" style={{ background: ROSE, filter: `blur(${u(5)})` }} />
        <div className="absolute inset-0 rounded-full" style={{ background: ROSE }} />
      </div>
    </>
  )
}

export function Dates() {
  return (
    <Stage tracks={TRACKS} loop={LOOP} still={STILL}>
      <div className="absolute inset-0" data-track="rise">
        <Pair animate={false} />
      </div>
      <div className="absolute inset-0" data-track="lift">
        <Pair animate />
      </div>
    </Stage>
  )
}
