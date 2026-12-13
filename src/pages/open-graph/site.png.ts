import type { APIRoute } from "astro";
import { generateOpenGraphImage } from "astro-og-canvas";
import sharp from "sharp";
import { SITE } from "../../lib/site";

const { width, height, body, cta } = SITE.og;
const INSET = 72;

export const GET: APIRoute = async () => {
  const image = await generateOpenGraphImage({
    title: SITE.title,
    description: body,
    bgGradient: [hexToRgb(SITE.themeColor), [0, 24, 107]],
    border: { color: [255, 255, 255], width: 5 },
    font: {
      title: {
        color: [255, 255, 255],
        size: 56,
        lineHeight: 1,
        weight: "Bold",
        families: ["Noto Sans"],
      },
      description: {
        color: [220, 225, 235],
        size: 28,
        lineHeight: 1.4,
        weight: "Normal",
        families: ["Noto Sans"],
      },
    },
    fonts: [
      "https://api.fontsource.org/v1/fonts/noto-sans/latin-400-normal.ttf",
      "https://api.fontsource.org/v1/fonts/noto-sans/latin-700-normal.ttf",
    ],
    padding: INSET,
    format: "PNG",
  });

  // Typed as a `BodyInit`; read it back as bytes for sharp.
  const base = new Uint8Array(await new Response(image).arrayBuffer());
  const png = await sharp(base)
    .composite([{ input: Buffer.from(ctaPill(`${cta} →`)), top: 0, left: 0 }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};

/** A call-to-action pill in the bottom-left corner, as a full-size SVG overlay. */
function ctaPill(label: string): string {
  const pillWidth = 452;
  const pillHeight = 56;
  const radius = 14;
  const top = height - INSET - pillHeight;
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="2" stdDeviation="5" flood-color="#000000" flood-opacity="0.33"/>
    </filter>
  </defs>
  <g transform="translate(${INSET}, ${top})">
    <rect width="${pillWidth}" height="${pillHeight}" rx="${radius}" ry="${radius}"
      fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.34)" stroke-width="1" filter="url(#shadow)"/>
    <text x="24" y="36" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"
      font-size="22" font-weight="600" fill="#ffffff" letter-spacing="0.02em">${escapeXml(label)}</text>
  </g>
</svg>`;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
