/**
 * The GRID mark, wordmark and navy surface texture, drawn to the same
 * proportions as the apps (`GridGlyph` and `GridTexture` in
 * GRID/lib/core/widgets/system.dart).
 */

type MarkProps = {
  size?: number;
  /** White cells, for navy surfaces. */
  light?: boolean;
  className?: string;
};

/**
 * A 2×2 grid of rounded cells — a home's rooms — with one light on: the
 * bottom-right cell is always amber.
 */
export function GridMark({ size = 28, light = false, className }: MarkProps) {
  // Proportions from GridGlyph: gap 0.12, cell (1 - gap) / 2, radius 0.3 × cell.
  const gap = 12;
  const cell = 44;
  const r = 13.2;
  const fill = light ? "#FFFFFF" : "#13294B";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width={cell} height={cell} rx={r} fill={fill} />
      <rect x={cell + gap} y="0" width={cell} height={cell} rx={r} fill={fill} />
      <rect x="0" y={cell + gap} width={cell} height={cell} rx={r} fill={fill} />
      <rect
        x={cell + gap}
        y={cell + gap}
        width={cell}
        height={cell}
        rx={r}
        fill="#F4C76A"
      />
    </svg>
  );
}

/** The mark and "GRID" side by side. */
export function Wordmark({
  light = false,
  size = 22,
}: {
  light?: boolean;
  size?: number;
}) {
  return (
    <span
      className="inline-flex items-center font-extrabold"
      style={{
        fontSize: size,
        gap: size * 0.4,
        letterSpacing: "0.03em",
        color: light ? "#FFFFFF" : "#13294B",
      }}
    >
      <GridMark size={size * 1.05} light={light} />
      GRID
    </span>
  );
}

/**
 * The faint grid that fades out from the top-right corner of every navy
 * surface, with a few lit cells. Purely decorative.
 */
export function GridTexture({ id = "grid" }: { id?: string }) {
  const cell = 26;
  // Lit cells counted from the right edge: (column, row).
  const lit: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 0],
    [3, 3],
  ];
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern
          id={`${id}-p`}
          width={cell}
          height={cell}
          patternUnits="userSpaceOnUse"
          x="100%"
        >
          <path
            d={`M ${cell} 0 L 0 0 0 ${cell}`}
            fill="none"
            stroke="white"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id={`${id}-g`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="1" />
          <stop offset="0.8" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-m`}>
          <rect width="100%" height="100%" fill={`url(#${id}-g)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <rect width="100%" height="100%" fill={`url(#${id}-p)`} />
        <svg x="100%" overflow="visible">
          {lit.map(([c, r]) => (
            <rect
              key={`${c}-${r}`}
              x={-(c + 1) * cell + 3}
              y={r * cell + 3}
              width={cell - 6}
              height={cell - 6}
              rx="4"
              fill="white"
              fillOpacity="0.07"
            />
          ))}
        </svg>
      </g>
    </svg>
  );
}
