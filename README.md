# joshking.dev

Personal site built with [Astro](https://astro.build) 7, [Tailwind CSS](https://tailwindcss.com) 4, and a small [Svelte](https://svelte.dev) island (live clock).

Requires **[Bun](https://bun.sh)** and **Node 24.x** (see `engines` in `package.json` and `.node-version`).

## Setup

```bash
bun install
```

## Development

```bash
bun dev
```

## Production

```bash
bun run build
bun run preview
```

## Checks

| Command                     | What it runs                                                   |
| --------------------------- | -------------------------------------------------------------- |
| `bun run check`             | `astro check`: type-checks `.astro`, `.ts` and `.svelte` files |
| `bun run lint` / `lint:fix` | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)          |
| `bun run fmt` / `fmt:check` | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)        |

## Where things live

- `src/lib/site.ts`: name, role, URL, SEO and Open Graph copy. `astro.config.ts` reads `site` from here.
- `src/lib/home.ts`: the home page copy and its word-by-word reveal. Each word's delay comes from one running clock, so adding or editing copy keeps the timing in order.
- `src/lib/work-items.ts`, `src/lib/notable-works.ts`, `src/lib/contacts.ts`: list data, rendered in array order.
- Fonts: Geist through Astro's built-in [Fonts API](https://docs.astro.build/en/guides/fonts/) (`fonts` in `astro.config.ts`, `<Font preload />` in `Base.astro`). Add a weight there before using it.
- Icons: SVG files in `src/assets/icons/`, imported as Astro SVG components.
- `robots.txt` and the sitemap are generated at build (`src/pages/robots.txt.ts`, `@astrojs/sitemap`).

## Deployment

Deploys to [Vercel](https://vercel.com) via `@astrojs/vercel` (static output). `vercel.json` uses **Bun** for install/build; **`bun.lock`** is the lockfile. There is **no** `packageManager` field: Corepack only supports npm/Yarn/pnpm, so `npm@…` conflicts with Bun detection, and `bun@…` can break Corepack. If builds log Corepack noise, set **`ENABLE_EXPERIMENTAL_COREPACK=0`** in the Vercel project's Environment Variables.

### Open Graph image (generated)

`og:image` / `twitter:image` use **`/open-graph/site.png`**, built by `src/pages/open-graph/site.png.ts` from [`astro-og-canvas`](https://github.com/delucis/astro-og-canvas) plus a CTA pill composited with **`sharp`**. Copy lives in `SITE.og`. The build must reach **Fontsource** for the Noto Sans and Geist font files.

## Agent skills

Shared &above agent skills are installed from [andabove/skills](https://github.com/andabove/skills) into `.agents/skills/` (linked into `.claude/skills/`), pinned in `skills-lock.json`. Update them with:

```bash
npx skills add andabove/skills --skill '*' --agent claude-code codex cursor -y
```
