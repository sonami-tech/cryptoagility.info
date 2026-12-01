import type { RingsConfig } from './Rings'

// "Molt". A bright core inside one thin ring. A new ring grows from the core;
// the old ring cracks into three arcs that drift away and fade; the new ring
// springs to full size and its edge lights up.
export const MOLT: RingsConfig = {
  loop: 7,
  count: 1,
  r0: 106,
  step: 0,
  lines: [
    { dr: 0, w: 1.3, o: 0.62 },
    { dr: -5.5, w: 0.6, o: 0.22 },
    { dr: 5.5, w: 0.6, o: 0.12 },
  ],
  glow: [
    { dr: 0, w: 8, o: 0.05 },
    { dr: 0, w: 3.5, o: 0.08 },
  ],
  fade: 1,
  // Two laps per loop, so the light meets itself at the seam.
  turn: 720,
  phase: 0,
  tail: 120,
  head: 1,
  light: [1, 1],
  bloom: 1,
  cracks: [-62, 58, 178],
  tint: 22,
  drift: 38,
  dust: 6,
  glints: 7,
  times: { born: 1.4, rest: 6.2, dim: 2.3, crack: 2.75, shed: 3.25, gone: 5.6, lit: [4.4, 5.6], ignite: [4.0, 5.6] },
  ignite: 0.6,
  warp: 2.2,
  flash: 46,
  appear: 0.15,
  still: 3.9,
}

// "Halo". Identical thin rings, evenly spaced like growth rings, each with a
// slow light along its edge. The outermost ring cracks and sheds; every ring
// springs out one step, and a new ring is born at the core.
export const HALO: RingsConfig = {
  loop: 7,
  count: 5,
  r0: 27,
  step: 25,
  lines: [{ dr: 0, w: 1.1, o: 1 }],
  glow: [{ dr: 0, w: 4, o: 0.1 }],
  fade: 0.42,
  // Ring k+1 at the start must match ring k at the end: turn = 360 + phase.
  turn: 412,
  phase: 52,
  tail: 150,
  head: 0,
  light: [0.95, 0.5],
  bloom: 0.7,
  cracks: [-58, 34, 128, 214],
  tint: 18,
  drift: 26,
  dust: 4,
  glints: 5,
  times: { born: 1.2, rest: 5.2, dim: 0, crack: 0.7, shed: 1.45, gone: 5.4, lit: [1.6, 3.4], ignite: [2.4, 4.2] },
  ignite: 0.5,
  warp: 1.4,
  flash: 40,
  appear: 1,
  still: 2.6,
}

// "Halo Lite". The Halo story with three identical rings, spaced wider.
export const HALO_LITE: RingsConfig = {
  ...HALO,
  count: 3,
  r0: 44,
  step: 40,
  fade: 0.55,
  turn: 480,
  phase: 120,
  tail: 140,
  head: 0.7,
  light: [1, 0.65],
  bloom: 0.85,
  cracks: [-62, 58, 178],
  tint: 20,
  drift: 32,
  dust: 5,
  glints: 6,
}
