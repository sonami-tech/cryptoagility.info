import { chainLogo } from '../data/chainLogos'
import type { MapMarker } from '../data/marketCapChart'

export function MapLogo({ marker, clip }: { marker: MapMarker; clip: string }) {
  const { chain, x, y, radius } = marker
  const src = chainLogo(chain)
  return (
    <g data-moving-logo={chain.name} transform={`translate(${x} ${y})`}>
      <circle r={radius} fill={src ? '#f1f5f9' : '#25354a'} />
      {src ? (
        <image href={src} x={-radius} y={-radius} width={radius * 2} height={radius * 2}
          preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
      ) : (
        <circle r="4" fill="#bfdbfe" />
      )}
      <circle r={radius - 0.5} fill="none" stroke="#bfdbfe" />
    </g>
  )
}
