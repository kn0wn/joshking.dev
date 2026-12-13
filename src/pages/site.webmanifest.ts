import type { APIRoute } from "astro";
import { SITE } from "../lib/site";

export const GET: APIRoute = () =>
  Response.json({
    name: SITE.name,
    short_name: SITE.host,
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    theme_color: SITE.themeColor,
    background_color: SITE.backgroundColor,
    display: "standalone",
    start_url: "/",
  });
