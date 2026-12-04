export type CaseChapter = {
  label: string;
  title: string;
  text: string;
  image: string;
  caption: string;
};
export const caseChapters: Record<string, CaseChapter[]> = {
  mr: [
    {
      label: '01 / SPATIAL EXPERIENCE',
      title: '让数字信息，出现在真实探索发生的地方。',
      text: '孩子仍然在真实环境中触摸和观察材料。佩戴头显的家长，可以在视野中调取材料信息、学习内容与交流面板，以空间界面辅助陪伴。',
      image: 'mr-room-view.jpg',
      caption: 'MR 场景演示：真实桌面与悬浮信息面板',
    },
    {
      label: '02 / RESEARCH',
      title: '从家庭需求，找到空间交互的切入点。',
      text: '通过文献、访谈和问卷梳理家庭在材料选择与学习陪伴中的需求，再结合数据可视化、逻辑回归和聚类分析，组织设计方向。',
      image: 'portfolio-page-19.webp',
      caption: '原作品集：调研背景、需求与数据分析',
    },
    {
      label: '03 / EXPERIENCE FLOW',
      title: '把一次识别，接成持续的学习体验。',
      text: '用用户旅程、故事板与信息架构串联识别、学习、评测和记录。信息跟随具体任务出现，让家长在陪伴过程中知道下一步可以做什么。',
      image: 'portfolio-page-20.webp',
      caption: '原作品集：用户旅程与体验流程',
    },
    {
      label: '04 / IN CONTEXT',
      title: '识别眼前的材料，补充可理解的线索。',
      text: '在孩子正在接触的物体旁叠加材料属性与学习线索。界面以真实场景为参照，把抽象知识转译成可以共同讨论的内容。',
      image: 'mr-material-recognition.png',
      caption: '材料识别与情境标注的交互概念',
    },
    {
      label: '05 / MATERIAL LIBRARY',
      title: '从眼前的发现，到自己的材料库。',
      text: '材料库连接个性化学习内容、科普视频、故事与评测；成长手册延续探索记录。故事模块也探索了语言模型辅助生成个性化内容的可能。',
      image: 'mr-material-library.png',
      caption: '材料库界面设计',
    },
    {
      label: '06 / SYSTEM & IDENTITY',
      title: '交互之外，也建立可亲近的视觉语言。',
      text: '完成系统界面与 DooDoo 品牌角色设计，将材料感知、学习记录和家庭分享组织为统一的体验。最终产出为交互原型、高保真界面与 MR 场景演示。',
      image: 'portfolio-page-22.webp',
      caption: '原作品集：品牌角色与界面系统',
    },
  ],
  jiuzhang: [
    {
      label: '01 / WORLD BUILDING',
      title: '把《九章算术》，变成可以走进去的世界。',
      text: '以 2.5D 国风视觉连接剧情、游戏和知识。我负责主笔美术、剧情、主角设计与整体统筹，让数学主题拥有具体的人物与场景。',
      image: 'portfolio-page-07.webp',
      caption: '九璋：世界观与项目概览',
    },
    {
      label: '02 / CHARACTERS',
      title: '每一次相遇，都让知识有了故事。',
      text: '通过角色设定、服饰、人物关系与对话组织叙事。人物既是视觉风格的载体，也承担引导探索、交付任务和推动剧情的作用。',
      image: 'portfolio-page-08.webp',
      caption: '角色原画与人物设定',
    },
    {
      label: '03 / FOUR CHAPTERS',
      title: '方田、粟米、衰分、商功。',
      text: '将不同数学主题组织为四个章节，用场景氛围和任务变化建立探索节奏。视觉内容与知识线索在同一个世界中展开。',
      image: 'portfolio-page-09.webp',
      caption: '四个章节的场景与视觉设计',
    },
    {
      label: '04 / PLAY & LEARN',
      title: '让理解，发生在动手解决问题的过程中。',
      text: '通过面积、华容道等交互小游戏，把知识放进可操作的任务中。团队以 C# 与 Playmaker 推进游戏原型，我负责内容和美术之间的衔接。',
      image: 'portfolio-page-10.webp',
      caption: '小游戏机制与教育内容设计',
    },
  ],
  wifi: [
    {
      label: '01 / DESIGN QUESTION',
      title: '看不见的 WiFi，能否成为感知空间的线索？',
      text: '在同济大学与华晨宝马汽车创作营中，研究非接触式感知与汽车工厂场景。我负责文献整理、模型分析、系统流程和图稿，将技术线索转化为概念方案。',
      image: 'portfolio-page-03.webp',
      caption: '项目背景与感知技术探索',
    },
    {
      label: '02 / SYSTEM ARCHITECTURE',
      title: '从信号采集，到可以理解的系统流程。',
      text: '围绕采集与预处理、人员感知、异常识别及产能信息梳理系统。通过流程和模型示意，呈现隐私保护与空间管理之间的设计取舍。',
      image: 'portfolio-page-05.webp',
      caption: '系统结构与功能流程设计',
    },
    {
      label: '03 / MANAGEMENT INTERFACE',
      title: '让复杂信息，回到具体的管理任务。',
      text: '将系统能力组织为管理界面与可视化信息，使空间状态、异常和生产相关线索可以被定位与阅读。方案为创作营概念设计，低碳效益属于预期探索。',
      image: 'portfolio-page-06.webp',
      caption: '管理界面与场景可视化',
    },
  ],
  visual: [
    {
      label: '01 / CULTURAL RESEARCH',
      title: '从结构入手，重新阅读传统造物。',
      text: '研究明式家具与榫卯结构，以插画和信息长卷组织造物知识。将构件、结构与视觉叙事放在一起，让阅读也成为一次拆解与理解。',
      image: 'portfolio-page-26.webp',
      caption: '明式家具与榫卯信息设计长卷',
    },
    {
      label: '02 / VISUAL EXPRESSION',
      title: '用颜色、角色与画面，留下想象的空间。',
      text: '在插画中尝试不同的构图、色彩与叙事语气。人物和日常片段成为线索，让抽象情绪获得可见的形状。',
      image: 'portfolio-page-28.webp',
      caption: '个人插画与视觉表达精选',
    },
    {
      label: '03 / CITY & MEMORY',
      title: '把一座城市，折进一件作品。',
      text: '从金陵的城市文化与视觉线索出发，通过信息设计和折扇等媒介，探索文化内容的组织与呈现。',
      image: 'portfolio-page-29.webp',
      caption: '金陵折扇与文化信息设计',
    },
  ],
};

