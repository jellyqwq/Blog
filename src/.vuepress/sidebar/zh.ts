import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/": [
    {
      text: "文章",
      icon: "note",
      prefix: "posts/tech/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "生活",
      icon: "note",
      prefix: "posts/life/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "足迹",
      icon: "mdi:foot-print",
      prefix: "posts/travel/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "关于",
      icon: "info",
      prefix: "about/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
  ],
});
