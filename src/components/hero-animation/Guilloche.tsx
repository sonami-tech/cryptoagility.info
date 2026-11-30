import { Stage } from './Stage'
import { EMERALD, SIZE, SKY, VIOLET, maskStyle, svgUrl, track, type Tracks } from './shared'

// "Guilloche". Two nested banknote-style rosettes made of fine parallel curves.
// The lines are a mask over a fixed gradient, so the color holds still while
// the rings turn through it. Each ring turns exactly one lobe per loop.

const LOOP = 40
const C = SIZE / 2

type Ring = { lobes: number; curves: number; radius: number; swing: number; spread: number; turn: number; offset: number }

// Outer reaches 119 (238 across), inner reaches 92. Only the lobe tips overlap.
const OUTER: Ring = { lobes: 12, curves: 18, radius: 102, swing: 15.5, spread: 1.5, turn: 30, offset: 0 }
const INNER: Ring = { lobes: 16, curves: 14, radius: 74, swing: 16.5, spread: 1.5, turn: -22.5, offset: 7.5 }

const f = (n: number) => +n.toFixed(2)

// One lobe of every curve in a ring. Each curve is r = R + s (A cos(n t) + c),
// with s spread evenly from -1 to 1, so the curves cross in tight knots like
// an engraved rope. Segments use exact tangents, so 8 per lobe are smooth.
function lobe({ lobes, curves, radius, swing, spread }: Ring) {
  const steps = 8
  const span = (2 * Math.PI) / lobes
  let d = ''
  for (let i = 0; i < curves; i++) {
    const s = (2 * i) / (curves - 1) - 1
    const point = (t: number) => {
      const r = radius + s * (swing * Math.cos(lobes * t) + spread)
      const dr = -s * swing * lobes * Math.sin(lobes * t)
      const [cos, sin] = [Math.cos(t), Math.sin(t)]
      return { x: C + r * cos, y: C + r * sin, dx: dr * cos - r * sin, dy: dr * sin + r * cos }
    }
    const h = span / steps
    let p = point(-span / 2)
    d += `M${f(p.x)} ${f(p.y)}`
    for (let j = 1; j <= steps; j++) {
      const q = point(-span / 2 + j * h)
      d += `C${f(p.x + (p.dx * h) / 3)} ${f(p.y + (p.dy * h) / 3)} ${f(q.x - (q.dx * h) / 3)} ${f(q.y - (q.dy * h) / 3)} ${f(q.x)} ${f(q.y)}`
      p = q
    }
  }
  return d
}

// The full ring as a mask image: one lobe drawn once and repeated by rotation.
function ringImage(ring: Ring) {
  const step = 360 / ring.lobes
  const copies = Array.from(
    { length: ring.lobes },
    (_, i) => `<use href="#l" transform="rotate(${f(ring.offset + i * step)} ${C} ${C})"/>`,
  ).join('')
  return svgUrl(
    `<defs><path id="l" d="${lobe(ring)}" fill="none" stroke="#fff" stroke-opacity="0.62" stroke-width="1.25" stroke-linecap="round"/></defs>${copies}`,
  )
}

const RINGS = [OUTER, INNER].map((ring) => ({ ring, image: ringImage(ring) }))

const TRACKS: Tracks = Object.fromEntries(
  RINGS.flatMap(({ ring }, i) => [
    [`ring${i}`, track(LOOP, [[0, { transform: 'rotate(0deg)' }], [LOOP, { transform: `rotate(${ring.turn}deg)` }]])],
    [`paint${i}`, track(LOOP, [[0, { transform: 'rotate(0deg)' }], [LOOP, { transform: `rotate(${-ring.turn}deg)` }]])],
  ]),
)

// Quiet center, full strength through the rings, soft fade at the rim.
const FADE =
  'radial-gradient(circle closest-side, transparent 30%, rgba(0,0,0,0.55) 40%, #000 52%, #000 60%, rgba(0,0,0,0.45) 68%, transparent 74%)'
const PAINT = `linear-gradient(135deg, ${EMERALD} 22%, ${SKY} 50%, ${VIOLET} 78%)`

export function Guilloche() {
  return (
    <Stage tracks={TRACKS} loop={LOOP}>
      <div className="absolute inset-0" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
        {RINGS.map(({ image }, i) => (
          <div
            key={i}
            data-track={`ring${i}`}
            className="absolute inset-0"
            style={maskStyle(image)}
          >
            {/* Turns back against the ring, so the gradient stays fixed on screen. */}
            <div data-track={`paint${i}`} className="absolute inset-0" style={{ backgroundImage: PAINT }} />
          </div>
        ))}
      </div>
    </Stage>
  )
}