export const websites = [
  {
    id: 'context-cn',
    title: 'ContextID',
    subtitle: '让 AI 的记忆，跟着你走。',
    category: 'PERSONAL MEMORY / AI PRODUCT',
    url: 'https://contextid.cn/',
    preview: 'context-cn.html',
    accent: '#c8d7ff',
    role: '独立项目 · 产品定义、记忆机制与评测设计',
    description:
      '为不同 AI 工具构建可复用的个人记忆层，让背景与偏好跨工具延续，也让用户保有控制权。',
    points: [
      [
        '记忆机制',
        '通过情景、语义与印象三层记忆，组织用户的经历、知识与偏好。',
      ],
      ['连接方式', '探索浏览器插件与 MCP 接口，让不同 AI 工具复用上下文。'],
      ['项目进展', '获得 AI 黑客松冠军与 30 万元基金支持。'],
    ],
  },
  {
    id: 'context-ai',
    title: 'ContextID.ai',
    subtitle: 'Research messy. Write clearly.',
    category: 'AI WRITING / VIBE CODING',
    url: 'https://contextid.ai/#waitlist',
    preview: 'context-ai.html',
    accent: '#d4e7bb',
    role: 'AI 研究与写作产品探索',
    description:
      '从收集灵感、整理资料到写出文章，探索一个保留个人表达的 AI 写作工作空间。',
    points: [
      ['Capture', '收集链接、PDF 与笔记，让零散素材进入同一工作空间。'],
      ['Research', '围绕材料梳理线索，为写作组织上下文。'],
      ['Write', '将研究转化为文字，并关注写作中的个人语气。'],
    ],
  },
  {
    id: 'xuecheng',
    title: 'Context ID',
    subtitle: '把创意，接到不同的模型上。',
    category: 'MULTIMODAL CREATION / VIBE CODING',
    url: 'http://8.148.229.204/create',
    preview: 'xuecheng.html',
    accent: '#e4d9f4',
    role: '多模型创作网站 · Vibe Coding 实践',
    description:
      '将图像、视频与对话入口放进同一个创作界面，围绕参考图、画面比例和生成质量组织操作。',
    points: [
      ['统一入口', '在一个创作空间中探索图像、视频与对话。'],
      ['创作参数', '围绕参考图、比例和质量等设置组织生成过程。'],
      ['模型选择', '用清晰的模型入口支持不同创作任务与效果比较。'],
    ],
  },
] as const;
export type Website = (typeof websites)[number];
