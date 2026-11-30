import { useRef, type ReactNode } from 'react'
import { useLoop, type Tracks } from './shared'

// Fixed square box for a hero demo. The size never depends on the content,
// so the hero does not shift while the demo runs.
export function Stage({ tracks, loop, still, children }: { tracks: Tracks; loop: number; still: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLoop(ref, tracks, loop, still)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-hero-anim=""
      className="relative mx-auto aspect-square w-full max-w-[340px] select-none overflow-hidden rounded-[28px] border border-white/[0.06] bg-slate-950/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_30px_80px_-40px_rgba(0,0,0,0.8)] [container-type:inline-size] md:max-w-[460px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_0%,rgba(148,163,184,0.07),transparent_65%)]" />
      {children}
    </div>
  )
}
