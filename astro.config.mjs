import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";

const googleFonts = fontProviders.google({
  experimental: {
    variableAxis: {
      Inter: { opsz: [["14", "32"]] },
      Newsreader: { opsz: [["6", "72"]] },
    },
  },
});

export default defineConfig({
  site: "https://brookehatton.com",
  integrations: [mdx(), react()],
  experimental: {
    fonts: [
      {
        provider: googleFonts,
        name: "Inter",
        cssVariable: "--font-body",
        weights: ["100 900"],
        styles: ["normal", "italic"],
        subsets: ["latin"],
        fallbacks: ["system-ui", "sans-serif"],
      },
      {
        provider: googleFonts,
        name: "Newsreader",
        cssVariable: "--font-heading",
        weights: ["200 800"],
        styles: ["normal", "italic"],
        subsets: ["latin"],
        fallbacks: ["Georgia", "serif"],
      },
    ],
  },
  image: {
    responsiveStyles: true,
    layout: "constrained",
  },
  markdown: {
    shikiConfig: {
      theme: "catppuccin-mocha",
      wrap: false,
    },
  },
  redirects: {
    "/blog/engineering/graphql-fragments": {
      status: 302,
      destination: "/blog/engineering/graphql-fragments-why-are-they-useful",
    },
  },
});
