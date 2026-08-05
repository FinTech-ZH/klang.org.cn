/** 顶栏导航与搜索 */
export const navigation = {
  links: [
    { href: "/", label: "首页" },
    { href: "/books", label: "研究笔记" },
    { href: "/itqt", label: "量化教程" },
    { href: "/blogs", label: "随笔" },
    { href: "/topics", label: "专题" },
    { href: "https://forum.klang.org.cn", label: "论坛", external: true },
  ],
  creator: {
    href: "/creator",
    label: "写记录",
  },
  search: {
    title: "搜索",
    placeholder: "搜索笔记、专题或关键词…",
    hotTags: ["Agent", "市场情报", "评估", "RAG"],
  },
} as const;
