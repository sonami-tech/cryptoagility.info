import { useLayoutEffect, useSyncExternalStore, type RefObject } from 'react'

// The title gradient colors (Tailwind 400 shades), plus rose for breaks.
export const EMERALD = '#34d399'
export const SKY = '#38bdf8'
export const VIOLET = '#a78bfa'
export const ROSE = '#fb7185'

// Every demo is drawn on a 335 unit square, the box width on a 375px phone.
export const SIZE = 335
export const C = SIZE / 2

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches)
}

// Sets values on every element marked `data-k={key}`: attributes on SVG
// elements, CSS properties on HTML layers.
export type Set = (key: string, attrs: Record<string, string | number>) => void
// Draws the demo at `t` seconds into its loop.
export type Paint = (t: number, set: Set) => void

// Runs `paint` once per frame on a loop of `loop` seconds. React renders only
// once: each frame writes attributes straight to the marked elements. With
// reduced motion the demo holds at `still` seconds. Off screen it pauses.
export function useLoop(ref: RefObject<HTMLElement | null>, paint: Paint, loop: number, still: number) {
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const nodes = new Map<string, Element[]>()
    root.querySelectorAll('[data-k]').forEach((el) => {
      const key = el.getAttribute('data-k') ?? ''
      nodes.set(key, [...(nodes.get(key) ?? []), el])
    })
    const set: Set = (key, attrs) => {
      for (const el of nodes.get(key) ?? []) {
        for (const name in attrs) {
          if (el instanceof HTMLElement) el.style.setProperty(name, String(attrs[name]))
          else el.setAttribute(name, String(attrs[name]))
        }
      }
    }

    if (reduced) {
      paint(still, set)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      paint(((now - start) / 1000) % loop, set)
      frame = requestAnimationFrame(tick)
    }
    paint(0, set)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    observer.observe(root)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref, paint, loop, still, reduced])
}

export const clamp = (x: number) => Math.min(1, Math.max(0, x))
// Progress from 0 to 1 while t runs from a to b.
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
export const easeOut = (p: number) => 1 - (1 - p) ** 3
export const easeIn = (p: number) => p * p * p
export const smooth = (p: number) => p * p * (3 - 2 * p)
// A rise and fall from 0 to 1 and back while t runs from a to b.
export const bump = (t: number, a: number, b: number) => Math.sin(Math.PI * seg(t, a, b)) ** 2

// Damped spring from 0 to 1 with a small overshoot, scaled to land exactly on 1 at p = 1.
const ZETA = 0.72
const OMEGA = 7.5
function rawSpring(p: number) {
  const wd = OMEGA * Math.sqrt(1 - ZETA * ZETA)
  return 1 - Math.exp(-ZETA * OMEGA * p) * (Math.cos(wd * p) + ((ZETA * OMEGA) / wd) * Math.sin(wd * p))
}
const SPRING_END = rawSpring(1)
export const spring = (p: number) => (p >= 1 ? 1 : rawSpring(p) / SPRING_END)

// Seeded random numbers, so particles fall the same way on every render.
export function random(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let x = Math.imul(a ^ (a >>> 15), 1 | a)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

// Rounds for compact attribute strings.
export const f = (n: number) => +n.toFixed(2)
const RAD = Math.PI / 180

// Point at `deg` degrees (0 is right, 90 is down) on a circle around the center.
export function polar(r: number, deg: number, cx = C, cy = C) {
  return [cx + r * Math.cos(deg * RAD), cy + r * Math.sin(deg * RAD)] as const
}

// Clockwise arc from a0 to a1 degrees.
export function arc(r: number, a0: number, a1: number, cx = C, cy = C) {
  const [x0, y0] = polar(r, a0, cx, cy)
  const [x1, y1] = polar(r, a1, cx, cy)
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`
}

// SVG transform: move by (dx, dy), then turn and scale around (cx, cy).
export const svgMove = (dx: number, dy: number, deg: number, s: number, cx = C, cy = C) =>
  `translate(${f(dx + cx)} ${f(dy + cy)}) rotate(${f(deg)}) scale(${f(s)}) translate(${f(-cx)} ${f(-cy)})`

// The same for an HTML layer of `size` units whose transform origin is set in CSS.
export const cssMove = (dx: number, dy: number, deg: number, s: number, size = SIZE) =>
  `translate(${f((dx / size) * 100)}%, ${f((dy / size) * 100)}%) rotate(${f(deg)}deg) scale(${+s.toFixed(4)})`
