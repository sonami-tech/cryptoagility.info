import { SAFE } from './shared'

// Pill that tells the viewer the funds stay protected through every swap.
export function FundsSafe({ y }: { y: number }) {
  const left = 118
  return (
    <g>
      <rect x={left} y={y - 17} width={164} height={34} rx={17} fill="#022c22" fillOpacity={0.8} stroke={SAFE} strokeOpacity={0.45} />
      <path
        d={`M${left + 24} ${y - 9} l8 3 v5 c0 4.6 -3.4 7.6 -8 9.4 c-4.6 -1.8 -8 -4.8 -8 -9.4 v-5 z`}
        fill={SAFE}
        fillOpacity={0.2}
        stroke={SAFE}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d={`M${left + 20.6} ${y + 0.4} l2.4 2.4 l4.6 -5`}
        fill="none"
        stroke={SAFE}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={left + 98} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} letterSpacing={1.8} fill="#6ee7b7">
        FUNDS SAFE
      </text>
    </g>
  )
}
