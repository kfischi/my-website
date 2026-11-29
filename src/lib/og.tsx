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
  const glyphs = `${eyebrow}${title}${subtitle ?? ""}${footer ?? ""}Multi Studio ·/0123456789`;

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
          backgroundColor: "#07070F",
          backgroundImage:
            "radial-gradient(760px 460px at 16% -12%, rgba(124,92,255,0.32), rgba(124,92,255,0.05) 46%, rgba(7,7,15,0) 70%), radial-gradient(640px 420px at 92% 8%, rgba(56,232,216,0.2), rgba(56,232,216,0.03) 48%, rgba(7,7,15,0) 72%)",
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
                backgroundImage: "linear-gradient(135deg, #A594FF, #38E8D8)",
                color: "#07070F",
                fontSize: 42,
                fontWeight: 800,
              }}
            >
              M
            </div>
            <div style={{ display: "flex", fontSize: 32, fontWeight: 600, letterSpacing: -0.5 }}>
              Multi Studio
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#A594FF",
              border: "1px solid rgba(124,92,255,0.4)",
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
            <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, backgroundColor: "#7C5CFF" }} />
            <div style={{ display: "flex", fontSize: 24, color: "#949EB2" }}>
              Digital presence that works for you
            </div>
          </div>
          {footer ? (
            <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#38E8D8" }}>
              {footer}
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
