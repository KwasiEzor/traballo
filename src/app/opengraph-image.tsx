import { ImageResponse } from "next/og";

export const alt = "Traballo : le business pack des artisans";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const WOOD = "#1C0F08";
const ORANGE = "#FF6B1A";

async function loadFont(weight: 500 | 700): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(
      `https://cdn.jsdelivr.net/fontsource/fonts/barlow-condensed@latest/latin-${weight}-normal.ttf`
    );
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [medium, bold] = await Promise.all([loadFont(500), loadFont(700)]);
  const fonts = [
    medium && { name: "Barlow Condensed", data: medium, weight: 500 as const },
    bold && { name: "Barlow Condensed", data: bold, weight: 700 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 500 | 700 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: WOOD,
          color: "#FFF0DC",
          fontFamily: "Barlow Condensed, sans-serif",
          padding: 72,
          position: "relative",
        }}
      >
        {/* top: mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: ORANGE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 100 100" fill={WOOD}>
              <path d="M 8,8 L 92,8 L 92,42 L 73,42 L 73,30 L 61,30 L 61,60 L 39,72 L 39,30 L 27,30 L 27,42 L 8,42 Z" />
              <path d="M 61,71 L 39,83 L 39,92 L 61,92 Z" />
            </svg>
          </div>
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: 0 }}>
            Traballo
          </span>
        </div>

        {/* middle: headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span
            style={{
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: 0,
              maxWidth: 900,
            }}
          >
            Vous faites le chantier. On fait le reste.
          </span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#E3C5A6",
              maxWidth: 820,
            }}
          >
            Votre site, vos factures, vos rendez-vous et vos clients dans une seule
            application.
          </span>
        </div>

        {/* bottom: chips */}
        <div style={{ display: "flex", gap: 14 }}>
          {["France", "Belgique", "Luxembourg", "0 à 49 €/mois"].map((c) => (
            <span
              key={c}
              style={{
                fontSize: 26,
                fontWeight: 500,
                padding: "10px 20px",
                borderRadius: 999,
                background: "#FFB43A",
                color: "#23140B",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
