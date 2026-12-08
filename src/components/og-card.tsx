import { G_BODY, G_CELL } from "./brand";

/** The social preview card, drawn with next/og (inline styles only). */
export function OgCard({ overline, title }: { overline: string; title: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#13294B",
        padding: 72,
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width={100} height={100} viewBox="224 224 576 576">
          <path d={G_BODY} fill="#FFFFFF" />
          <path d={G_CELL} fill="#F4C76A" />
        </svg>
        <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: 2 }}>GRID</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 28, color: "#F4C76A", fontWeight: 700, letterSpacing: 3 }}>
          {overline.toUpperCase()}
        </div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, marginTop: 16, maxWidth: 980 }}>
          {title}
        </div>
      </div>
    </div>
  );
}
