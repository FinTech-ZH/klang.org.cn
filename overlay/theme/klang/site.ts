/** 站点基础信息 — AI × Finance Agent */
export const site = {
  name: "klang",
  title: "AI × 金融 · Agent",
  titleSuffix: "klang · AI Finance",
  description:
    "一位 AI 金融爱好者的研究空间：用 Agent 探索人工智能与金融市场的交叉，记录实验、阅读与思考。",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "https://klang.org.cn",
  beian: "",
  contact: "contact@klang.org.cn",
  keywords: [
    "klang",
    "AI Finance",
    "AI Agent",
    "人工智能",
    "金融",
    "量化研究",
  ],
  assets: {
    favicon: "/theme/favicon.png",
    icon: "/theme/icon.png",
    ogDefault: "/theme/og-default.png",
  },
  logo: {
    text: "klang",
    mark: "K",
    footer: {
      prefix: "klang",
      highlight: "AI × Finance",
    },
  },
  copyright: "klang.org.cn · AI Finance Agent",
} as const;
