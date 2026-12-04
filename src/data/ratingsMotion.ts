import type { MapMarker } from './marketCapChart'

function direction(seed: number, step: number) {
  let hash = seed ^ Math.imul(step, 0x9e3779b9)
  hash = Math.imul(hash ^ (hash >>> 16), 0x7feb352d)
  hash = Math.imul(hash ^ (hash >>> 15), 0x846ca68b)
  return ((hash ^ (hash >>> 16)) >>> 0) / 2 ** 32 * 2 * Math.PI
}

export function createMotion(markers: MapMarker[]) {
  return markers.map((anchor) => {
    const heading = direction(anchor.seed, 0)
    return { anchor, x: anchor.x, y: anchor.y, vx: Math.cos(heading) * 4, vy: Math.sin(heading) * 4 }
  })
}

type Body = ReturnType<typeof createMotion>[number]

function confine(body: Body) {
  const { limits: { left, right, top, bottom }, radius } = body.anchor
  const x = Math.max(left + radius, Math.min(right - radius, body.x))
  const y = Math.max(top + radius, Math.min(bottom - radius, body.y))
  if (x !== body.x) body.vx *= -0.7
  if (y !== body.y) body.vy *= -0.7
  body.x = x
  body.y = y
}

export function advanceMotion(bodies: Body[], dt: number, time: number, held?: string) {
  const pinned = bodies.find((body) => body.anchor.chain.name === held)
  for (const body of bodies) {
    if (body === pinned) continue
    const { x, y, anchor } = body
    const course = time / (2.5 + (anchor.seed % 27) / 10) + (anchor.seed % 101) / 101
    const step = Math.floor(course)
    const fraction = course - step
    const blend = fraction * fraction * (3 - 2 * fraction)
    // Blend independently seeded headings so the drift changes course without a sudden jerk.
    const previous = direction(anchor.seed, step)
    const next = direction(anchor.seed, step + 1)
    const driftX = Math.cos(previous) * (1 - blend) + Math.cos(next) * blend
    const driftY = Math.sin(previous) * (1 - blend) + Math.sin(next) * blend
    body.vx += (driftX * 10 + (anchor.x - x) * 0.85 - body.vx * 1.65) * dt
    body.vy += (driftY * 10 + (anchor.y - y) * 0.85 - body.vy * 1.65) * dt
    body.x += body.vx * dt
    body.y += body.vy * dt
    confine(body)
  }

  // Repeat contacts because moving one circle can put it in contact with another.
  for (let pass = 0; pass < 5; pass++) {
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i]
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const squared = dx * dx + dy * dy
        const spacing = a.anchor.radius + b.anchor.radius
        if (squared >= spacing * spacing) continue
        const distance = Math.sqrt(squared)
        const nx = distance ? dx / distance : 1
        const ny = distance ? dy / distance : 0
        const massA = a === pinned ? 0 : 1
        const massB = b === pinned ? 0 : 1
        const mass = massA + massB
        const correction = (spacing - distance) / mass
        a.x -= nx * correction * massA
        a.y -= ny * correction * massA
        b.x += nx * correction * massB
        b.y += ny * correction * massB
        const speed = ((massB ? b.vx : 0) - (massA ? a.vx : 0)) * nx + ((massB ? b.vy : 0) - (massA ? a.vy : 0)) * ny
        if (speed < 0) {
          const impulse = -1.65 * speed / mass
          a.vx -= nx * impulse * massA
          a.vy -= ny * impulse * massA
          b.vx += nx * impulse * massB
          b.vy += ny * impulse * massB
        }
        if (massA) confine(a)
        if (massB) confine(b)
      }
    }
  }
}
