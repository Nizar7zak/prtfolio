// City lights below the timeline. Seeded coordinates stay fixed between renders.
const blocks = Array.from({ length: 47 }, (_, n) => {
  const height = 9 + Math.round(6 + Math.sin(n * 5) * 6) + ((n * 13) % 14);
  const x = n * 11;
  return (
    <g key={n} transform={"translate(" + x + " " + (53 - height) + ")"}>
      <rect
        width={12}
        height={height}
        fill={n % 3 === 1 ? "var(--ink)" : "#19202d"}
      />
      {n % 4 === 2 && <path d="M3 0v-3h3v3M5 -3v-6h1v6" fill="var(--ink)" />}
      {n % 7 === 1 && <path d="M1 0v-5h6v5" fill="var(--ink)" />}
      {Array.from(
        { length: 9 },
        (_, j) =>
          (j * 3 + n * 7) % 5 < 2 &&
          (j / 3) * 4 < height - 3 && (
            <rect
              key={j}
              x={2 + 3 * (j % 3)}
              y={2 + Math.floor(j / 3) * 4}
              width="1.5"
              height="2"
              opacity={0.28 + ((j + n) % 4) * 0.14}
              fill={n % 3 === 2 ? "var(--accent)" : "#e6eeff"}
            />
          ),
      )}
    </g>
  );
});
export default function Skyline({ role }: { role: number }) {
  return (
    <svg
      viewBox="0 0 512 60"
      preserveAspectRatio="none"
      className="skyline"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <g
        style={{ transform: "translateX(" + (66 + role * 122) + "px)" }}
        className="sun"
      >
        <circle r="15" cy="29" fill="color-mix(in srgb, var(--accent) 72%, white)" />
      </g>
      {blocks}
      <path fill="#080b11" d="M0 44h512v1H0zm0 4h512v12H0z" />
      <g className="tram">
        <path d="M0 47v-6h2v-1h78v1h2v6z" fill="#252f40" />
        <path d="M0 46h82v1H0" fill="var(--accent)" />
        {Array.from({ length: 20 }, (_, n) => (
          <rect
            key={n}
            width="3"
            height="2"
            fill="#dbe7ff"
            x={n * 4 + 2}
            y="42"
          />
        ))}
        <rect x="81" y="45" width="2" height="1" fill="#f6faff" />
      </g>
    </svg>
  );
}
