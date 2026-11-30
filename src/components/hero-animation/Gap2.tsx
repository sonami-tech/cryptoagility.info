import type { CSSProperties } from 'react'
import { Stage } from './Stage'
import { ROSE, SIZE, SKY, track, u, type Frame, type Tracks } from './shared'

// "The Gap", two rows. Both rows hit the same break and get the same new scheme.
// The top row switches at once; the bottom row misses four beats first.

const LOOP = 5.3
const STILL = 3.6
const PITCH = 24
const MID = SIZE / 2
const ROWS = [MID - 22, MID + 22]
const x = (col: number) => MID + (col - 5.5) * PITCH
const CUT = (x(3) + x(4)) / 2
// Beat on which column `col` prints in each row, or null when it stays bare.
const print = (col: number, row: number) => (col < 4 ? (col === 3 ? 0.3 : null) : row === 0 || col >= 8 ? 0.6 + (col - 4) * 0.3 : null)

const SQUARE = 12
const DIAMOND = 16 / Math.SQRT2

function enter(t: number): Keyframe[] {
  return track(LOOP, [
    [t, { opacity: 0, transform: 'scale(0.9)' }, 'cubic-bezier(0.2, 0.7, 0.3, 1)'],
    [t + 0.09, { opacity: 1, transform: 'scale(1)' }],
  ])
}

const SLIDE: Frame[] = [
  [4.5, { transform: 'translateX(0)' }, 'cubic-bezier(0.65, 0, 0.35, 1)'],
  [5.3, { transform: 'translateX(-100%)' }],
]

const TRACKS: Tracks = {
  slide: track(LOOP, SLIDE),
  cut: track(LOOP, [
    [0.45, { opacity: 0, transform: 'scaleY(0.2)' }, 'cubic-bezier(0.2, 0.7, 0.3, 1)'],
    [0.6, { opacity: 1, transform: 'scaleY(1)' }],
  ]),
}
for (let col = 0; col < 12; col++) {
  ROWS.forEach((_, row) => {
    const t = print(col, row)
    if (t !== null) TRACKS[`m${col}-${row}`] = enter(t)
  })
}

function Mark({ col, row, shift = 0, animate }: { col: number; row: number; shift?: number; animate?: boolean }) {
  const diamond = col >= 4
  const size = diamond ? DIAMOND : SQUARE
  const style: CSSProperties = {
    left: u(x(col) + shift - size / 2),
    top: u(ROWS[row] - size / 2),
    width: u(size),
    height: u(size),
    rotate: diamond ? '45deg' : undefined,
    background: diamond ? SKY : '#f8fafc',
    borderRadius: u(1),
  }
  return <div className="absolute" style={style} data-track={animate ? `m${col}-${row}` : undefined} />
}

export function Gap2() {
  const marks = []
  for (let col = 0; col < 12; col++) {
    for (let row = 0; row < 2; row++) {
      if (col < 3) marks.push(<Mark key={`${col}-${row}`} col={col} row={row} />)
      else if (print(col, row) !== null) marks.push(<Mark key={`${col}-${row}`} col={col} row={row} animate />)
    }
  }
  const top = ROWS[0] - 26
  const height = ROWS[1] - ROWS[0] + 52

  return (
    <Stage tracks={TRACKS} loop={LOOP} still={STILL}>
      <div
        className="absolute inset-0"
        style={{ maskImage: `linear-gradient(90deg, transparent ${u(4)}, black ${u(28)}, black calc(100% - ${u(28)}), transparent calc(100% - ${u(4)}))` }}
      >
        <div className="absolute inset-0" data-track="slide">
          <div className="absolute" data-track="cut" style={{ left: u(CUT - 9), top: u(top), width: u(18), height: u(height) }}>
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(closest-side, ${ROSE}38, transparent)`,
              }}
            />
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{ width: u(1.5), background: ROSE }} />
          </div>
          {marks}
          {/* The opening frame, one panel to the right, slides in for a seamless loop. */}
          {[0, 1, 2].flatMap((col) => [0, 1].map((row) => <Mark key={`copy-${col}-${row}`} col={col} row={row} shift={SIZE} />))}
        </div>
      </div>
    </Stage>
  )
}
