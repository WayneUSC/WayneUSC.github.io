/* ============================================================
   Bilingual content for Wen Chen's homepage.
   Edit text here; app.js renders it. {en, zh} pairs throughout.
   Author names "Wen Chen" / "陈稳" are auto-bolded by app.js.
   ============================================================ */
window.SITE = {

  ui: {
    nav: [
      { id: "home",         en: "About",        zh: "简介" },
      { id: "research",     en: "Research",     zh: "研究" },
      { id: "publications", en: "Publications", zh: "论文" },
      { id: "projects",     en: "Projects",     zh: "项目" },
      { id: "experience",   en: "Experience",   zh: "经历" },
      { id: "outreach",     en: "Outreach",     zh: "科普" }
    ],
    newsTitle:   { en: "News",            zh: "近期动态" },
    cv:          { en: "Curriculum Vitae", zh: "个人简历" },
    selected:    { en: "Selected",        zh: "代表性论文" },
    all:         { en: "All Publications", zh: "全部论文" },
    sec: {
      research:     { en: "Research",                 zh: "研究方向" },
      publications: { en: "Publications",             zh: "学术论文" },
      projects:     { en: "Projects",                 zh: "代表性项目" },
      experience:   { en: "Education & Experience",   zh: "教育与经历" },
      outreach:     { en: "Science Outreach",         zh: "科学传播" },
      awards:       { en: "Awards & Service",         zh: "荣誉与活动" }
    },
    eduTitle:  { en: "Education",  zh: "教育背景" },
    workTitle: { en: "Experience", zh: "研究经历" },
    footnote:  { en: "Built with the academic web in mind · Bilingual",
                 zh: "面向学术展示而设计 · 中英双语" }
  },

  profile: {
    name:  "Wen Chen",
    nameZh: "陈稳",
    alias: "Wayne",
    role:  {
      en: "R&amp;D Engineer · <b>The Future Laboratory</b>, Tsinghua University<br>Co-founder · <b>Kaiwu Robotics</b>",
      zh: "研发工程师 · 清华大学 <b>未来实验室</b><br>联合创始人 · <b>北京清工开物科技有限公司（Kaiwu Robotics）</b>"
    },
    info: {
      affiliation: {
        en: "The Future Laboratory · Tsinghua University<br>Kaiwu Robotics",
        zh: "清华大学未来实验室<br>北京清工开物科技有限公司"
      },
      location: { en: "Beijing, China", zh: "中国 · 北京" },
      email: "chenwen_bot@mail.tsinghua.edu.cn",
      companyEmail: "waynebot@kaiwurobotics.com"
    },
    links: [
      { label: { en: "Google Scholar", zh: "谷歌学术" }, url: "https://scholar.google.com/citations?user=8KDUC5oAAAAJ&hl=en" },
      { label: { en: "GitHub", zh: "GitHub" }, url: "https://github.com/WayneUSC" },
      { label: { en: "Lab", zh: "实验室主页" }, url: "https://thfl.tsinghua.edu.cn" },
      { label: { en: "Bilibili", zh: "哔哩哔哩" }, url: "https://space.bilibili.com/3546599376554433?spm_id_from=333.337.0.0" }
    ]
  },

  intro: {
    eyebrow: { en: "Dynamic Tactile Sensing · Embodied Social Intelligence", zh: "动态触觉感知 · 具身社会智能" },
    paras: [
      {
        en: "I build robots that understand the physical world through dynamic touch, and use that understanding to support adaptive, trustworthy social interaction. My research treats tactile sensing not only as feedback for manipulation, but as a temporal and multimodal channel: vibration, force, material response, and human behavior become signals for embodied intelligence.",
        zh: "我研究如何让机器人通过动态触觉理解物理世界，并将这种理解用于更自适应、更可信的人机社会交互。我的研究并不只把触觉视为操作反馈，而是将其看作一种时序化、多模态的物理通道：振动、力、材料响应与人的行为共同成为具身智能的信号来源。"
      },
      {
        en: "As an R&amp;D Engineer at <b>The Future Laboratory, Tsinghua University</b>, and Co-founder of <b>Kaiwu Robotics</b>, I work across sensing hardware, algorithms, system building, and controlled human studies. My background in both Computer Science and Chemical Engineering lets me move between materials, sensors, learning models, and human-centered evaluation — a through-line across my work in tactile sensing, HRI, smart habitats, and multimodal AI.",
        zh: "作为 <b>清华大学未来实验室</b> 的研发工程师及 <b>北京清工开物科技有限公司（Kaiwu Robotics）</b> 联合创始人，我的工作横跨传感硬件、算法、系统搭建与受控用户实验。计算机科学与化学工程的交叉背景，使我能够在材料、传感器、学习模型与以人为中心的评估之间建立连接——这也贯穿了我在触觉感知、人机交互、智能人居与多模态 AI 方向上的研究。"
      }
    ],
    interests: [
      { en: "Dynamic Tactile Sensing", zh: "动态触觉感知" },
      { en: "Embodied Social Intelligence", zh: "具身社会智能" },
      { en: "Human–Robot Interaction", zh: "人机交互" },
      { en: "Adaptive Robotics",       zh: "自适应机器人" },
      { en: "Multimodal AI",           zh: "多模态 AI" }
    ]
  },

  news: [
    { when: "2026.10", en: "Our <b>Smart Surface</b> paper on a multimodal automotive touchscreen is <b>conditionally accepted</b> for the ICHEC 2026 proceedings and an oral presentation.", zh: "<b>Smart Surface</b> 多模态车载触摸屏论文获 ICHEC 2026 <b>有条件录用</b>，拟收入会议论文集并作口头报告。" },
    { when: "2026.09", en: "<b>Cultivating Connections</b> published at IEEE CoG 2026 (Madrid).", zh: "<b>Cultivating Connections</b> 发表于 IEEE CoG 2026（马德里）。" },
    { when: "2026.06", en: "<b>Kaiwu Robotics</b>, which I co-founded, was established.", zh: "我参与联合创办的 <b>北京清工开物科技有限公司（Kaiwu Robotics）</b> 正式成立。" },
    { when: "2026.05", en: "<b>Bio-inspired Full-dimensional Tactile Sensing</b> won <b>Third Prize</b> in the finals of the Haptic Technology and Application Competition, Enterprise / Self-Initiated Team category (企业/自创组).", zh: "<b>仿生全维度触觉传感系统</b> 获 2026 年中国（国际）传感器创新创业大赛——力触觉技术及应用大赛决赛<b>企业／自创组三等奖</b>。" },
    { when: "2026.03", en: "<b>POIROT</b> was presented at ACM/IEEE HRI 2026 in Edinburgh, UK.", zh: "<b>POIROT</b> 在英国爱丁堡举行的 ACM/IEEE HRI 2026 大会上展示。" },
    { when: "2026.03", en: "<b>POIROT</b> accepted to ACM/IEEE HRI 2026 (Edinburgh).", zh: "<b>POIROT</b> 论文被 ACM/IEEE HRI 2026（爱丁堡）录用。" },
    { when: "2026.03", en: "<b>AIoT Smart Home Automation Architecture</b> published in ACM IUI Companion 2026.", zh: "<b>AIoT 智能家居自动化架构</b> 论文发表于 ACM IUI Companion 2026。" },
    { when: "2025.11", en: "“Urban Fire Risk Evaluation” published in <i>Applied Spatial Analysis and Policy</i>.", zh: "《城市火灾风险评估》发表于 <i>Applied Spatial Analysis and Policy</i>。" },
    { when: "2025.07", en: "Digital cultural-heritage review accepted in <i>IEEE T-CSS</i>.", zh: "文化遗产数字化综述被 <i>IEEE T-CSS</i> 录用。" },
    { when: "2024.11", en: "Two urban-resilience papers published (<i>IJGI</i>; <i>Tropical Geography</i>).", zh: "两篇城市韧性论文发表（<i>IJGI</i>；《热带地理》）。" },
    { when: "2023",    en: "Joined The Future Laboratory, Tsinghua University.", zh: "加入清华大学未来实验室。" }
  ],

  research: {
    intro: {
      en: "I organize my work around a central question: how can robots use dynamic physical signals, especially touch, to understand materials, people, and social context?",
      zh: "我的研究围绕一个核心问题展开：机器人如何利用动态物理信号，尤其是触觉，来理解材料、人以及社会情境？"
    },
    pillars: [
      {
        title: { en: "Dynamic Tactile Sensing", zh: "动态触觉感知" },
        desc: {
          en: "High-bandwidth tactile perception through vibration, force, and contact dynamics. Instead of treating touch as a static spatial image, I study its temporal structure and how it can reveal hidden material and object properties.",
          zh: "通过振动、力与接触动态建立高带宽触觉感知。相比把触觉理解为静态空间图像，我更关注触觉的时间结构，以及它如何揭示材料与物体的隐藏属性。"
        }
      },
      {
        title: { en: "Embodied Social Intelligence", zh: "具身社会智能" },
        desc: {
          en: "Robots that interpret physical interaction as part of communication, trust, and affect. I use complex social settings, such as multi-party narrative games, to study how robot behavior can adapt to people rather than simply execute commands.",
          zh: "研究机器人如何把物理交互理解为沟通、信任与情感的一部分。我以多人叙事游戏等复杂社会场景为实验环境，探索机器人如何根据人的状态自适应，而不只是执行指令。"
        }
      },
      {
        title: { en: "Robotics & Embodied Interaction", zh: "机器人与具身交互" },
        desc: {
          en: "Interactive robotic systems that connect sensing, actuation, and human studies, from embodied game-master robots to tactile manipulation and experimental platforms for real-world interaction.",
          zh: "构建连接感知、执行与用户实验的交互机器人系统，从具身剧本杀主持机器人，到触觉操作与真实交互实验平台。"
        }
      },
      {
        title: { en: "Multimodal Habitat Intelligence", zh: "多模态人居智能" },
        desc: {
          en: "Large-scale sensing platforms that combine tactile, visual, audio, mmWave, IMU, and environmental signals for privacy-aware embodied learning in everyday spaces.",
          zh: "构建融合触觉、视觉、音频、毫米波、IMU 与环境信号的大规模感知平台，面向日常空间中的隐私友好型具身学习。"
        }
      },
      {
        title: { en: "Human-Centered Experimentation", zh: "以人为中心的实验研究" },
        desc: {
          en: "Controlled studies, multimodal logging tools, and behavioral measurement pipelines for evaluating how people perceive, trust, and adapt to intelligent systems.",
          zh: "通过受控实验、多模态记录工具与行为测量流程，评估人如何感知、信任并适应智能系统。"
        }
      }
    ]
  },

  /* most recent first; selected:true → shown in "Selected" tab */
  publications: [
    {
      year: "2026", venueShort: "ICHEC 2026", selected: true,
      img: "assets/img/proj-smart-surface.jpg?v=20260602-cover",
      tag: { en: "Conditional acceptance", zh: "有条件录用" },
      title: {
        en: "A Multimodal Automotive Touchscreen Integrating Electrostatic, Ultrasonic, and Piezoelectric Haptic Feedback for Enhanced In-Vehicle Interaction",
        zh: "融合静电、超声与压电触觉反馈的多模态车载触摸屏：增强车内交互体验"
      },
      authors: "Tiande Mo, Qi Zhang, Kening Zhu, Yang Jiao, Xinyi Fu, Wen Chen, Yong Lyu",
      venue: { en: "International Conference on Human-Engaged Computing (ICHEC 2026). Conditionally accepted for the conference proceedings and an oral presentation.",
               zh: "International Conference on Human-Engaged Computing（ICHEC 2026）。有条件录用，拟收入会议论文集并作口头报告。" },
      links: [
        { label: { en: "Project", zh: "对应项目" }, url: "#project-smart-surface" },
        { label: { en: "Conference", zh: "会议主页" }, url: "https://www.ichec2026.com/" }
      ]
    },
    {
      year: "2026", venueShort: "IEEE CoG 2026", selected: true,
      img: "assets/img/pub-cog.jpg?v=20260902-cog-paper",
      tag: { en: "Games & Aging", zh: "游戏与老龄化" },
      title: {
        en: "Cultivating Connections: A Tangible Tabletop Game for Older Adults’ Social Engagement",
        zh: "促进联结：面向老年人社会参与的实体交互桌面游戏"
      },
      authors: "Yirui Zuo, Yaxin Zhu, Wen Chen, Ziqiang Yan, Jiachen Du, Longtao Gai*, Xinyi Fu*",
      venue: { en: "2026 IEEE Conference on Games (CoG 2026), Madrid, Spain.",
               zh: "2026 IEEE 游戏大会（CoG 2026），西班牙马德里。" },
      links: [
        { label: { en: "Paper", zh: "论文 PDF" }, url: "assets/pdf/Cultivating-Connections-CoG-2026.pdf" },
        { label: { en: "Conference", zh: "会议主页" }, url: "https://www.cog2026.org/" }
      ]
    },
    {
      year: "2026", venueShort: "IUI Companion 2026", selected: true,
      img: "assets/img/pub-aiot.jpg?v=20260606-paperfigs",
      tag: { en: "AIoT", zh: "智能家居" },
      title: {
        en: "AIoT Smart Home Automation Architecture: Autonomous Decision-Making Powered by Multimodal Large Language Models (MLLMs)",
        zh: "AIoT 智能家居自动化架构：由多模态大语言模型驱动的自主决策"
      },
      authors: "He Zhang, Yuewen Zhang, Bochen Li, Wen Chen, Yueyan Liu, Qianyao Xu, Xinyi Fu*",
      venue: { en: "Companion Proceedings of the 31st International Conference on Intelligent User Interfaces (IUI Companion ’26), Paphos, Cyprus.",
               zh: "第 31 届智能用户界面国际会议伴随论文集（IUI Companion ’26），塞浦路斯帕福斯。" },
      links: [{ label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.1145/3742414.3794710" }]
    },
    {
      year: "2026", venueShort: "HRI 2026", selected: true,
      img: "assets/img/pub-poirot.jpg?v=20260606-paperfigs",
      tag: { en: "HRI", zh: "人机交互" },
      title: {
        en: "POIROT: Investigating Direct Tangible vs. Digitally Mediated Interaction and Attitude Moderation in Multi-party Murder Mystery Games",
        zh: "POIROT：多方剧本杀游戏中实体交互与数字媒介交互及态度调节作用的研究"
      },
      authors: "Wen Chen, Rongxi Chen, Shankai Chen, Huiyang Gong, Minghui Guo, Yingri Xu, Xintong Wu, Xinyi Fu*",
      venue: { en: "Proceedings of the 2026 ACM/IEEE International Conference on Human-Robot Interaction (HRI ’26), Edinburgh, UK.",
               zh: "2026 ACM/IEEE 国际人机交互大会（HRI ’26）论文集，英国爱丁堡。" },
      links: [
        { label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.1145/3757279.3788663" },
        { label: { en: "arXiv", zh: "arXiv" }, url: "https://arxiv.org/abs/2603.08136" }
      ]
    },
    {
      year: "2025", venueShort: "IEEE T-CSS", selected: true,
      img: "assets/img/pub-heritage.jpg?v=20260606-paperfigs",
      tag: { en: "Survey", zh: "综述" },
      title: {
        en: "Emerging Computing Technology for Digital Culture Heritage Preservation and Inheritance: A Literature Review",
        zh: "面向数字文化遗产保护与传承的新兴计算技术：文献综述"
      },
      authors: "Xinyi Fu, Meng Li, Xiaomeng Li, Wen Chen, Lening Yu, Zixin Chen, Shuting Wen, Yilin Li, Jiachen Du, Yun Wang, Yingqing Xu, Yunbing Chen",
      venue: { en: "IEEE Transactions on Computational Social Systems, 2025.",
               zh: "IEEE 计算社会系统汇刊（IEEE T-CSS），2025。" },
      links: [
        { label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.1109/TCSS.2025.3589324" },
        { label: { en: "IEEE", zh: "IEEE" }, url: "https://ieeexplore.ieee.org/abstract/document/11125963" }
      ]
    },
    {
      year: "2025", venueShort: "ASAP", selected: true,
      img: "assets/img/pub-fire.jpg?v=20260606-paper-covers",
      tag: { en: "Urban ML", zh: "城市计算" },
      title: {
        en: "Urban Fire Risk Evaluation Integrating Image Features with Interpretable Machine Learning Models",
        zh: "融合图像特征与可解释机器学习模型的城市火灾风险评估"
      },
      authors: "Zherui Li, Juncheng Jiang, Wen Chen, Wei Liu",
      venue: { en: "Applied Spatial Analysis and Policy, 18(4):151, 2025.",
               zh: "Applied Spatial Analysis and Policy，18(4):151，2025。" },
      links: [{ label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.1007/s12061-025-09752-5" }]
    },
    {
      year: "2024", venueShort: "ISPRS IJGI", selected: true,
      img: "assets/img/pub-network.jpg?v=20260606-paper-covers",
      tag: { en: "Urban Resilience", zh: "城市韧性" },
      title: {
        en: "Urban Internal Network Structure and Resilience Characteristics from the Perspective of Population Mobility: A Case Study of Nanjing, China",
        zh: "人口流动视角下城市内部网络结构与韧性特征：以中国南京为例"
      },
      authors: "Zherui Li, Wen Chen*, Wei Liu, Zhe Cui",
      venue: { en: "ISPRS International Journal of Geo-Information, 13(9):331, 2024.",
               zh: "ISPRS International Journal of Geo-Information，13(9):331，2024。" },
      links: [{ label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.3390/ijgi13090331" }]
    },
    {
      year: "2024", venueShort: "热带地理", selected: false,
      img: "assets/img/pub-covid.jpg?v=20260606-paper-covers",
      tag: { en: "Urban Resilience", zh: "城市韧性" },
      title: {
        en: "The Impact of the COVID-19 Epidemic on the Structural Resilience of Urban and Town Population Flow Networks: A Case Study of the Nanjing Metropolitan Area",
        zh: "新冠疫情对城镇人口流网络结构韧性的影响——基于南京都市圈同城化片区的实证研究"
      },
      authors: "Zherui Li, Feng Zhen, Wen Chen / 李哲睿, 甄峰, 陈稳",
      venue: { en: "Tropical Geography (热带地理), 44(11):1990–2000, 2024.",
               zh: "《热带地理》，44(11):1990–2000，2024。" },
      links: [{ label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.13284/j.cnki.rddl.20240295" }]
    },
    {
      year: "2014", venueShort: "RSC Adv.", selected: false,
      img: "assets/img/pub-solar.jpg?v=20260606-paper-covers",
      tag: { en: "Materials", zh: "纳米材料" },
      title: {
        en: "Sn-doped TiO₂ Nanorod Arrays and Application in Perovskite Solar Cells",
        zh: "锡掺杂 TiO₂ 纳米棒阵列及其在钙钛矿太阳能电池中的应用"
      },
      authors: "Xiang Zhou, Xin Zhang, Zhuo Bao, Xun Tao, Hui Sun, Wen Chen",
      venue: { en: "RSC Advances, 4(109):64001–64005, 2014.",
               zh: "RSC Advances，4(109):64001–64005，2014。" },
      links: [{ label: { en: "DOI", zh: "DOI" }, url: "https://doi.org/10.1039/C4RA11155A" }]
    }
  ],

  projects: [
    {
      video: {
        src: "assets/video/poirot-hri2026.mp4",
        poster: "assets/img/poirot-film-poster.jpg",
        duration: "0:59",
        label: { en: "HRI 2026 / RESEARCH FILM", zh: "HRI 2026 / 研究视频" },
        kicker: { en: "HRI 2026 / Supplementary video", zh: "HRI 2026 / 补充视频" },
        summary: { en: "A short look at POIROT’s multi-party game setting, physical clue delivery and tablet interface.", zh: "简要展示 POIROT 的多人游戏场景、实体线索分发与平板交互界面。" },
        captionNote: { en: "Embedded English captions", zh: "内嵌英文字幕" },
        title: { en: "POIROT — research in motion", zh: "POIROT · 研究现场" }
      },
      img: "assets/img/proj-poirot.jpg?v=20260606-paper-covers",
      flag: { en: "HRI 2026", zh: "HRI 2026" },
      title: { en: "POIROT", zh: "POIROT 剧本杀主持机器人" },
      sub: { en: "Plot-Oriented Interactive Robot for Organized Theatrics",
             zh: "面向叙事的具身交互机器人" },
      desc: {
        en: "My signature HRI testbed: an embodied robot game-master that hosts narrative-driven, multi-party murder-mystery games at home. The study uses an unusually rich social setting to compare direct physical clue delivery with digitally mediated interaction, showing how users' prior attitudes moderate the effect of robot embodiment.",
        zh: "我的代表性 HRI 实验平台：一套能在家庭环境中主持叙事驱动、多方剧本杀游戏的具身机器人系统。研究利用高复杂度的多人社会场景，对比实体线索分发与数字媒介交互，并揭示用户既有机器人态度如何调节具身交互效果。"
      },
      tech: ["ESP32", "ROS2", "Rhino", "Python", "Swift", "Android Studio"]
    },
    {
      img: "assets/img/proj-poirot-demo-v3.webp?v=20260814-distinct-project-covers",
      flag: { en: "Playable Demo", zh: "在线可玩" },
      title: { en: "POIROT: The Final Demo", zh: "POIROT:最后一次演示" },
      sub: { en: "A playable machine-Theory-of-Mind game master", zh: "机器心智理论的可玩化演示" },
      desc: {
        en: "A browser detective game distilled from the POIROT framework: the robot game master openly maintains a live model of the player — estimated suspicion distribution, critical-evidence coverage, and stuck-detection — and deploys graded, non-spoiling hints exactly when the player's beliefs outrun their evidence. Fully client-side, zero-dependency, bilingual.",
        zh: "从 POIROT 框架提炼出的浏览器侦探游戏:机器主持人公开维护对玩家的实时模型——怀疑分布估计、关键证据覆盖率与「卡住」判定,并在玩家信念超前于证据时分级投放不剧透的提示。纯前端、零依赖、中英双语。"
      },
      links: [
        { label: { en: "Play (EN)", zh: "开始游玩 (EN)" }, url: "https://wayneusc.github.io/poirot/en.html" },
        { label: { en: "Play (中文)", zh: "开始游玩 (中文)" }, url: "https://wayneusc.github.io/poirot/" }
      ],
      tech: ["Machine ToM", "Player Modeling", "Adaptive Hinting", "JavaScript", "Narrative Design"]
    },
    {
      img: "assets/img/proj-smart-surface.jpg?v=20260602-cover",
      flag: { en: "ICHEC 2026 · Conditional acceptance", zh: "ICHEC 2026 · 有条件录用" },
      title: { en: "Smart Surface", zh: "车载智能表面系统" },
      sub: { en: "In-vehicle multimodal haptic interaction", zh: "面向智能座舱的多模态触觉交互" },
      desc: {
        en: "A collaborative project among Tsinghua Future Laboratory, CityU, and HKPC, developing and evaluating an in-vehicle smart-surface interaction system with visual, audio, surface-haptic, mid-air haptic, and gesture modalities. I contributed to evaluation planning, user-study design, and data analysis; professional-operation tests met the 75% technical requirement with 81.1% adjusted accuracy. The associated paper on a touchscreen integrating electrostatic, ultrasonic, and piezoelectric haptic feedback is conditionally accepted for the ICHEC 2026 proceedings and an oral presentation.",
        zh: "清华大学未来实验室、香港城市大学与香港生产力促进局（HKPC）的合作项目，围绕智能座舱中的视觉、音频、表面触觉、空中触觉与手势等多模态交互进行系统搭建与评估。我参与评估方案、用户实验设计与数据分析；专业操作测试达到 81.1% 调整准确率，满足 75% 技术指标要求。对应论文研究融合静电、超声与压电触觉反馈的车载触摸屏，获 ICHEC 2026 有条件录用，拟收入会议论文集并作口头报告。"
      },
      links: [{ label: { en: "ICHEC 2026", zh: "ICHEC 2026 会议主页" }, url: "https://www.ichec2026.com/" }],
      tech: ["Haptic UX", "User Study", "Data Analysis", "Python", "Smart Cockpit"]
    },
    {
      img: "assets/img/proj-bionic-haptics.jpg?v=20260606-bionic-haptics-en",
      flag: { en: "Third Prize · Haptic Competition 2026", zh: "力触觉大赛 · 三等奖（2026）" },
      title: { en: "Bio-inspired Full-dimensional Tactile Sensing", zh: "仿生全维度触觉传感系统" },
      sub: { en: "Mechanism-bionic tactile sensing for interpretable contact events",
             zh: "面向可解释接触事件的机制仿生触觉系统" },
      desc: {
        en: "A tactile-sensing system developed with Tsinghua Future Laboratory and Kaiwu Robotics. Awarded Third Prize in May 2026 in the finals of the Haptic Technology and Application Competition, part of the China (International) Sensor Innovation and Entrepreneurship Competition, Enterprise / Self-Initiated Team category (企业/自创组). The system organizes contact events through their representation, temporal process, and interaction context.",
        zh: "与清华大学未来实验室及 Kaiwu Robotics 共同开发的触觉传感系统，于 2026 年 5 月获中国（国际）传感器创新创业大赛——力触觉技术及应用大赛决赛企业／自创组三等奖。系统从表征、时间过程与交互关系组织接触事件。"
      },
      tech: ["Tactile Sensing", "Bio-inspired Design", "Calibration", "Intelligent Computing", "Rapid Prototyping"],
      links: [{ label: { en: "Poster", zh: "决赛壁报" }, url: "assets/pdf/haptic-competition-poster.pdf" }]
    },
    {
      img: "assets/img/proj-tactile-mapping.jpg?v=20260606-tactile-mapping",
      flag: { en: "Upcoming Study", zh: "即将开展" },
      title: { en: "Tactile Mapping Human Study", zh: "触觉映射人因实验" },
      sub: { en: "Mapping material properties to perceived touch",
             zh: "从材料物性到主观触觉感知的映射" },
      desc: {
        en: "An upcoming human-subject study that maps tactile material properties to perceived roughness, sliding resistance, and hardness. The protocol combines driven contact with free exploration, repeated single-dimension blocks, vibration sensing, 6D force data, dual-camera video, and iPad/Web-based trial logging to build a structured physical-to-perceptual tactile dataset.",
        zh: "一项即将开展的人因实验，旨在建立材料物性与粗糙度、滑动阻力、硬度等主观触觉感知之间的映射。实验结合带动接触与自由探索、单维度重复 block、振动传感、六维力数据、双机位录像，以及 iPad/Web 录入工具，构建结构化的物理—感知触觉数据集。"
      },
      tech: ["Tactile Sensing", "Human Study", "6D Force", "Vibration", "SwiftUI", "Data Collection"]
    },
    {
      img: "assets/img/proj-habitat-v3.webp?v=20260814-distinct-project-covers",
      flag: { en: "Interactive research platform", zh: "交互研究平台" },
      title: { en: "Smart Habitat Platform", zh: "人居环境多模态实验平台" },
      sub: { en: "A living lab for multimodal human-activity research", zh: "面向人体活动研究的多模态人居实验空间" },
      desc: {
        en: "A multimodal sensing platform for studying human activity in living spaces, combining depth, audio, mmWave, IMU, tactile and olfactory sensing with a 60 m² capacitive floor. The Habitat Studio 2.0 public explorer adds procedural PBR materials, synthetic Gaussian and point-cloud views, six camera presets and first-person navigation. Geometry is approximate; surface samples are generated from the model, with no live measurements or reference photographs included.",
        zh: "面向日常居住空间中人体活动研究的多模态传感平台，融合深度、音频、毫米波、IMU、触觉、嗅觉传感及 60㎡ 电容地板。Habitat Studio 2.0 公开演示加入程序化 PBR 材质、合成高斯与点云视图、六个预设视角及第一人称漫游。几何尺寸为近似值，表面采样由模型生成，不含实时测量或参考照片。"
      },
      tech: ["Spatial Modeling", "PBR Materials", "Synthetic Gaussians", "Interactive 3D", "WASD Walkthrough"],
      links: [
        { label: { en: "Explore SNAIL Lab", zh: "探索 SNAIL Lab" }, url: "#project-habitat" }
      ]
    },
    {
      img: "assets/img/proj-aiot.jpg?v=20260607-project-covers",
      flag: { en: "AIoT", zh: "AIoT" },
      title: { en: "AIoT Smart-Home Automation", zh: "AIoT 智能家居自动化" },
      sub: { en: "Autonomous decisions powered by multimodal LLMs", zh: "多模态大模型驱动的自主决策" },
      desc: {
        en: "A highly extensible smart-home framework driven by multimodal LLMs, using a single camera as the minimal sensing unit for unified perception and structured labeling — enabling autonomous cleaning scheduling, health reports, and item tracking.",
        zh: "以多模态大语言模型（MLLM）为核心、高扩展性的智能家居框架，以单摄像头作为最小感知单元，实现统一感知与结构化标注，支持清洁调度、健康报告、物品追踪等自主决策。"
      },
      tech: ["MLLM", "Computer Vision", "Home Automation"]
    },
    {
      img: "assets/img/proj-roboleague.jpg?v=20260607-project-covers",
      flag: { en: "Swarm", zh: "集群机器人" },
      title: { en: "RoboLeague", zh: "RoboLeague 集群定位" },
      sub: { en: "Swarm localization & physical intelligence", zh: "集群定位与物理智能" },
      desc: {
        en: "Efficient spatial localization and coordination for robot swarms, combining GIS principles with TRACLUS trajectory clustering and simulated-annealing optimization.",
        zh: "面向集群机器人的高效空间定位与协调，结合 GIS 理念、TRACLUS 轨迹聚类与模拟退火优化方法实现物理智能协同。"
      },
      tech: ["TRACLUS", "Simulated Annealing", "GIS", "MATLAB"]
    },
    {
      img: "assets/img/proj-shakesort-v3.webp?v=20260814-distinct-project-covers",
      flag: { en: "Tactile", zh: "触觉感知" },
      title: { en: "ShakeSort", zh: "ShakeSort" },
      sub: { en: "Haptic object identification by active shaking", zh: "基于主动摇晃与振动触觉的物体识别" },
      desc: {
        en: "A dynamic tactile-sensing system implemented across OpenArm and UR5 platforms that identifies hidden contents in sealed blind boxes by actively shaking them and reading high-bandwidth vibration cues. The project treats touch as a temporal signal, showing how robots can infer invisible physical properties when vision is unavailable or unreliable.",
        zh: "在 OpenArm 与 UR5 机械臂平台上实现的动态触觉感知系统，通过主动摇晃密封盲盒并读取高带宽振动信号，识别其中隐藏物体。项目将触觉视为时序信号，展示机器人如何在视觉不可用或不可靠时推断不可见的物理属性。"
      },
      tech: ["OpenArm", "UR5", "Tactile Sensing", "Vibration", "ML Classification"]
    },
    {
      img: "assets/img/proj-sofa-v2.webp?v=20260814-bright-sofa-cover",
      flag: { en: "Affective", zh: "情感计算" },
      title: { en: "Smart Sofa Sensing", zh: "智能沙发姿态检测" },
      sub: { en: "Posture & affect from a pressure array", zh: "基于压力阵列的姿态与情感感知" },
      desc: {
        en: "A wireless seating-pressure system (flexible sensor array + ESP32) that classifies occupancy, position, and posture via machine learning, with companion Web and iOS visualization apps — extended toward affective-state inference.",
        zh: "由柔性压力传感器阵列与 ESP32 构成的无线坐姿感知系统，运用机器学习识别人员数量、位置与姿态，并配套 Web 与 iOS 端可视化应用，进一步拓展到情感状态推断。"
      },
      tech: ["ESP32", "Pressure Array", "Web", "iOS", "ML"]
    },
    {
      video: {
        src: "assets/video/lumie-prototype-film-en.mp4",
        poster: "assets/img/lumie-film-poster.jpg",
        duration: "0:57",
        title: { en: "Lumie — an expressive desk-lamp robot", zh: "灯仔 Lumie · 表达性交互台灯机器人" },
        label: { en: "Lumie / PROTOTYPE DEMO", zh: "Lumie / 原型演示" },
        kicker: { en: "Lumie / Prototype demonstration", zh: "Lumie / 原型演示" },
        summary: { en: "A closer look at Lumie, a five-degree-of-freedom embodied AI desk-lamp prototype. Real prototype footage with synthetic English narration.", zh: "近距离了解五自由度具身智能台灯「灯仔 Lumie」。视频采用真实原型实拍画面，配以英文合成旁白。" },
        captionNote: { en: "English narration & embedded English captions", zh: "英文旁白 · 内嵌英文字幕" }
      },
      img: "assets/img/proj-lumie.jpg?v=20260923-lumie",
      flag: { en: "Prototype · Ongoing (2026)", zh: "当前原型 · 持续开发（2026）" },
      title: { en: "Lumie", zh: "灯仔 Lumie" },
      sub: { en: "A five-DoF embodied AI desk lamp for predictive multimodal interaction",
             zh: "面向预测式多模态交互的五自由度桌面具身智能台灯" },
      desc: {
        en: "Designed for reading, study, and everyday desktop use, Lumie combines head-mounted vision, adjustable RGB lighting, voice input, a speaker, and Raspberry Pi 4. Its prototype stack uses incremental intent prediction and hierarchical behavior control to coordinate speech, light, and safety-bounded motion. A companion SwiftUI prototype explores study dashboards and AI-assisted family feedback; long-term memory-driven personalization remains in development.",
        zh: "面向阅读、学习与日常桌面场景，灯仔集成灯头视觉、可调 RGB 照明、语音输入、扬声器与 Raspberry Pi 4。原型软件栈通过增量式意图预测与分层行为控制，协同语音、灯光和安全限位内的机械动作；配套 SwiftUI 原型探索学习仪表盘与 AI 辅助家庭反馈，而长期记忆驱动的个性化仍在持续开发。"
      },
      tech: ["Embodied AI", "HRI", "Raspberry Pi 4", "Python", "SwiftUI"]
    }
  ],

  experience: {
    work: [
      { when: { en: "2026.06 – Present", zh: "2026.06 – 至今" }, what: { en: "Co-founder", zh: "联合创始人" },
        where: { en: "Kaiwu Robotics<br>Company founded June 17, 2026", zh: "北京清工开物科技有限公司（Kaiwu Robotics）<br>公司成立于 2026 年 6 月 17 日" } },
      { when: "2023 – Present", what: { en: "R&D Engineer", zh: "研发工程师" },
        where: { en: "The Future Laboratory, Tsinghua University", zh: "清华大学 未来实验室" } },
      { when: "2022 – 2023", what: { en: "Researcher", zh: "研究员" },
        where: { en: "New Jersey Institute of Technology", zh: "新泽西理工学院（NJIT）" } },
      { when: "2019.10 – 2021.05", what: { en: "Volunteer Researcher", zh: "志愿研究员" },
        where: { en: "USC Interaction Lab", zh: "南加州大学 交互实验室" } }
    ],
    education: [
      { when: { en: "May 2021", zh: "2021 年 5 月" }, what: { en: "Master of Science in Computer Science", zh: "理学硕士（计算机科学）" },
        where: { en: "University of Southern California", zh: "南加州大学（USC）" } },
      { when: { en: "May 2018", zh: "2018 年 5 月" }, what: { en: "Master of Science in Chemical Engineering", zh: "理学硕士（化学工程）" },
        where: { en: "University of Southern California", zh: "南加州大学（USC）" } },
      { when: { en: "Jun 2015", zh: "2015 年 6 月" }, what: { en: "Bachelor’s degree in Chemical Engineering and Technology", zh: "学士（化学工程与工艺）" },
        where: { en: "Nanjing Tech University, College of Pujiang", zh: "南京工业大学浦江学院" } }
    ]
  },

  outreach: {
    img: "assets/img/phoenician-channel-poster.jpg?v=20261115-channel-film",
    video: {
      src: "assets/video/phoenician-channel-film.mp4",
      poster: "assets/img/phoenician-channel-poster.jpg?v=20261115-channel-film",
      duration: "0:32",
      title: { en: "A harbor for ideas", zh: "让思想在此相遇" },
      label: { en: "PHOENICIAN 23 / CHANNEL FILM", zh: "腓尼基城邦 23 号 / 频道短片" },
      kicker: { en: "Phoenician City-State No. 23 / Channel introduction", zh: "腓尼基城邦 23 号 / 频道介绍" },
      summary: { en: "A short introduction to my bilingual channel: listening to, selecting and translating ideas across technology, finance and culture. Illustrated with AI-generated scenes, synthetic English narration and an original instrumental score.", zh: "一段关于聆听、精选与转译的频道介绍，让科技、金融与文化中的思想跨越语言相遇。短片采用 AI 生成场景、英文合成旁白与原创器乐配乐。" },
      captionNote: { en: "English narration · Chinese captions · Bilingual graphics", zh: "英文旁白 · 中文字幕 · 双语视觉编排" }
    },
    kicker: { en: "Bilingual Knowledge Channel · Bilibili", zh: "中英双语知识频道 · 哔哩哔哩" },
    title: { en: "Phoenician City-State No. 23", zh: "腓尼基城邦 23 号" },
    tagline: { en: "Making global ideas accessible across language and culture.",
               zh: "让全球的思想跨越语言与文化的边界。" },
    stats: [
      { num: { en: "32K+", zh: "3.2万+" }, lab: { en: "Followers", zh: "粉丝" } },
      { num: { en: "34K+", zh: "3.4万+" }, lab: { en: "Likes", zh: "获赞" } },
      { num: { en: "~850K", zh: "约85万" }, lab: { en: "Views", zh: "播放量" } }
    ],
    topics: { en: "A bilingual media initiative translating global insights for Chinese audiences — across technology, finance, culture, and psychology.",
              zh: "一档面向中文观众的双语知识节目，内容覆盖科技、金融、文化与心理学等领域，将全球洞见带给本地受众。" }
  },

  awards: [
    { ic: "🏅", ti: { en: "Third Prize — Haptic Technology and Application Competition", zh: "力触觉技术及应用大赛 决赛三等奖" },
      de: { en: "May 2026 · Finals, Enterprise / Self-Initiated Team category (企业/自创组), China (International) Sensor Innovation and Entrepreneurship Competition. Awarded to Tsinghua University for the Bio-inspired Full-dimensional Tactile Sensing System.", zh: "2026 年 5 月 · 中国（国际）传感器创新创业大赛——力触觉技术及应用大赛决赛，企业／自创组。获奖单位：清华大学；项目：仿生全维度触觉传感系统。" } },
    { ic: "🏆", ti: { en: "1st Place — Machine Learning Project Competition", zh: "机器学习项目竞赛 一等奖" },
      de: { en: "", zh: "" } },
    { ic: "🎤", ti: { en: "Invited Talk", zh: "受邀演讲" },
      de: { en: "“The Intelligent Era: Applying to & Building a Career from U.S. Robotics Graduate Programs.”",
            zh: "《智能时代：美国机器人研究生项目申请及就业攻略》。" } }
  ]
};

/* Presentation copy for the September 2026 redesign. Original records remain above. */
SITE.design = {
  headline: { en: 'From physical signals<br>to <em>embodied intelligence.</em>', zh: '从物理信号，<br>到<em>具身智能。</em>' },
  lead: { en: 'I build tactile and interactive robotic systems, connecting sensing hardware, multimodal learning, and human studies to explore how robots understand the world and the people in it.', zh: '我构建触觉感知与交互机器人系统，将传感硬件、多模态学习与人因实验连接起来，探索机器人如何理解物理世界，以及身处其中的人。' },
  researchNote: { en: 'Dynamic touch. Adaptive robots. Human-centered interaction.', zh: '动态触觉 · 自适应机器人 · 以人为中心的交互' },
  lanes: [
    { label: { en: '01 / Sense', zh: '01 / 感知' }, title: { en: 'Read the world through touch', zh: '通过触觉，读取物理世界' }, desc: { en: 'Vibration, force, and contact dynamics as temporal signals for understanding hidden material and object properties.', zh: '将振动、力和接触动态视为时序信号，理解材料与物体中不可见的物理属性。' }, evidence: { en: 'ShakeSort & bio-inspired sensing', zh: 'ShakeSort 与仿生触觉感知' }, target: 'project-shakesort' },
    { label: { en: '02 / Interact', zh: '02 / 交互' }, title: { en: 'Bring robots into social life', zh: '让机器人参与社会交互' }, desc: { en: 'Embodied systems for multi-party interaction, with human studies examining experience, attitudes, and adaptive behavior.', zh: '构建面向多人交互的具身系统，通过人因实验研究交互体验、用户态度与自适应行为。' }, evidence: { en: 'POIROT · HRI 2026', zh: 'POIROT · HRI 2026' }, target: 'project-poirot' },
    { label: { en: '03 / Integrate', zh: '03 / 融合' }, title: { en: 'Connect signals to systems', zh: '从多模态信号走向完整系统' }, desc: { en: 'Multimodal sensing and learning in everyday spaces, connecting physical prototypes, software, and human-centered evaluation.', zh: '在日常空间中融合多模态传感与学习，将物理原型、软件系统和以人为中心的评估连接起来。' }, evidence: { en: 'Lumie · Embodied study companion', zh: '灯仔 Lumie · 具身学习陪伴' }, target: 'project-lumie' }
  ],
  background: { en: 'My training in Chemical Engineering and Computer Science gives me a way to connect materials, sensors, algorithms, and complete robotic systems. I work across hardware prototyping, software development, and human-centered evaluation.', zh: '化学工程与计算机科学的交叉训练，让我能够连接材料、传感器、算法与完整的机器人系统。我的工作横跨硬件原型、软件开发以及以人为中心的评估。' },
  contact: { en: 'Let’s talk about embodied intelligence.', zh: '一起探索具身智能。' },
  contactText: { en: 'I welcome conversations about doctoral research and collaborations in tactile sensing, human–robot interaction, and multimodal embodied intelligence.', zh: '欢迎交流动态触觉感知、人机交互与多模态具身智能方向的博士研究机会和科研合作。' }
};
// Stable anchors and topical highlights; original project records remain accessible.
['poirot','poirot-demo','smart-surface','bionic-haptics','tactile-mapping','habitat','aiot','roboleague','shakesort','sofa','lumie'].forEach(function(id, i) { SITE.projects[i].id = id; });
SITE.projects[0].links = [
  {label:{en:'Read paper',zh:'阅读论文'},url:'https://doi.org/10.1145/3757279.3788663'},
  {label:{en:'arXiv',zh:'arXiv'},url:'https://arxiv.org/abs/2603.08136'},
  {label:{en:'Play the demo',zh:'体验互动演示'},url:'poirot/'}
];
SITE.projects[0].summary = { en: 'An embodied robot game master for multi-party narrative games. Our study compares tangible clue delivery with digitally mediated interaction and examines how prior attitudes toward robots moderate the experience.', zh: '面向多人叙事游戏的具身机器人主持人。研究比较实体线索分发与数字媒介交互，并考察用户既有机器人态度对交互体验的调节作用。' };
SITE.projects[0].displayFlag = { en: 'First-author paper · HRI 2026', zh: '第一作者论文 · HRI 2026' };
SITE.projects[8].summary = { en: 'What can a robot learn by shaking a sealed box? Active shaking and high-bandwidth vibration sensing help identify hidden contents on OpenArm and UR5 platforms.', zh: '摇晃一个密封盒子，机器人能感知到什么？通过主动摇晃与高带宽振动传感，在 OpenArm 和 UR5 平台上识别盒中隐藏的物体。' };
SITE.projects[3].summary = { en: 'A tactile system developed with Tsinghua Future Laboratory and Kaiwu Robotics, organizing contact events through their representation, temporal process, and interaction context. Third Prize, 2026 Haptic Technology and Application Competition finals, Enterprise / Self-Initiated Team category (企业/自创组).', zh: '与清华大学未来实验室及 Kaiwu Robotics 共同开发的触觉系统，从表征、时间过程与交互关系组织接触事件。获 2026 年力触觉技术及应用大赛决赛企业／自创组三等奖。' };
SITE.projects[5].summary = { en: 'Step inside SNAIL Lab with Habitat Studio 2.0: explore procedural materials, synthetic surface representations and a first-person walkthrough of the living lab.', zh: '通过 Habitat Studio 2.0 走进 SNAIL Lab：探索程序化材质、合成表面表示，并在实验室空间中自由漫游。' };
SITE.projects[5].displayFlag = { en: 'SNAIL Lab · Habitat Studio 2.0', zh: 'SNAIL Lab · Habitat Studio 2.0' };
SITE.projects[1].sub = { en: 'An interactive player-modeling demonstration', zh: '玩家建模的交互演示' };
SITE.projects[4].flag = { en: 'Planned study', zh: '研究计划' };
SITE.projects[10].summary = { en: 'A five-DoF embodied AI lamp that coordinates head-mounted vision, voice, RGB light, and safety-bounded motion through incremental intent prediction and hierarchical control.', zh: '一款五自由度具身智能台灯，通过增量式意图预测与分层控制，协同灯头视觉、语音、RGB 灯光和安全限位内的机械动作。' };
SITE.publications.forEach(function(p) { p.selected = ['ICHEC 2026','HRI 2026','IEEE CoG 2026','IUI Companion 2026'].indexOf(p.venueShort) !== -1; });
SITE.ui.nav = [
  {id:'research',en:'Research',zh:'研究'}, {id:'projects',en:'Selected work',zh:'代表作'},
  {id:'publications',en:'Publications',zh:'论文'}, {id:'experience',en:'About',zh:'经历'},
  {id:'contact',en:'Contact',zh:'联系'}
];

// Ongoing exploration is presented separately from completed studies.
SITE.projects.push({
  id: 'physical-properties',
  ongoing: true,
  img: 'assets/img/proj-physical-properties.svg?v=20260925-research',
  flag: { en: 'Ongoing research & development', zh: '进行中的研究与开发' },
  title: { en: 'Physical-property Intelligence', zh: '物性智能探索' },
  sub: { en: 'From material behavior to machine understanding', zh: '从材料与物体的行为，到机器的理解' },
  desc: {
    en: 'I am exploring how machines can understand the physical properties of materials and objects through interaction. Alongside this work, I am developing software tools for embodied systems, connecting my background in chemical engineering, sensing, and robotics.',
    zh: '我正在探索机器如何通过交互理解材料与物体的物理属性，同时开展面向具身系统的软件工具开发，将化学工程、传感与机器人研究的经验连接起来。'
  },
  imageAlt: { en: 'Concept illustration of a metallic sphere, a deformable surface, and concentric contact patterns.', zh: '概念插画：金属球体、可变形表面与同心接触纹理。' },
  tech: ['Physical Properties', 'Embodied Systems', 'Research Software']
});

// A high-level public preview; detailed research materials are not distributed here.
SITE.projects.push({
  id: 'clsl',
  video: {
    src: 'assets/video/clsl-concept-film-en.mp4',
    poster: 'assets/img/clsl-film-poster.jpg',
    duration: '0:33',
    title: { en: 'CLSL — closed-loop state legibility', zh: 'CLSL · 闭环状态可读性' },
    label: { en: 'CLSL / CONCEPT FILM', zh: 'CLSL / 概念短片' },
    kicker: { en: 'CLSL / Concept film', zh: 'CLSL / 概念短片' },
    summary: { en: 'A conceptual introduction to making robot state easier to understand during interaction. AI-generated visualization and synthetic narration illustrate this ongoing research direction; not footage of a tested robot or a human study.', zh: '以概念影像介绍如何让交互中的机器人状态更易理解。AI 生成的画面与合成旁白用于呈现这一在研方向，非机器人测试或真人实验的实拍记录。' },
    captionNote: { en: 'English narration & embedded English captions', zh: '英文旁白 · 内嵌英文字幕' }
  },
  ongoing: true,
  img: 'assets/img/proj-clsl-concept.jpg?v=20261028',
  flag: { en: 'Ongoing research', zh: '进行中的研究' },
  title: { en: 'Closed-Loop State Legibility (CLSL)', zh: '闭环状态可读性（CLSL）' },
  sub: { en: 'Making robot state understandable in interaction', zh: '让交互中的机器人状态更易理解' },
  desc: {
    en: 'I am exploring how people understand a robot’s state during interaction, and how robot behavior can make that state easier to interpret. This ongoing project connects human–robot interaction with expressive interface design, with an emphasis on clarity and appropriate trust.',
    zh: '我正在探索人在交互中如何理解机器人的状态，以及机器人如何通过自身行为让这些状态更易被理解。这项持续研究连接人机交互与表达性交互设计，关注清晰沟通与恰当信任。'
  },
  imageAlt: { en: 'AI-generated conceptual artwork: a ceramic robotic face and its reflection in translucent glass, connected by a fine metal arc. Not a research prototype.', zh: 'AI 生成的概念视觉：陶瓷机器人面孔与半透明玻璃中的映像，由细金属弧线相连；非研究原型实拍。' },
  tech: ['Human–Robot Interaction', 'State Legibility', 'Expressive Interfaces']
});
SITE.projects.find(function(p) { return p.id === 'clsl'; }).summary = SITE.projects.find(function(p) { return p.id === 'clsl'; }).desc;

// Software research prototype; simulation evidence is distinct from human evaluation.
SITE.projects.push({
  id: 'hostos',
  video: {
    src: 'assets/video/hostos-concept-film-en.mp4',
    poster: 'assets/img/hostos-film-poster.jpg',
    duration: '0:31',
    title: { en: 'HostOS — interactive narrative agents', zh: 'HostOS · 交互叙事智能体' },
    label: { en: 'HostOS / CONCEPT FILM', zh: 'HostOS / 概念短片' },
    kicker: { en: 'HostOS / Concept film', zh: 'HostOS / 概念短片' },
    summary: { en: 'An illustrated introduction to narrative direction, guest-scoped memory and human control in HostOS. AI-generated concept footage and synthetic narration; not footage of a deployed system or a human study.', zh: '以概念影像介绍 HostOS 的叙事调度、访客独立记忆与人为控制。画面由 AI 生成并配以合成旁白，非已部署系统或真人实验的实拍记录。' },
    captionNote: { en: 'English narration & embedded English captions', zh: '英文旁白 · 内嵌英文字幕' }
  },
  ongoing: true,
  img: 'assets/img/proj-hostos-concept.jpg?v=20261111',
  flag: { en: 'Software prototype · Ongoing research', zh: '软件原型 · 进行中的研究' },
  title: { en: 'HostOS: Interactive Narrative Agents', zh: 'HostOS：交互叙事智能体' },
  sub: { en: 'Narrative direction, memory & interaction boundaries', zh: '叙事调度、角色记忆与交互边界' },
  desc: {
    en: 'A software research prototype for AI characters in interactive drama, combining narrative direction, guest-scoped memory and action review. I explore how authored stories can respond to guest choices while respecting privacy and interaction boundaries. Current evaluation uses scripted-agent simulations; human experience and physical deployment remain unvalidated.',
    zh: '面向交互戏剧中 AI 角色的软件研究原型，整合叙事调度、按访客隔离的记忆与动作审查。我探索预设故事如何响应访客选择，同时兼顾隐私与交互边界。目前的评估基于脚本智能体仿真，尚未验证真人体验或实体部署效果。'
  },
  imageAlt: { en: 'AI-generated conceptual theater maquette with abstract performers, curved partitions and branching story paths; not a deployed system.', zh: 'AI 生成的概念舞台模型：抽象角色、曲面隔断与分岔叙事路径；非已部署系统。' },
  tech: ['Interactive Narrative', 'AI Agents', 'Simulation', 'Python']
});
SITE.projects.find(function(p) { return p.id === 'hostos'; }).summary = SITE.projects.find(function(p) { return p.id === 'hostos'; }).desc;

// Earlier methodological work follows the current research projects.
SITE.projects.push({
  id: 'tep',
  monitor: true,
  img: 'assets/img/proj-tep-ccca.svg?v=20260925-copy',
  flag: { en: 'Statistical learning · Process systems', zh: '统计学习 · 过程系统' },
  title: { en: 'Quality-aware Process Monitoring', zh: '质量相关过程监测' },
  sub: { en: 'CCA & concurrent CCA on the Tennessee Eastman benchmark', zh: '田纳西–伊士曼过程中的 CCA 与并发 CCA' },
  desc: {
    en: 'Applied CCA and concurrent CCA to the Tennessee Eastman benchmark to examine how process disturbances relate to product quality. Explore monitoring traces and compare regularization settings in an interactive demonstration.',
    zh: '将 CCA 与并发 CCA 用于田纳西–伊士曼过程基准，分析过程扰动与产品质量的关联。通过交互演示查看监测曲线，比较不同正则化设定下的模型表现。'
  },
  links: [{ label: { en: 'Project report (PDF)', zh: '项目报告（PDF）' }, url: 'assets/pdf/tep-che599-group7-2017.pdf' }],
  tech: ['Statistical Learning', 'CCA / CCCA', 'Process Monitoring', 'MATLAB']
});
