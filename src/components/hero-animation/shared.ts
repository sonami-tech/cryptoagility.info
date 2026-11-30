import { useLayoutEffect, useSyncExternalStore, type RefObject } from 'react'

// The title gradient colors (Tailwind 400 shades).
export const EMERALD = '#34d399'
export const SKY = '#38bdf8'
export const VIOLET = '#a78bfa'

// Every demo is drawn on a 335 unit square, the box width on a 375px phone.
export const SIZE = 335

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

const f = (n: number) => +n.toFixed(2)

// Smooth closed path through points, as cubic curves (Catmull-Rom).
export function closedPath(points: readonly (readonly [number, number])[]) {
  const n = points.length
  let d = `M${f(points[0][0])} ${f(points[0][1])}`
  for (let i = 0; i < n; i++) {
    const [x0, y0] = points[(i - 1 + n) % n]
    const [x1, y1] = points[i]
    const [x2, y2] = points[(i + 1) % n]
    const [x3, y3] = points[(i + 2) % n]
    d += `C${f(x1 + (x2 - x0) / 6)} ${f(y1 + (y2 - y0) / 6)} ${f(x2 - (x3 - x1) / 6)} ${f(y2 - (y3 - y1) / 6)} ${f(x2)} ${f(y2)}`
  }
  return `${d}Z`
}

// A data URL for an inline SVG drawn on the shared square.
export function svgData(body: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">${body}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// The same as a CSS url(), for use as a mask image.
export const svgUrl = (body: string) => `url("${svgData(body)}")`

// Mask styles for a CSS image, scaled to the box.
export const maskStyle = (image: string) => ({
  maskImage: image,
  WebkitMaskImage: image,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
})
