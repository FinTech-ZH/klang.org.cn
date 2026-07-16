/** 首页 Hero 区域文案 */
export const hero = {
  badge: "AI × 金融 · 个人研究 · 2018 – 2026",
  title: {
    before: "用 Agent 探索",
    highlight: "市场与智能",
    after: "",
  },
  description:
    "记录 AI 与金融交叉处的阅读、实验与复盘。关注 Agent 工作流、市场情报与可验证的方法。",
  cta: {
    primary: { href: "#books", label: "研究笔记" },
    secondary: { href: "#topics", label: "研究专题" },
  },
  domains: [
    { label: "AI", desc: "Agent · 工具调用 · 检索" },
    { label: "金融", desc: "市场 · 情报 · 评估" },
  ],
} as const;
