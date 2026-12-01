import { useRef, type ReactNode } from 'react'
import { useLoop, type Paint } from './shared'

// Fixed square box for the hero graphic. The size never depends on the content,
// so the hero does not shift while it animates. There is no frame: the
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
      {children}
    </div>
  )
}
