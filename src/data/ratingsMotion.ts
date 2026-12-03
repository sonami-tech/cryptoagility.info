import { LOGO_RADIUS, LOGO_SIZE, type MapMarker } from './ratingsChart'

export function createMotion(markers: MapMarker[]) {
  return markers.map((anchor) => {
    const phase = (anchor.seed % 6283) / 1000
    return { anchor, phase, x: anchor.x, y: anchor.y, vx: Math.cos(phase) * 12, vy: Math.sin(phase) * 12 }
  })
}

type Body = ReturnType<typeof createMotion>[number]

function confine(body: Body) {
  const { left, right, top, bottom } = body.anchor.limits
  const x = Math.max(left + LOGO_RADIUS, Math.min(right - LOGO_RADIUS, body.x))
  const y = Math.max(top + LOGO_RADIUS, Math.min(bottom - LOGO_RADIUS, body.y))
  if (x !== body.x) body.vx *= -0.7
  if (y !== body.y) body.vy *= -0.7
  body.x = x
  body.y = y
}

export function advanceMotion(bodies: Body[], dt: number, time: number, held?: string) {
  const pinned = bodies.find((body) => body.anchor.chain.name === held)
  for (const body of bodies) {
    if (body === pinned) continue
    const { x, y, phase, anchor } = body
    // A slow current and a light pull toward the starting point keep the clusters together.
    body.vx += (Math.cos(time * 0.9 + phase) * 19 + (anchor.x - x) * 0.65 - body.vx * 0.85) * dt
    body.vy += (Math.sin(time * 1.1 + phase) * 19 + (anchor.y - y) * 0.65 - body.vy * 0.85) * dt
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
        if (squared >= LOGO_SIZE * LOGO_SIZE) continue
        const distance = Math.sqrt(squared)
        const nx = distance ? dx / distance : 1
        const ny = distance ? dy / distance : 0
        const massA = a === pinned ? 0 : 1
        const massB = b === pinned ? 0 : 1
        const mass = massA + massB
        const correction = (LOGO_SIZE - distance) / mass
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
