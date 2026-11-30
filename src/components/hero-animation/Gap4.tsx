import type { CSSProperties } from 'react'
import { Stage } from './Stage'
import { AMBER, EMERALD, ROSE, SIZE, SKY, track, u, type Tracks } from './shared'

// "The Gap", four rows. One row per level, in the hero level bar colors, so the
// bar is the legend. Every row hits the same break after column 4. Row 1 switches
// at once, row 2 misses one beat, row 3 misses five, and row 4 is still waiting.

const LOOP = 8
const BEAT = 0.4
const STILL = 6
const COLS = 12
const PITCH = 24
const ROW_PITCH = 48
const MARK = 12
const MID = SIZE / 2
const x = (col: number) => MID + (col - (COLS - 1) / 2) * PITCH
const y = (row: number) => MID + (row - 1.5) * ROW_PITCH
const CUT = (x(3) + x(4)) / 2
const TOP = y(0) - 20
const BOTTOM = y(3) + 20

// First post-break column for each row, or null when the row never restarts.
const RESTART = [4, 5, 9, null] as const
const COLORS = [EMERALD, SKY, AMBER]
const at = (col: number) => col * BEAT
const printed = (col: number, row: number) => col < 4 || (RESTART[row] !== null && col >= RESTART[row])

const POP = 'cubic-bezier(0.34, 1.56, 0.64, 1)'
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'
const SLIDE = { start: 6.8, end: LOOP }

const TRACKS: Tracks = {
  strip: track(LOOP, [
    [SLIDE.start, { transform: 'translateX(0)', opacity: 1 }, EASE],
    [SLIDE.start + 0.8, { opacity: 0.6 }, 'ease-in'],
    [SLIDE.end, { transform: `translateX(-${u(COLS * PITCH)})`, opacity: 0 }],
  ]),
  cut: track(LOOP, [
    [1.6, { transform: 'scaleY(0)' }, 'cubic-bezier(0.3, 0, 0.2, 1)'],
    [1.9, { transform: 'scaleY(1)' }],
  ]),
  // Steps one column per beat, fades out over the hold, and fades back in at column 1.
  playhead: track(LOOP, [
    ...Array.from({ length: COLS }, (_, col) => {
      const style = { transform: `translateX(${u(x(col) - x(0))})`, opacity: 1 }
      return [
        [at(col), style, 'linear'],
        [at(col + 1) - (col < COLS - 1 ? 0.12 : 0), style, EASE],
      ] as const
    }).flat(),
    [5.8, { transform: `translateX(${u(x(COLS - 1) - x(0))})`, opacity: 0 }, 'step-end'],
    [5.9, { transform: 'translateX(0)', opacity: 0 }, 'linear'],
    [7.4, { transform: 'translateX(0)', opacity: 0 }, 'ease-in-out'],
    [LOOP, { transform: 'translateX(0)', opacity: 1 }],
  ]),
}
for (let row = 0; row < 4; row++) {
  for (let col = 0; col < COLS; col++) {
    const t = at(col)
    if (printed(col, row)) {
      TRACKS[`m${row}-${col}`] = track(LOOP, [
        [t, { opacity: 0, transform: 'scale(0.6)' }, POP],
        [t + 0.18, { opacity: 1, transform: 'scale(1)' }],
      ])
      TRACKS[`g${row}-${col}`] = track(LOOP, [
        [t, { opacity: 0 }, 'linear'],
        [t + 0.05, { opacity: 0.6 }, 'ease-out'],
        [t + 0.65, { opacity: 0.15 }],
      ])
    } else {
      // A missed slot turns rose when the playhead passes it, and clears during the slide.
      TRACKS[`d${row}-${col}`] = track(LOOP, [
        [t + 0.05, { opacity: 0 }, 'ease-out'],
        [t + 0.25, { opacity: 0.4 }, 'linear'],
        [SLIDE.start + 0.2, { opacity: 0.4 }, 'ease-in-out'],
        [SLIDE.end - 0.2, { opacity: 0 }],
      ])
    }
  }
}

function box(cx: number, cy: number, size: number): CSSProperties {
  return { left: u(cx - size / 2), top: u(cy - size / 2), width: u(size), height: u(size) }
}

function Mark({ row, col }: { row: number; col: number }) {
  const after = col >= 4
  const color = after ? COLORS[row] : '#f8fafc'
  const shape: CSSProperties = { ...box(x(col), y(row), MARK), rotate: after ? '45deg' : undefined, background: color, borderRadius: u(1.5) }
  return (
    <>
      <div className="absolute" data-track={`g${row}-${col}`} style={{ ...shape, filter: `blur(${u(4)})`, scale: '1.25' }} />
      <div className="absolute" data-track={`m${row}-${col}`} style={shape} />
    </>
  )
}

export function Gap4() {
  const slots = []
  const marks = []
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < COLS; col++) {
      slots.push(<circle key={`s${row}-${col}`} cx={x(col)} cy={y(row)} r={1.5} fill="#94a3b8" fillOpacity={0.25} />)
      if (printed(col, row)) marks.push(<Mark key={`m${row}-${col}`} row={row} col={col} />)
      else slots.push(<circle key={`d${row}-${col}`} data-track={`d${row}-${col}`} cx={x(col)} cy={y(row)} r={1.5} fill={ROSE} />)
    }
  }
  const fade = `linear-gradient(90deg, transparent ${u(2)}, black ${u(x(0) - 10)})`

  return (
    <Stage tracks={TRACKS} loop={LOOP} still={STILL}>
      <div
        className="absolute"
        data-track="playhead"
        style={{
          left: u(x(0) - 14),
          top: u(TOP - 18),
          width: u(28),
          height: u(BOTTOM - TOP + 36),
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.08), rgba(255,255,255,0.04) 50%, transparent)',
        }}
      />
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        {slots}
      </svg>
      <div className="absolute inset-0" style={{ maskImage: fade }}>
        <div className="absolute inset-0" data-track="strip">
          <div className="absolute origin-top" data-track="cut" style={{ left: u(CUT - 8), top: u(TOP), width: u(16), height: u(BOTTOM - TOP) }}>
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 opacity-70" style={{ width: u(3), background: ROSE, filter: `blur(${u(2.5)})` }} />
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{ width: u(1.5), background: ROSE }} />
          </div>
          {marks}
        </div>
      </div>
    </Stage>
  )
}
