import netlify from "@astrojs/netlify";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "server",
  adapter: netlify({ devFeatures: false }),
  vite: {
    plugins: [tailwindcss()],
  },
});
