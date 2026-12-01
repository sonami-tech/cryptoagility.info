import { C, EMERALD, SKY, VIOLET } from './shared'

// A light that runs clockwise along a circle: a tapered tail from emerald
// through sky to a violet head with a small white spark.

// `scale` sets the head size; 0 leaves the head out.
export function Comet({ k, id, scale = 1 }: { k: string; id: string; scale?: number }) {
  return (
    <g data-k={k} opacity={0}>
      <defs>
        <linearGradient data-k={`${k}-grad`} id={`${id}-${k}`} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={EMERALD} stopOpacity="0" />
          <stop offset="0.45" stopColor={EMERALD} stopOpacity="0.55" />
          <stop offset="0.8" stopColor={SKY} stopOpacity="0.9" />
          <stop offset="1" stopColor={VIOLET} />
        </linearGradient>
        <radialGradient id={`${id}-${k}-spot`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.3" stopColor={VIOLET} stopOpacity="0.45" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke={`url(#${id}-${k})`} strokeLinecap="round">
        <path data-k={`${k}-path`} strokeWidth="7" strokeOpacity="0.1" />
        <path data-k={`${k}-path`} strokeWidth="3" strokeOpacity="0.28" />
        <path data-k={`${k}-path`} strokeWidth="1.4" />
      </g>
      {scale > 0 && (
        <g data-k={`${k}-head`}>
          <circle cx={C} cy={C} r={9 * scale} fill={`url(#${id}-${k}-spot)`} />
          <circle cx={C} cy={C} r={1.5 * scale} fill="#fff" />
        </g>
      )}
    </g>
  )
}
