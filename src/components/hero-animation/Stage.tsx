import { useRef, type ReactNode } from 'react'
import { useLoop, type Tracks } from './shared'

const NO_TRACKS: Tracks = {}

// Fixed square box for a hero demo. The size never depends on the content,
// so the hero does not shift while the demo runs. There is no frame: the
// drawing floats on the hero background.
export function Stage({ tracks = NO_TRACKS, loop = 1, still = 0, children }: { tracks?: Tracks; loop?: number; still?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLoop(ref, tracks, loop, still)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-hero-anim=""
      className="pointer-events-none relative mx-auto aspect-square w-full max-w-[335px] select-none overflow-hidden md:max-w-[460px]"
    >
      {children}
    </div>
  )
}
