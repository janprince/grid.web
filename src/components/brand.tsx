/**
 * The GRID mark, wordmark and navy surface texture, drawn to the same
 * proportions as the apps (`GridGlyph` and `GridTexture` in
 * GRID/lib/core/widgets/system.dart).
 */

type MarkProps = {
  size?: number;
  /** A white G, for navy surfaces. */
  light?: boolean;
  className?: string;
};

/**
 * The GRID mark: a block G whose lower-right corner is a separate lit
 * (amber) square. Same geometry as `GridGlyph` in both apps and the app
 * icons (DOCUMENTATION/app-icons/monogram/GRID.svg).
 */
export function GridMark({ size = 28, light = false, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="224 224 576 576"
      aria-hidden="true"
      className={className}
    >
      <path d={G_BODY} fill={light ? "#FFFFFF" : "#13294B"} />
      <path d={G_CELL} fill="#F4C76A" />
    </svg>
  );
}

/** The G's outline and its lit cell, in the 1024 artboard of the app icon. */
export const G_BODY =
  "M368 224H728C768 224 800 256 800 296V376H376V648H616V800H352C281 800 224 743 224 672V368C224 288 288 224 368 224ZM504 464H800V624H648V584H504Z";
export const G_CELL = "M648 656H800V800H648Z";

/** The mark and "GRID" side by side, with the app's PRO badge for GRID Pro. */
export function Wordmark({
  light = false,
  size = 22,
  pro = false,
}: {
  light?: boolean;
  size?: number;
  pro?: boolean;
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
      {pro && (
        <span
          style={{
            fontSize: size * 0.5,
            lineHeight: 1,
            letterSpacing: "0.08em",
            padding: `${size * 0.15}px ${size * 0.27}px`,
            marginLeft: size * -0.12,
            borderRadius: size * 0.24,
            background: light ? "#F4C76A" : "#13294B",
            color: light ? "#0B1C37" : "#FFFFFF",
          }}
        >
          PRO
        </span>
      )}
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
