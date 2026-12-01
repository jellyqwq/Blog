import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/": [
    {
      text: "文章",
      icon: "ic:baseline-article",
      prefix: "posts/tech/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "生活",
      icon: "boxicons:clover-filled",
      prefix: "posts/life/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "足迹",
      icon: "at-icons:person-walk",
      prefix: "posts/travel/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
    {
      text: "关于",
      icon: "ix:about-filled",
      prefix: "about/",
      collapsible: true,
      expanded: false,
      children: "structure",
    },
  ],
});
