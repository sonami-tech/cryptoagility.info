import { useEffect, useRef, type RefObject } from 'react'
import { type MapMarker } from '../data/ratingsChart'
import { advanceMotion, createMotion } from '../data/ratingsMotion'

export function useRatingsMotion(plot: RefObject<HTMLDivElement | null>, markers: MapMarker[], zoom: number | undefined, held: string | undefined) {
  const heldName = useRef(held)
  const motion = useRef<{ markers: MapMarker[]; bodies: ReturnType<typeof createMotion>; time: number }>(null)
  useEffect(() => { heldName.current = held }, [held])

  useEffect(() => {
    const root = plot.current
    if (!root) return
    if (motion.current?.markers !== markers) motion.current = { markers, bodies: createMotion(markers), time: 0 }
    const state = motion.current
    const byName = new Map(state.bodies.map((body) => [body.anchor.chain.name, body]))
    const art = [...root.querySelectorAll<SVGElement>('[data-moving-logo]')].map((node) => ({
      node, body: byName.get(node.dataset.movingLogo!)!,
    }))
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-moving-button]')].map((node) => ({
      node, body: byName.get(node.dataset.movingButton!)!,
    }))
    const leaders = [...root.querySelectorAll<SVGLineElement>('[data-moving-leader]')].map((node) => ({
      node, body: byName.get(node.dataset.movingLeader!)!,
    }))
    function paint() {
      for (const { node, body } of art) node.setAttribute('transform', `translate(${body.x} ${body.y})`)
      for (const { node, body } of leaders) {
        node.x2.baseVal.value = body.x
        node.y2.baseVal.value = body.y
      }
      for (const { node, body } of buttons) {
        const diameter = body.anchor.radius * 2
        const x = (body.x - body.anchor.x) / diameter * 100 - 50
        const y = (body.y - body.anchor.y) / diameter * 100 - 50
        node.style.transform = `translate(${x}%, ${y}%)`
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let previous: number | undefined
    function tick(now: number) {
      const dt = previous === undefined ? 0 : Math.min((now - previous) / 1000, 1 / 30)
      previous = now
      state.time += dt
      advanceMotion(state.bodies, dt, state.time, heldName.current)
      paint()
      frame = requestAnimationFrame(tick)
    }
    function update() {
      if (visible && !reducedMotion.matches) {
        if (!frame) frame = requestAnimationFrame(tick)
      } else {
        cancelAnimationFrame(frame)
        frame = 0
        previous = undefined
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    observer.observe(root)
    reducedMotion.addEventListener('change', update)
    paint()
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', update)
      cancelAnimationFrame(frame)
    }
    // Zoom swaps the SVG and button nodes. Rebind them to the existing bodies.
  }, [markers, plot, zoom])
}
