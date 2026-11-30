import { useLayoutEffect, useSyncExternalStore, type RefObject } from 'react'

// Tailwind 400 shades used by the hero level bar, so the bar works as a legend.
export const EMERALD = '#34d399'
export const SKY = '#38bdf8'
export const AMBER = '#fbbf24'
export const ROSE = '#fb7185'

// Every demo is drawn on a 335 unit square, the box width on a 375px phone.
// `u` turns design units into container units, so the drawing scales with the box.
export const SIZE = 335
export const u = (n: number) => `${+((n * 100) / SIZE).toFixed(4)}cqw`

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches)
}

// One keyframe: time in seconds, the style at that time, and the easing to the next keyframe.
export type Frame = readonly [seconds: number, style: Keyframe, easing?: string]
export type Tracks = Record<string, Keyframe[]>

// Turns frames in seconds into Web Animations keyframes for a loop of `loop` seconds.
// The first and last styles hold out to both ends of the loop.
export function track(loop: number, frames: readonly Frame[]): Keyframe[] {
  const out = frames.map(([t, style, easing]) => ({ ...style, offset: t / loop, easing: easing ?? 'linear' }))
  if (out[0].offset > 0) out.unshift({ ...frames[0][1], offset: 0, easing: 'linear' })
  if (out[out.length - 1].offset < 1) out.push({ ...frames[frames.length - 1][1], offset: 1, easing: 'linear' })
  return out
}

// Runs every element under `ref` that has a `data-track` attribute on one shared
// looping timeline. The browser runs the motion, so React renders only once.
// With reduced motion every track holds at `still` seconds.
export function useLoop(ref: RefObject<HTMLElement | null>, tracks: Tracks, loop: number, still: number) {
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = root.querySelectorAll<HTMLElement | SVGElement>('[data-track]')
    const animations = Array.from(targets, (el) =>
      el.animate(tracks[el.dataset.track ?? ''], { duration: loop * 1000, iterations: Infinity, fill: 'both' }),
    )
    if (reduced) {
      animations.forEach((a) => {
        a.pause()
        a.currentTime = still * 1000
      })
    } else {
      const start = document.timeline.currentTime ?? performance.now()
      animations.forEach((a) => {
        a.startTime = start
      })
    }
    return () => animations.forEach((a) => a.cancel())
  }, [ref, tracks, loop, still, reduced])
}
