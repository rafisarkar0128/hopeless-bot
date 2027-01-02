import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Hopeless Bot",
  description: "Yet another discord music bot built with discord.js and Lavalink",
  base: "/hopeless-bot/",

  // Prevent VitePress from scanning your GitHub root README.md
  srcExclude: ["README.md"],

  // Fallback safeguard for any remaining relative links
  ignoreDeadLinks: true,

  themeConfig: {
    sidebar: false,
    nav: [],
    outline: {
      level: [2, 3],
      label: "On this page",
    },
    socialLinks: [{ icon: "github", link: "https://github.com/rafisarkar0128/hopeless-bot" }],
  },
});
