/* Public research highlights shared by the homepage and printable profile. */
(function (site) {
  'use strict';
  if (!site) return;
  function bilingual(en, zh) { return {en: en, zh: zh}; }
  function resource(en, zh, url) { return {label: bilingual(en, zh), url: url}; }
  function project(id) { return site.projects.find(function(p) { return p.id === id; }); }
  function paper(venue) { return site.publications.find(function(p) { return p.venueShort === venue; }); }

  site.profile.info.email = 'waynechenrobot@gmail.com';
  site.featuredResearch = ['poirot', 'shakesort', 'clsl', 'lumie'];
  site.ui.sec.projects = bilingual('Selected research', '代表性研究');
  site.ui.nav = site.ui.nav.filter(function(item) { return item.id !== 'research'; });
  Object.assign(site.ui.nav.find(function(item) { return item.id === 'projects'; }), site.ui.sec.projects);
  site.design.headline = bilingual('Human–robot interaction and active perception', '人机交互与主动感知');
  site.design.lead = bilingual(
    'I study how robots infer hidden object properties through physical interaction and how people interpret robot behavior. My current work asks when a robot should clarify its task state to a human partner.',
    '我研究机器人如何通过物理交互感知物体的隐藏属性，以及人如何理解机器人的行为。我目前关注机器人何时应主动向人说明自己的任务状态。');
  site.profile.role = bilingual(
    'Research Assistant · SNAIL Lab, The Future Laboratory, Tsinghua University (Nov 2026)',
    '研究助理 · 清华大学未来实验室 SNAIL Lab（2026 年 11 月）');
  site.design.background = bilingual(
    'My path from chemical engineering to robotics took me to the USC Interaction Lab, where I worked on social robot gaze, and to Tsinghua’s SNAIL Lab, where I studied how groups play with robots.',
    '从化学工程转向机器人研究后，我在南加州大学交互实验室研究社交机器人的视线控制，随后在清华大学 SNAIL Lab 研究多人游戏中玩家与机器人的互动。');
  site.ui.workTitle = bilingual('Research and industry experience', '研究与业界经历');
  site.experience.work = [
    {when: bilingual('Oct 2023 – present (as of Nov 2026)', '2023 年 10 月起（截至 2026 年 11 月）'),
     what: bilingual('Research Assistant', '研究助理'),
     where: bilingual('SNAIL Lab, The Future Laboratory, Tsinghua University<br>Supervisor: Xinyi Fu',
                      '清华大学未来实验室 SNAIL Lab<br>导师：Xinyi Fu')},
    {when: bilingual('Jun 2026 – present', '2026 年 6 月至今'),
     what: bilingual('Co-founder · Algorithms and simulation', '联合创始人 · 算法与仿真'),
     where: bilingual('Kaiwu Robotics<br>Developed WuSyn to reconstruct indoor scenes from single-camera video and link objects to evidence about their physical properties for robot planning.',
                      'Kaiwu Robotics<br>开发 WuSyn，从单目视频重建室内场景，将物体及其物理属性的证据关联起来，用于机器人任务规划。')},
    {when: bilingual('Aug 2022 – May 2023', '2022 年 8 月至 2023 年 5 月'),
     what: bilingual('Research Assistant', '研究助理'),
     where: bilingual('New Jersey Institute of Technology · Lab director: Cong Wang<br>Implemented TRACLUS to segment motion trajectories, cluster similar path segments and filter noise.',
                      '新泽西理工学院 · 实验室负责人：Cong Wang<br>实现 TRACLUS 轨迹聚类算法，将运动路径分段、聚类相似片段并滤除噪声。')},
    {when: bilingual('Oct 2019 – May 2021', '2019 年 10 月至 2021 年 5 月'),
     what: bilingual('Volunteer Researcher', '志愿研究员'),
     where: bilingual('Interaction Lab, University of Southern California · Lab director: Maja Matarić<br>Implemented real-time face tracking and gaze control for a social robot in group interactions.',
                      '南加州大学交互实验室 · 实验室负责人：Maja Matarić<br>为多人交互场景中的社交机器人实现实时人脸跟踪和视线控制。')}
  ];
  var undergraduate = site.experience.education.find(function(row) { return row.where.en === 'Nanjing Tech University'; });
  undergraduate.where = bilingual('Nanjing Tech University, College of Pujiang', '南京工业大学浦江学院');
  undergraduate.what = bilingual('Bachelor’s degree, Chemical Engineering and Technology', '化学工程与工艺，学士');
  undergraduate.when = bilingual('Jun 2015', '2015 年 6 月');

  var materials = resource('Code and study materials', '代码与实验材料', 'https://github.com/WayneUSC/poirot-hri2026');
  var poirot = project('poirot');
  poirot.displayFlag = bilingual('HRI 2026 · First-author full paper, oral presentation', 'HRI 2026 · 第一作者长文，口头报告');
  poirot.summary = bilingual(
    'I led the design of a tabletop robot that an operator controlled to hand out clue cards in six-player mystery games. I compared robot-delivered cards with tablet clues in 12 sessions and analyzed complete questionnaires from 67 of 72 players. Across those sessions, delivery mode had no significant overall effect on the three experience measures. Players with more negative prior attitudes toward robots reported lower narrative immersion with robot-delivered cards.',
    '我牵头设计了一款桌面机器人，由操作员控制它在六人推理游戏中发放线索卡。我在 12 场实验中比较机器人发卡与平板呈现线索两种方式，并分析了 72 名玩家中 67 人的完整问卷。两种方式在三项体验指标上的总体差异未达显著。原本对机器人持较负面态度的玩家，在机器人递出实体卡时报告了较低的叙事沉浸感。');
  poirot.links = [
    resource('Paper', '论文', 'https://doi.org/10.1145/3757279.3788663'), materials,
    resource('arXiv', 'arXiv', 'https://arxiv.org/abs/2603.08136'),
    resource('Companion browser game', '衍生网页游戏', 'poirot/')
  ];
  var shakesort = project('shakesort');
  shakesort.flag = bilingual('ICRA 2027 · First author, under review', 'ICRA 2027 · 第一作者，在审');
  shakesort.sub = bilingual('Sensing the contents of sealed boxes by shaking', '通过摇晃判断密封盒中的内容');
  shakesort.summary = bilingual(
    'I designed a UR5 study comparing pressure, vibration, sound and wrist force/torque across 20 boxes and four sessions. I tested on unseen boxes and sessions and checked whether recording order could predict the labels. With the same random forest settings, sound and pressure reached 90.8% and 87.5% balanced accuracy on four-class recognition. For pure liquids versus solid–liquid mixtures, pressure reached 97.9% and sound 79.4%.',
    '我用 UR5 机械臂设计了摇晃实验，在四场采集中比较 20 个盒子的压力、振动、声音和腕部力／力矩信号。我在训练时未见的盒子与采集场次上测试，并检查模型是否利用录制顺序预测标签。在相同的随机森林参数下，四分类时声音与压力的平衡准确率分别为 90.8% 和 87.5%。区分纯液体与固液混合物时，压力为 97.9%，声音为 79.4%。');
  shakesort.desc = shakesort.summary;
  shakesort.tech = ['UR5', 'Active perception', 'Multimodal sensing'];
  shakesort.links = [resource('Model evaluation toolkit', '模型评估工具', 'https://github.com/WayneUSC/shortcut-audit')];
  site.manuscripts = [{
    title: bilingual('ShakeSort: Task-Dependent Sensing Pathways for Hidden Content Perception by Robotic Shaking',
                     'ShakeSort：机器人通过摇晃感知隐藏内容时，不同任务所依赖的传感信号'),
    authors: 'Wen Chen, Junjie Yi, Tong Sun, Liwen He, Feilong Li, Rongxi Chen, Zihao Zhou, Xinyi Fu, Jiale Gong',
    venue: bilingual('Under review at the IEEE International Conference on Robotics and Automation (ICRA 2027).',
                     '已投稿 IEEE 机器人与自动化国际会议（ICRA 2027），目前在审。')
  }];
  var legibility = project('clsl');
  legibility.title = bilingual('Making a robot’s task state legible to people', '让人理解机器人的任务状态');
  legibility.flag = bilingual('Study in development', '研究进行中');
  legibility.sub = bilingual('When should a robot explain what it is doing?', '机器人应在何时解释自己正在做什么？');
  legibility.summary = bilingual(
    'I built a Bayesian model that estimates how a person interprets a robot’s task state and decides when the robot should clarify it. I implemented a simulation and a five-state browser experiment in jsPsych for a planned study of how accurately and confidently people recognize those states.',
    '我建立了一个贝叶斯模型，用来估计人对机器人任务状态的理解，据此决定机器人何时应主动说明其状态。我已搭建仿真环境，并用 jsPsych 实现了包含五种任务状态的浏览器实验，计划检验参与者识别状态的准确度和信心。');
  legibility.desc = legibility.summary;
  var lumie = project('lumie');
  lumie.summary = bilingual(
    'I led the interaction software development for a desk lamp with five degrees of freedom. It predicts intent as a person speaks and coordinates voice, lighting and motion when the person interrupts.',
    '我负责五自由度台灯 Lumie 的交互软件，在用户说话时逐步预测其意图，并在用户打断时协调台灯的语音、灯光与动作。');
  var habitat = project('habitat');
  habitat.summary = bilingual(
    'I led a 20-participant smart-home study with Xiaomi on occupant identification and activity recognition. I used two shared events to synchronize recordings from independently clocked cameras, microphones, millimeter-wave radar and inertial sensors.',
    '我牵头开展了与小米合作的智能家居研究，邀请 20 名参与者，研究住户身份与活动识别。我利用两个共同事件，对齐使用独立时钟的摄像头、麦克风、毫米波雷达和惯性传感器的记录。');
  habitat.desc = habitat.summary;
  habitat.links = [resource('Synchronization toolkit', '多设备同步工具', 'https://github.com/WayneUSC/anchorsync')];
  project('roboleague').title = bilingual('Swarm Robot Localization', '集群机器人定位仿真');
  project('roboleague').sub = bilingual('Estimating robot positions using reference robots', '通过参考机器人估计集群位置');
  project('roboleague').desc = bilingual('I simulated how a swarm could estimate robot positions using a few reference robots, hop counts and simulated annealing.', '我通过仿真研究集群定位，使用少量参考机器人、跳数和模拟退火估计其他机器人的位置。');
  project('roboleague').tech = ['MATLAB', 'Swarm localization', 'Simulated annealing'];

  var program = resource('Program · p. 13', '会议手册 · 第 13 页', 'https://www.ichec2026.com/downloads/program/ICHEC%202026%20Program%20Book.pdf#page=13');
  var ichec = paper('ICHEC 2026');
  ichec.tag = bilingual('Full paper', '会议长文');
  ichec.venue = bilingual('International Conference on Human-Engaged Computing, 2026. Full paper.', '2026 年国际人本计算会议（ICHEC），长文。');
  ichec.links = [program, resource('Project', '项目', '#project-smart-surface')];
  var surface = project('smart-surface');
  surface.flag = bilingual('ICHEC 2026 · Full paper', 'ICHEC 2026 · 长文');
  surface.desc = bilingual(
    'I designed study protocols and analyzed how people used an automotive touchscreen with electrostatic, ultrasonic and piezoelectric haptic feedback. We conducted this work with City University of Hong Kong and the Hong Kong Productivity Council.',
    '我设计了实验方案，分析了人们使用车载触摸屏上静电、超声和压电触觉反馈时的交互数据。研究与香港城市大学及香港生产力促进局合作完成。');
  surface.links = [program];
  var cog = paper('IEEE CoG 2026');
  cog.links.unshift(resource('DOI', 'DOI', 'https://doi.org/10.1109/CoG67430.2026.11778887'));
  paper('HRI 2026').links.push(materials);
  var geography = paper('热带地理');
  geography.title.en = 'The Impact of the COVID-19 Epidemic on the Structural Resilience of Urban and Town Population Flow Networks: An Empirical Study of the Nanjing Metropolitan Area with Urbanization';
  geography.authors = 'Zherui Li, Feng Zhen, Wen Chen';
  geography.venue = bilingual('Tropical Geography, 44(11), 1990–2000, 2024. In Chinese.', '《热带地理》，44(11)，1990–2000，2024。');
  var rsc = paper('RSC Adv.');
  rsc.authors = 'Xiang Zhang, Zhongqiu Bao, Xiyun Tao, Hongxia Sun, Wen Chen, Xingfu Zhou';
  rsc.title.en = 'Sn-doped TiO₂ nanorod arrays and application in perovskite solar cells';
  rsc.venue = bilingual('RSC Advances, 4, 64001–64005, 2014.', 'RSC Advances，4，64001–64005，2014。');

  site.news = site.news.filter(function(item) {
    var octoberSurfaceUpdate = item.when === '2026.10' && item.en.includes('Smart Surface');
    return !octoberSurfaceUpdate && !item.en.includes('POIROT</b> accepted') && !item.en.includes('which I co-founded');
  });
  site.news.unshift(Object.assign({when:'2026.11'}, bilingual('The ICHEC 2026 program lists our automotive touchscreen study in its full-paper session.', '车载触摸屏研究列入 ICHEC 2026 长文场次。')));
  site.service = [
    {ti: bilingual('Peer review', '同行评审'),
     de: bilingual('ACM/IEEE HRI 2027, ACM CHI 2026, ACM CSCW 2025 and ICHEC 2025.',
                   'ACM/IEEE HRI 2027、ACM CHI 2026、ACM CSCW 2025、ICHEC 2025。')},
    {ti: bilingual('Teaching assistant · Affective Computing', '情感计算课程助教'),
     de: bilingual('Tsinghua University, Spring 2025. I redesigned statistics seminars for students in design and the humanities and supervised course projects.',
                   '清华大学，2025 年春季。我为设计与人文学科学生重新设计统计学研讨课，并指导课程项目。')},
    {ti: bilingual('Undergraduate research mentoring', '本科生科研指导'),
     de: bilingual('Mentored a student working on psychology and human factors through Tsinghua’s Student Research Training program.',
                   '在清华大学学生研究训练计划（SRT）中，指导一名本科生开展心理学与人因研究。')},
    {ti: bilingual('Team captain · Power Future, RoboLeague', 'Power Future 人形机器人足球队队长'),
     de: bilingual('RoboLeague 2026. I coordinated hardware and algorithms groups and traced communication delays to ROS 2 nodes.',
                   'RoboLeague 2026。我协调硬件与算法团队，将通信延迟定位到 ROS 2 节点。')}
  ];
  site.ui.sec.awards = bilingual('Patent and awards', '专利与奖项');
  site.awards = site.awards.filter(function(item) { return item.ti.en !== 'Invited Talk'; });
  site.awards.find(function(item) { return item.ti.en.includes('Machine Learning Project Competition'); }).de =
    bilingual('University of Southern California, 2021.', '南加州大学，2021 年。');
  site.awards.unshift({
    ti: bilingual('Table Lamp · Chinese design patent for Lumie', '台灯（Lumie）· 中国外观设计专利'),
    de: bilingual('CN 310056050 S. Xinyi Fu, Wen Chen and Yueyan Liu. Granted June 26, 2026. Assignee: Tsinghua University.',
                  'CN 310056050 S。设计人：Xinyi Fu、Wen Chen、Yueyan Liu。2026 年 6 月 26 日授权，专利权人为清华大学。')
  });
  site.outreach.stats[0].num = bilingual('33,000+', '3.3 万+');
})(window.SITE);
