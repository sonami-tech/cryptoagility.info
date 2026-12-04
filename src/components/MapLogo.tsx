import { chainLogo } from '../data/chainLogos'
import type { MapMarker } from '../data/marketCapChart'

export function MapLogo({ marker, clip, enlarged }: { marker: MapMarker; clip: string; enlarged: boolean }) {
  const { chain, x, y, radius } = marker
  const src = chainLogo(chain)
  return (
    <g data-moving-logo={chain.name} transform={`translate(${x} ${y})`}>
      <g transform={enlarged ? 'scale(2)' : undefined}>
        <circle r={radius} fill="#f1f5f9" />
        <image href={src} x={-radius} y={-radius} width={radius * 2} height={radius * 2}
          preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
        <circle r={radius - 0.4} fill="none" stroke="#bfdbfe" strokeWidth="0.8" />
      </g>
    </g>
  )
}
