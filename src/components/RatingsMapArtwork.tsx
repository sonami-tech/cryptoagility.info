import { useId, type Ref } from 'react'
import { chainLogo } from '../data/chainLogos'
import { MAP_AXES, MAP_WIDTH, chainInitials, type MapMarker, type RatingsMap } from '../data/ratingsChart'

function Marker({ marker, active, ink }: { marker: MapMarker; active: boolean; ink: string }) {
  const { chain, seed, x, y } = marker
  const src = chainLogo(chain)
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`map-drift${active ? ' map-drift-held' : ''}`} style={{ animationDelay: `-${seed % 110 / 10}s`, animationDuration: `${9 + seed % 7}s` }}>
        <circle cx="15" r="14" fill={src ? '#f1f5f9' : '#25354a'} stroke={ink} strokeWidth="1.2" />
        {!src && <text x="15" y="1" textAnchor="middle" dominantBaseline="middle" fontSize="10" fontWeight="700" fill="#f8fafc">{chainInitials(chain.name)}</text>}
        {src && <image href={src} x="3" y="-12" width="24" height="24" />}
        <text className="map-marker-name" x="36" y="1" dominantBaseline="middle" fontSize="14" fontWeight="600" fill="#f8fafc">{chain.name}</text>
      </g>
    </g>
  )
}

export type MapBounds = { x: number; y: number; width: number; height: number }

export function RatingsMapArtwork({ map, markers, active, bounds, svgRef }: {
  map: RatingsMap; markers: MapMarker[]; active?: string; bounds?: MapBounds; svgRef?: Ref<SVGSVGElement>
}) {
  const dots = useId()
  const center = MAP_WIDTH / 2
  return (
    <svg xmlns="http://www.w3.org/2000/svg" ref={svgRef} aria-hidden="true" viewBox={bounds ? `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}` : `0 0 ${MAP_WIDTH} ${map.height}`} className="block w-full" fontFamily="system-ui, sans-serif">
      <defs>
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
      <g className="map-endpoints" fill="#f8fafc" fontSize="19" fontWeight="750">
        <text x={center - 19} y="23" textAnchor="end">{MAP_AXES.top}</text>
        <text x={center + 19} y={map.height - 8}>{MAP_AXES.bottom}</text>
        <text x="23" y={map.split - 12}>{MAP_AXES.left}</text>
        <text x={MAP_WIDTH - 23} y={map.split - 12} textAnchor="end">{MAP_AXES.right}</text>
      </g>
      <g className="map-axis-names" fill="#bccade" fontSize="14" fontWeight="600">
        <text x={center + 19} y="23">Progress</text>
        <text x={center - 19} y={map.split - 12} textAnchor="end">Crypto Agility</text>
      </g>
      {map.quadrants.map((q) => (
        <text className="map-quadrant-name" key={q.name} x={q.x + 23} y={q.y + 38} fill={q.ink} fontSize="16" fontWeight="700">{q.name}</text>
      ))}
      {markers.map((marker) => <Marker key={marker.chain.name} marker={marker} active={active === marker.chain.name} ink={map.quadrants[marker.quadrant].ink} />)}
    </svg>
  )
}
