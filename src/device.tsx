// A procedural terrain mesh: every line projects the same height field.
export function Terrain() {
  const project = (x: number, y: number) => {
    const h =
      58 * Math.exp(-((x - 0.68) ** 2 / 0.085 + (y - 0.59) ** 2 / 0.16)) +
      42 * Math.exp(-((x - 0.2) ** 2 / 0.06 + (y - 0.76) ** 2 / 0.09)) +
      7 * Math.sin(8 * x + 6 * y);
    return [
      (x - 0.5) * 240 + (y - 0.5) * 130 + 92,
      90 + (y - 0.5) * 115 - (x - 0.5) * 33 - h,
    ]
      .map((n) => n.toFixed(1))
      .join(",");
  };
  return (
    <svg className="terrain" viewBox="0 0 185 140" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <g key={i}>
          {[false, true].map((v) => (
            <polyline
              key={String(v)}
              points={Array.from({ length: 60 }, (_, j) =>
                v ? project(i / 41, j / 59) : project(j / 59, i / 41),
              ).join(" ")}
              fill="none"
              stroke={v ? "#2d9e63" : "#7df5ae"}
              strokeWidth={v ? 0.45 : 0.8}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
export function Droid() {
  return (
    <svg viewBox="0 0 70 44" aria-hidden="true">
      <g fill="currentColor">
        <path d="M3 40a32 32 0 0 1 64 0Z" />
        <path
          d="m16 5 8 12m30-12-8 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g fill="#12241c">
        <circle cx="21" cy="28" r="2.4" />
        <circle cx="49" cy="28" r="2.4" />
      </g>
    </svg>
  );
}
