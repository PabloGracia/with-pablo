import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.with-pablo.com",
  output: "static",
  // Pages are served at /about, not /about/, as they always have been. The web
  // server maps /about to about.html.
  trailingSlash: "never",
  build: { format: "file" },
  vite: { plugins: [tailwindcss()] },
});
