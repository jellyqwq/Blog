import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import theme from "./theme.js";

export default defineUserConfig({
  bundler: viteBundler(),
  base: "/",

  lang: "zh-CN",
  title: "Mutsumi's Blog ",
  description: "",

  theme,

  shouldPrefetch: false,
});
