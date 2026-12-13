import { defineConfig, fontProviders } from "astro/config";
import svelte from "@astrojs/svelte";
import vercel from "@astrojs/vercel";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/lib/site";

export default defineConfig({
  site: SITE.url,
  adapter: vercel(),
  integrations: [svelte(), partytown(), sitemap()],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Geist",
      cssVariable: "--font-geist",
      weights: [400, 500],
      styles: ["normal"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
