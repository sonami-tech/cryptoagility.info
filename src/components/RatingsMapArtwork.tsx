import { useId, type Ref } from 'react'
import { chainLogo } from '../data/chainLogos'
import { LOGO_RADIUS, LOGO_SIZE, MAP_AXES, MAP_WIDTH, type MapMarker, type RatingsMap } from '../data/ratingsChart'

function Logo({ marker, clip, ink }: { marker: MapMarker; clip: string; ink: string }) {
  const { chain, x, y } = marker
  const src = chainLogo(chain)
  return (
    <g data-moving-logo={chain.name} transform={`translate(${x} ${y})`}>
      <circle r={LOGO_RADIUS} fill={src ? '#f1f5f9' : '#25354a'} />
      {src ? (
        <image href={src} x={-LOGO_RADIUS} y={-LOGO_RADIUS} width={LOGO_SIZE} height={LOGO_SIZE}
          preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
      ) : (
        <circle r="4" fill={ink} />
      )}
      <circle r={LOGO_RADIUS - 0.5} fill="none" stroke={ink} />
    </g>
  )
}

export type MapBounds = { x: number; y: number; width: number; height: number }

export function RatingsMapArtwork({ map, markers, bounds, svgRef }: {
  map: RatingsMap; markers: MapMarker[]; bounds?: MapBounds; svgRef?: Ref<SVGSVGElement>
}) {
  const dots = useId()
  const clip = useId()
  const center = MAP_WIDTH / 2
  return (
    <svg xmlns="http://www.w3.org/2000/svg" ref={svgRef} aria-hidden="true" viewBox={bounds ? `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}` : `0 0 ${MAP_WIDTH} ${map.height}`} className="block w-full" fontFamily="system-ui, sans-serif">
      <defs>
        <clipPath id={clip}><circle r={LOGO_RADIUS} /></clipPath>
        <pattern id={dots} width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#b5c2d3" opacity=".17" /></pattern>
      </defs>
      <rect width={MAP_WIDTH} height={map.height} fill="#0c1423" />
      {map.quadrants.map((q) => <rect key={q.name} x={q.x} y={q.y} width={q.width} height={q.height} fill={q.fill} />)}
      <rect y={map.quadrants[0].y} width={MAP_WIDTH} height={map.bottom - map.quadrants[0].y} fill={`url(#${dots})`} />
      <g stroke="#8190a4" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M 10 ${map.split} H ${MAP_WIDTH - 10} M ${center} 9 V ${map.height - 9}`} />
        <path d={`M 17 ${map.split - 6} L 10 ${map.split} L 17 ${map.split + 6} M ${MAP_WIDTH - 17} ${map.split - 6} L ${MAP_WIDTH - 10} ${map.split} L ${MAP_WIDTH - 17} ${map.split + 6} M ${center - 6} 16 L ${center} 9 L ${center + 6} 16 M ${center - 6} ${map.height - 16} L ${center} ${map.height - 9} L ${center + 6} ${map.height - 16}`} />
      </g>
      <circle cx={center} cy={map.split} r="4" fill="#c4d0df" />
      {!bounds && <>
        <g fill="#f8fafc" fontSize="19" fontWeight="750">
          <text x={center - 19} y="23" textAnchor="end">{MAP_AXES.top}</text>
          <text x={center + 19} y={map.height - 8}>{MAP_AXES.bottom}</text>
          <text x="23" y={map.split - 12}>{MAP_AXES.left}</text>
          <text x={MAP_WIDTH - 23} y={map.split - 12} textAnchor="end">{MAP_AXES.right}</text>
        </g>
        {map.quadrants.map((q) => (
          <text key={q.name} x={q.x > 0 ? q.x + q.width - 23 : q.x + 23}
            y={q.y === map.split ? q.y + q.height - 18 : q.y + 30}
            textAnchor={q.x > 0 ? 'end' : 'start'} fill={q.ink} fontSize="16" fontWeight="700">{q.name}</text>
        ))}
      </>}
      {markers.map((marker) => <Logo key={marker.chain.name} marker={marker} clip={clip} ink={map.quadrants[marker.quadrant].ink} />)}
    </svg>
  )
}
