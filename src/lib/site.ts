const url = "https://joshking.dev";
const host = new URL(url).host;
const name = "Josh King";
const role = "Technical architect";
const title = `${name} — ${role} for ambitious product teams`;
const summary =
  "London-based technical architect—spatial tooling, multi-agent platforms, design systems, product engineering.";
const cta = `Visit ${host}`;

export const SITE = {
  url,
  host,
  name,
  role,
  /** `<title>`, `og:title`, Twitter title — ~50–60 chars works well in link previews. */
  title,
  /** Meta description, `og:description`, Twitter — ~110–160 chars for rich previews. */
  description: `${summary} Explore projects at ${host}.`,
  themeColor: "#00308f",
  backgroundColor: "#f2f5f9",
  /** Written by `@astrojs/sitemap`. */
  sitemapPath: "/sitemap-index.xml",
  fathomSiteId: "NXIDHQVO",
  og: {
    /** Served by `src/pages/open-graph/site.png.ts`. */
    path: "/open-graph/site.png",
    /** astro-og-canvas always draws at this size. */
    width: 1200,
    height: 630,
    body: summary,
    /** Drawn as a pill on the image, not as body text. */
    cta,
    alt: `${title}. Call to action: ${cta}.`,
  },
} as const;
