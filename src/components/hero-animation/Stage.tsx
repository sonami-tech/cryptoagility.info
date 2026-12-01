import { useRef, type ReactNode } from 'react'
import { SIZE, useLoop, type Paint } from './shared'

// Fixed square box for a hero demo. The size never depends on the content,
// so the hero does not shift while the demo runs. There is no frame: the
// drawing floats on the hero background.
export function Stage({ paint, loop, still, children }: { paint: Paint; loop: number; still: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLoop(ref, paint, loop, still)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-hero-anim=""
      className="pointer-events-none relative mx-auto aspect-square w-full max-w-[335px] select-none md:max-w-[460px]"
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        {children}
      </svg>
    </div>
  )
}
