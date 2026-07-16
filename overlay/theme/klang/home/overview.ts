/** 首页「当前关注」 */
export const overview = {
  school: "klang",
  semester: "当前关注",
  program: "持续更新的研究主线",
  coursesLabel: "主线",
  recentLabel: "最近",
  courses: [
    { name: "Agent 工作流", code: "01", note: "规划、工具与记忆" },
    { name: "市场情报", code: "02", note: "资讯摘要与线索" },
    { name: "方法评估", code: "03", note: "回测、误差与边界" },
  ],
  recent: [
    { date: "07-14", text: "多 Agent 协作在研报摘要中的分工" },
    { date: "07-10", text: "RAG 与工具调用在财报问答中的误差对比" },
    { date: "07-05", text: "行情监控 Agent 的一次失败复盘" },
  ],
} as const;
