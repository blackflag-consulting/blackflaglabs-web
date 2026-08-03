/**
 * Abstract isometric illustration of three stacked infrastructure planes, drawn
 * so the planes meet exactly at their centre vertices. Purely decorative: the
 * hero copy carries all the meaning, so this is hidden from assistive tech.
 */

const HALF_WIDTH = 140
const HALF_HEIGHT = 74
const CENTER_X = 260
const LAYERS = [120, 270, 420]

/** Diamond outline of a plane centred on `cy`. */
const plane = (cy: number) =>
  [
    `M${CENTER_X} ${cy - HALF_HEIGHT}`,
    `L${CENTER_X + HALF_WIDTH} ${cy}`,
    `L${CENTER_X} ${cy + HALF_HEIGHT}`,
    `L${CENTER_X - HALF_WIDTH} ${cy}`,
    'Z',
  ].join(' ')

/** The two grid lines running across a plane, parallel to its edges. */
const gridLines = (cy: number) => {
  const inset = HALF_WIDTH / 2
  const rise = HALF_HEIGHT / 2
  return [
    `M${CENTER_X - inset} ${cy - rise} L${CENTER_X + inset} ${cy + rise}`,
    `M${CENTER_X - inset} ${cy + rise} L${CENTER_X + inset} ${cy - rise}`,
  ]
}

const nodes = LAYERS.flatMap((cy, layer) => {
  const inset = HALF_WIDTH / 2
  const rise = HALF_HEIGHT / 2
  return [
    { x: CENTER_X - inset, y: cy - rise, key: `${layer}-a` },
    { x: CENTER_X + inset, y: cy + rise, key: `${layer}-b` },
    { x: CENTER_X + inset, y: cy - rise, key: `${layer}-c` },
    { x: CENTER_X - inset, y: cy + rise, key: `${layer}-d` },
  ]
})

/** Vertical struts linking equivalent nodes on neighbouring planes. */
const struts = LAYERS.slice(0, -1).flatMap((cy, index) => {
  const next = LAYERS[index + 1]
  const rise = HALF_HEIGHT / 2
  const inset = HALF_WIDTH / 2
  return [
    { x: CENTER_X - inset, y1: cy + rise, y2: next - rise },
    { x: CENTER_X + inset, y1: cy + rise, y2: next - rise },
  ]
})

export function HeroGraphic() {
  return (
    <svg
      viewBox="0 0 520 540"
      role="presentation"
      aria-hidden="true"
      className="h-auto w-full"
    >
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#334155" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#334155" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="hero-plane" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#334155" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0.03" />
        </linearGradient>

        <linearGradient id="hero-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="270" r="250" fill="url(#hero-glow)" />

      {/* Outer struts joining the left and right vertices of every plane. */}
      <g stroke="#c2c7d0" strokeWidth="1" strokeDasharray="4 6">
        <line
          x1={CENTER_X - HALF_WIDTH}
          y1={LAYERS[0]}
          x2={CENTER_X - HALF_WIDTH}
          y2={LAYERS[LAYERS.length - 1]}
        />
        <line
          x1={CENTER_X + HALF_WIDTH}
          y1={LAYERS[0]}
          x2={CENTER_X + HALF_WIDTH}
          y2={LAYERS[LAYERS.length - 1]}
        />
      </g>

      <g stroke="#334155" strokeOpacity="0.35" strokeWidth="1.5">
        {struts.map((strut) => (
          <line
            key={`${strut.x}-${strut.y1}`}
            x1={strut.x}
            y1={strut.y1}
            x2={strut.x}
            y2={strut.y2}
          />
        ))}
      </g>

      {LAYERS.map((cy) => (
        <g key={cy}>
          <path
            d={plane(cy)}
            fill="url(#hero-plane)"
            stroke="url(#hero-edge)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <g stroke="#334155" strokeOpacity="0.2" strokeWidth="1">
            {gridLines(cy).map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <circle
            cx={CENTER_X}
            cy={cy}
            r="3.5"
            fill="#475569"
            fillOpacity="0.75"
          />
        </g>
      ))}

      <g>
        {nodes.map((node, index) => (
          <circle
            key={node.key}
            cx={node.x}
            cy={node.y}
            r="4.5"
            fill="#ffffff"
            stroke="#334155"
            strokeWidth="1.5"
            className="animate-pulse"
            style={{
              animationDelay: `${index * 180}ms`,
              animationDuration: '4s',
            }}
          />
        ))}
      </g>
    </svg>
  )
}
