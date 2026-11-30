import { useEffect, useState, useSyncExternalStore } from 'react'

// Each scheme in turn breaks and the next one takes its place.
// The first is classical; the rest are post-quantum, because any scheme can break.
export const SEQUENCE = ['ECDSA', 'ML-DSA', 'SLH-DSA', 'FN-DSA'] as const

// Accent color for each scheme in SEQUENCE.
export const COLORS = ['#38bdf8', '#34d399', '#a78bfa', '#5eead4'] as const

export const BROKEN = '#fb7185'
export const SAFE = '#34d399'
export const WARN = '#fbbf24'
export const PANEL = '#0b1222'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches)
}

// Steps through a fixed list on a timer. Each step only changes classes and
// styles on a small SVG, so CSS transitions and keyframes do the motion.
// With reduced motion the list holds at `stillIndex`.
export function useTimeline<S extends { ms: number }>(steps: readonly S[], stillIndex: number) {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState({ index: 0, loop: 0 })

  useEffect(() => {
    if (reduced) return
    const id = window.setTimeout(
      () => setPos((p) => (p.index + 1 < steps.length ? { ...p, index: p.index + 1 } : { index: 0, loop: p.loop + 1 })),
      steps[pos.index].ms,
    )
    return () => window.clearTimeout(id)
  }, [pos, steps, reduced])

  const index = reduced ? stillIndex : pos.index
  return { step: steps[index], index, loop: reduced ? 0 : pos.loop, still: reduced }
}

// Point at `r` from (cx, cy) in direction `deg`, measured clockwise from the x axis.
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

// Square, fixed-size box so the hero never shifts while the animation runs.
export const FRAME = 'ha-root relative mx-auto aspect-square w-full max-w-[340px] select-none md:max-w-[460px]'
