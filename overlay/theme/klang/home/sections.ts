/** 首页各区块标题与筛选项 */
export const sections = {
  books: {
    title: "研究笔记",
    description: "较长的整理与实验记录，围绕 Agent 与金融场景。",
    filterOptions: ["全部", "Agent", "市场情报", "方法评估", "最新"],
    emptyText: "暂无笔记",
    moreLabel: "全部笔记",
    moreHref: "/books",
  },
  blogs: {
    title: "随笔",
    description: "短一些的阅读笔记、观察与复盘。",
    filterOptions: ["最新", "阅读", "实验", "复盘"],
    emptyText: "暂无随笔",
    moreLabel: "全部随笔",
    moreHref: "/blogs",
  },
  topics: {
    title: "研究专题",
    description: "三条会持续推进的主线。",
    items: [
      {
        title: "金融 Agent",
        description: "让模型在投研与决策辅助里真正完成任务：规划、调用工具、保留状态。",
        href: "/topics",
        icon: "cog" as const,
        color: "blue" as const,
        items: ["规划—执行—反思", "工具与数据接入", "长期任务与记忆"],
        linkLabel: "查看",
      },
      {
        title: "市场情报",
        description: "把财报、新闻与研报变成可引用的结构化理解，而不是聊天式摘要。",
        href: "/topics",
        icon: "gauge" as const,
        color: "purple" as const,
        items: ["研报 / 财报问答", "多源资讯整理", "引用与幻觉控制"],
        linkLabel: "查看",
      },
      {
        title: "方法与评估",
        description: "把 LLM 接到特征、策略或回测里，用可复现实验判断有没有用。",
        href: "/topics",
        icon: "code" as const,
        color: "green" as const,
        items: ["文本特征", "策略原型", "误差与失败模式"],
        linkLabel: "查看",
      },
    ],
  },
  resources: {
    title: "资料",
    description: "常用读物与工具，随用随记。",
    cards: [
      {
        title: "阅读",
        description: "论文摘录与书单",
        icon: "file" as const,
        color: "blue" as const,
        items: ["Agent / Tool-use", "金融 NLP", "市场微观结构"],
        buttonLabel: "查看",
      },
      {
        title: "工具",
        description: "模型、检索与数据",
        icon: "file" as const,
        color: "purple" as const,
        items: ["LLM API / 本地推理", "向量检索", "行情与财报接口"],
        buttonLabel: "查看",
      },
    ],
  },
} as const;
