const CENTRE = { x: 250, y: 190 };

// About fifteen companies, unnamed, each tied to the same point.
const COMPANIES = Array.from({ length: 15 }, (_, index) => {
  const angle = (index / 15) * Math.PI * 2 - Math.PI / 2;
  const reach = [1, 0.74, 0.9][index % 3]!;
  return {
    x: Math.round(CENTRE.x + Math.cos(angle) * 225 * reach),
    y: Math.round(CENTRE.y + Math.sin(angle) * 165 * reach),
    r: [9, 6, 7.5][index % 3]!,
  };
});

export function GroupMap() {
  return (
    <svg
      viewBox="0 0 500 380"
      role="img"
      aria-label="Diagram: approximately 15 companies, each connected to one point of coordination"
      className="w-full"
    >
      {COMPANIES.map((company, index) => {
        const next = COMPANIES[(index + 1) % COMPANIES.length]!;
        return (
          <g key={index}>
            <line x1={company.x} y1={company.y} x2={next.x} y2={next.y} className="stroke-band-rule" />
            <line
              x1={CENTRE.x}
              y1={CENTRE.y}
              x2={company.x}
              y2={company.y}
              pathLength={1}
              strokeWidth={1.5}
              className="map-line stroke-brass"
              style={{ transitionDelay: `${200 + index * 45}ms` }}
            />
          </g>
        );
      })}
      {COMPANIES.map((company, index) => (
        <circle key={index} cx={company.x} cy={company.y} r={company.r} className="fill-band-ink" />
      ))}
      <circle cx={CENTRE.x} cy={CENTRE.y} r={62} className="fill-band stroke-brass" strokeWidth={2} />
      <text
        x={CENTRE.x}
        y={CENTRE.y + 6}
        textAnchor="middle"
        className="fill-band-ink font-display text-[19px] font-medium"
      >
        Coordination
      </text>
    </svg>
  );
}
