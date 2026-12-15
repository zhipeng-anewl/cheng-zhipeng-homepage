export const profile = {
  name: "程志鹏",
  role: "AI 应用开发 / 全栈开发",
  tagline: "AI 应用开发 / 全栈开发，2027 届校招",
  education: "浙江科技大学 · 人工智能硕士 · GPA 3.4 · 专业排名 5/66",
  intro:
    "人工智能硕士在读，在 半云科技 做过 AI 全栈开发实习；做过 Agent 平台、RAG/GraphRAG 问答、医学数据平台和校园配送系统。习惯把 AI 能力从模型调用一路做到前端交互，尽量把一条链路自己跑通。",
  location: "浙江杭州",
  email: "2362952677@qq.com",
  phone: "15179367585",
  availability: "2027 届校招，一周内可到岗，每周 5 天，实习 6 个月及以上",
  greeting:
    "你好，我是程志鹏的数字分身。\n可以问我：实习经历、做过哪些项目、技术栈、教育背景，或者怎么联系我。",
};

export const navItems = [
  { label: "关于我", href: "#about" },
  { label: "经历", href: "#experience" },
  { label: "项目", href: "#projects" },
  { label: "科研", href: "#research" },
  { label: "数字分身", href: "#chat" },
  { label: "联系", href: "#contact", cta: true },
];

export const skills = [
  {
    label: "AI 应用开发",
    text: "Agent 工作流、工具调用、长期记忆、RAG / GraphRAG、Text2Cypher、LLM 结构化输出、CLIP；熟悉沙箱执行、模型微调与部署。",
    tags: ["Agent", "RAG / GraphRAG", "Text2Cypher", "CLIP"],
  },
  {
    label: "全栈开发",
    text: "Vibe Coding、Python、FastAPI、TypeScript、React / Next.js、Vue 3；RESTful API、SSE、插件配置与前后端联调。",
    tags: ["TypeScript", "React / Next.js", "Vue 3", "SSE"],
  },
  {
    label: "数据与工程化",
    text: "MySQL / PostgreSQL、Qdrant、Neo4j / Cypher；Docker、Kubernetes、Jenkins、GitLab、Linux、测试与部署。",
    tags: ["PostgreSQL", "Neo4j", "Qdrant", "Kubernetes"],
  },
];

export const experience = [
  {
    company: "半云科技",
    role: "AI 全栈开发实习生",
    period: "2026.10.13 – 2026.12.11",
    platform: "企业级 AI 智能体平台",
    stack: ["Agent", "TypeScript", "Python", "Kubernetes"],
    responsibility:
      "参与企业级 AI 智能体平台全栈开发，覆盖 Agent 应用、权限与配置及平台稳定性需求，按团队流程完成联调、测试与上线。",
    bullets: [
      {
        label: "团队开发与发布",
        text: "使用 GitLab 按任务维护独立分支，完成代码提交、分支同步与合并冲突处理；配合前后端、测试及运维完成 Jenkins 镜像构建、K8s 滚动部署、环境验证与问题闭环。",
      },
      {
        label: "Agent 应用能力",
        text: "参与 Agent 多类型文档生成能力建设，基于隔离沙箱完成产物生成、收集与下载，支持多轮修改、过期重建、权限控制和异常兜底。",
      },
      {
        label: "长期记忆与平台配置",
        text: "实现长期记忆模块的后端存储、前端配置和跨会话召回，兼容已有流程；完善插件权限与配置体系、凭据脱敏和所有权隔离，并扩展角色授权导入与自动失效能力。",
      },
      {
        label: "问题定位与质量保障",
        text: "排查工作流节点凭据状态、统计指标口径与筛选联动、数据导出和页面展示等问题，定位根因并完成前后端修复、自动化测试与部署复测。",
      },
    ],
  },
];

