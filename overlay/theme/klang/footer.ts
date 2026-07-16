/** 页脚内容与链接 */
export const footer = {
  description:
    "klang 记录一位 AI 金融爱好者的研究与实验：Agent、市场情报，以及可复盘的方法。",
  nav: {
    title: "导航",
    links: [
      { href: "/books", label: "研究笔记" },
      { href: "/blogs", label: "随笔" },
      { href: "/topics", label: "专题" },
      { href: "/#resources", label: "资料" },
      { href: "https://forum.klang.org.cn", label: "论坛", external: true },
    ],
  },
  techAreas: {
    title: "方向",
    items: ["金融 Agent", "市场情报", "方法评估", "工具调用", "风险与边界"],
  },
  contact: {
    title: "关于",
    items: ["Personal research notes", "AI × Finance"],
  },
  legal: ["个人研究用途", "版权归作者所有"],
} as const;
