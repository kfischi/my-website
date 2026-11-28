import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

type FontWeight = 400 | 600 | 800;

interface OgFont {
  name: string;
  data: ArrayBuffer;
  weight: FontWeight;
  style: "normal";
}

/**
 * Loads a Google Font as a TTF subset (restricted to the glyphs used) so Satori
 * renders the wordmark crisply. Returns null on failure → system fallback.
 */
async function loadGoogleFont(
  family: string,
  weight: FontWeight,
  text: string,
): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family.replace(
      / /g,
      "+",
    )}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (
      await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible)" } })
    ).text();
    const match = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
    if (!match || !match[1]) {
      return null;
    }
    const res = await fetch(match[1]);
    if (!res.ok) {
      return null;
    }
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

interface OgOptions {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly footer?: string;
}

/**
 * Builds a Latin-forward social card (Linear/Vercel style). Latin content keeps
 * Satori's text shaping clean and the card internationally legible.
 */
export async function buildOgImage({
  eyebrow,
  title,
  subtitle,
  footer,
}: OgOptions): Promise<ImageResponse> {
  const glyphs = `${eyebrow}${title}${subtitle ?? ""}${footer ?? ""}Multibrawn ·/0123456789`;

  const [bold, semi, regular] = await Promise.all([
    loadGoogleFont("Space Grotesk", 800, glyphs),
    loadGoogleFont("Space Grotesk", 600, glyphs),
    loadGoogleFont("Space Grotesk", 400, glyphs),
  ]);

  const fonts: OgFont[] = [];
  if (bold) fonts.push({ name: "Grotesk", data: bold, weight: 800, style: "normal" });
  if (semi) fonts.push({ name: "Grotesk", data: semi, weight: 600, style: "normal" });
  if (regular) fonts.push({ name: "Grotesk", data: regular, weight: 400, style: "normal" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#07090E",
          backgroundImage:
            "radial-gradient(900px 520px at 20% -10%, rgba(216,172,86,0.22), rgba(216,172,86,0.04) 45%, rgba(7,9,14,0) 72%)",
          fontFamily: "Grotesk, sans-serif",
          color: "#F5F7FB",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 68,
                height: 68,
                borderRadius: 18,
                backgroundImage: "linear-gradient(135deg, #E6C684, #B98F3C)",
                color: "#07090E",
                fontSize: 42,
                fontWeight: 800,
              }}
            >
              M
            </div>
            <div style={{ display: "flex", fontSize: 32, fontWeight: 600, letterSpacing: -0.5 }}>
              Multibrawn
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#D8AC56",
              border: "1px solid rgba(216,172,86,0.35)",
              borderRadius: 999,
              padding: "12px 24px",
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 26 ? 66 : 82,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontWeight: 400,
                color: "#949EB2",
                maxWidth: 960,
                lineHeight: 1.4,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, backgroundColor: "#D8AC56" }} />
            <div style={{ display: "flex", fontSize: 24, color: "#949EB2" }}>
              Engineering-first digital studio
            </div>
          </div>
          {footer ? (
            <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#D8AC56" }}>
              {footer}
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
