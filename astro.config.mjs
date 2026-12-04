import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://brookehatton.com",
  integrations: [mdx(), react()],
  compressHTML: true,
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
      options: { experimental: { variableAxis: { opsz: [[14, 32]] } } },
    },
    {
      provider: fontProviders.google(),
      name: "Newsreader",
      cssVariable: "--font-heading",
      weights: ["200 800"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
      options: { experimental: { variableAxis: { opsz: [[6, 72]] } } },
    },
  ],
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