export const projects = [
  {
    id: "tcmqa",
    featured: true,
    index: "01 / FEATURED",
    status: "已上线",
    period: "2026.04 – 2026.06",
    role: "独立开发",
    title: "中医药知识图谱智能问答系统",
    description:
      "在 3.2 万节点、48 万条边的中医药图谱上搭 GraphRAG 问答；支持 Text2Cypher、报错自修复、向量与 BM25 的 RRF 检索、SSE 和 CLIP 以图/以文搜药。",
    metrics: [
      { value: "3.2万", label: "图谱节点" },
      { value: "48万", label: "图谱边" },
      { value: "4层", label: "Cypher 只读守卫" },
    ],
    tags: ["RAG / GraphRAG", "FastAPI", "Neo4j", "SSE", "CLIP"],
    links: [
      { label: "GitHub", href: "https://github.com/zhipeng-anewl/tcmqa" },
      { label: "在线访问", href: "https://tcmqa.zaynepeng.cn" },
    ],
  },
  {
    id: "mimi",
    index: "02",
    status: "试运行",
    period: "2026.09 – 至今",
    role: "全栈开发",
    title: "Mimi 校园宿舍区餐饮配送平台",
    description:
      "基于 Next.js App Router 与严格 TypeScript 搭建顾客端、商家端和管理后台，并完成微信小程序核心页面；通过 Drizzle ORM 与幂等键防止重复下单，在同一事务内校验价格、SKU、地址并锁定库存。",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "微信小程序"],
  },
  {
    id: "medical",
    index: "03",
    status: "内网已上线",
    period: "2025.11 – 至今",
    role: "全栈开发",
    title: "中西医结合乳腺癌新辅助化疗数据化共享平台",
    description:
      "按四层架构建设平台，覆盖临床病例、四诊录入、疗效评估和知识图谱问答；参与构建 976 节点、800 条有向关系图谱，结合 PyPDF2 + XGBoost 做疗效预测，并支持 PDF/图片附件与 SSE 增量问答。平台已在内网投入使用。",
    tags: ["Vue 3", "Flask", "Neo4j", "XGBoost", "SSE"],
  },
];

export const research = [
  {
    index: "01",
    title: "FLAME：多模态知识图谱补全与大语言模型语义推理",
    description: "设计前缀适配器与细粒度语义推理模块，用于多模态知识图谱补全。",
    status: "在投",
    meta: "第一作者 · COLING（CCF-B）",
  },
  {
    index: "02",
    title: "中医药多模态知识图谱构建与 LLM 推理框架",
    description:
      "围绕中医药多模态图谱构建、知识补全与机制导向推理开展研究；发明专利 1 项，受理中。",
    status: "在投",
    meta: "第一作者 · Applied Intelligence",
  },
  {
    index: "03",
    title: "电商视觉特效模板多模态推荐",
    description: "设计多模态混合专家表示网络，用于视觉特效模板推荐。",
    status: "大修",
    warn: true,
    meta: "第二作者（导师一作）· ESWA（中科院 1 区）",
  },
];

export const quickQuestions = [
  "你的实习经历？",
  "你做过哪些项目？",
  "你的技术栈是什么？",
  "怎么联系你？",
];

export const localReplies = [
  {
    keywords: ["项目", "作品", "做过什么", "mimi", "配送", "中医药", "乳腺癌"],
    reply:
      "我做过三个主要项目：Mimi 校园宿舍区餐饮配送平台、中西医结合乳腺癌新辅助化疗数据化共享平台，以及中医药知识图谱智能问答系统。中医药问答项目有公开的 GitHub 和在线访问地址。",
  },
  {
    keywords: ["实习", "半云", "工作经历", "agent"],
    reply:
      "2026 年 10 月到 12 月，我在 半云科技 做 AI 全栈开发实习生，参与企业级 AI 智能体平台。工作覆盖 Agent 应用、长期记忆与平台配置、插件权限和凭据脱敏，也参与了 GitLab 分支协作、Jenkins 镜像构建、K8s 滚动部署与问题闭环。",
  },
  {
    keywords: ["技术栈", "技能", "擅长", "全栈", "会什么"],
    reply:
      "我的技能分三层：AI 应用开发包括 Agent 工作流、工具调用、长期记忆、RAG / GraphRAG、Text2Cypher、LLM 结构化输出和 CLIP；全栈开发包括 Python、FastAPI、TypeScript、React / Next.js、Vue 3 和 SSE；数据与工程化包括 MySQL / PostgreSQL、Qdrant、Neo4j / Cypher、Docker、Kubernetes、Jenkins、GitLab 和 Linux。",
  },
  {
    keywords: ["教育", "学校", "学历", "gpa", "硕士", "本科"],
    reply:
      "我是浙江科技大学人工智能硕士在读，预计 2027 年毕业，GPA 3.4、专业排名 5/66；本科是山东财经大学人工智能专业，GPA 3.54、专业排名 6/31。",
  },
  {
    keywords: ["联系", "邮箱", "微信", "电话"],
    reply: `可以通过邮箱 ${profile.email} 或电话/微信 ${profile.phone} 联系我。我在${profile.location}，2027 届校招，一周内可到岗。`,
  },
  {
    keywords: ["科研", "论文", "专利", "coling", "eswa"],
    reply:
      "目前有三篇论文在投或大修，分别关于多模态知识图谱补全、中医药多模态图谱构建与推理、多模态推荐；另有一项发明专利受理中。",
  },
];

export const fallbackReply =
  "这个问题还没有写进我的资料里，所以我不想编答案。\n\n你可以换个问法，或者试试问：\n· 你做过哪些项目？\n· 你的技术栈是什么？\n· 怎么联系你？";

export function getLocalReply(question) {
  const text = question.toLowerCase();
  const found = localReplies.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword))
  );
  return found ? found.reply : fallbackReply;
}
