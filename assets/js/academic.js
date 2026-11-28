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
  site.design.headline = bilingual('Human–robot interaction and active perception', '人机交互与主动感知');
  site.design.lead = bilingual(
    'I study how robots learn about objects through physical interaction and how people interpret robot behavior. My current work asks when a robot should clarify its task state to a human partner.',
    '我研究机器人如何通过物理交互感知物体的隐藏属性，以及人如何理解机器人的行为。我目前关注机器人何时应主动向人说明自己的任务状态。');
  site.profile.role = bilingual('POIROT · The Future Laboratory, Tsinghua University', 'POIROT · 清华大学未来实验室');
  // The laboratory lists this role on its public people page. “Joined” dates the position without implying ongoing employment.
  var lab = site.experience.work.find(function(row) { return row.where.en.includes('The Future Laboratory'); });
  lab.what = bilingual('Research Assistant', '研究助理');
  lab.when = bilingual('Joined in 2023', '2023 年加入');
  site.experience.education.find(function(row) { return row.where.en === 'Nanjing Tech University'; }).what =
    bilingual('Bachelor’s degree in chemical engineering', '化学工程相关专业学士');

  var materials = resource('Code and study materials', '代码与实验材料', 'https://github.com/WayneUSC/poirot-hri2026');
  var poirot = project('poirot');
  poirot.displayFlag = bilingual('HRI 2026 · First-author full paper, oral presentation', 'HRI 2026 · 第一作者长文，口头报告');
  poirot.summary = bilingual(
    'We compared a tabletop robot dispensing physical clue cards with the same clues delivered on a tablet. Among 67 players with complete questionnaires, delivery mode had no significant overall effect on the three experience measures. Players with more negative prior attitudes toward robots reported lower narrative immersion with robot-delivered cards.',
    '我们比较了桌面机器人发放实体线索卡与平板呈现相同线索两种方式。67 名玩家完成了问卷。两种方式在三项体验指标上的总体差异未达显著。原本对机器人持较负面态度的玩家，在机器人递出实体卡时报告了较低的叙事沉浸感。');
  poirot.links = [
    resource('Paper', '论文', 'https://doi.org/10.1145/3757279.3788663'), materials,
    resource('arXiv', 'arXiv', 'https://arxiv.org/abs/2603.08136'),
    resource('Companion browser game', '衍生网页游戏', 'poirot/')
  ];
  project('shakesort').links = [resource('Related sensor-data audit toolkit', '相关传感数据评估工具', 'https://github.com/WayneUSC/shortcut-audit')];
  project('habitat').links = [resource('Synchronization toolkit', '多设备同步工具', 'https://github.com/WayneUSC/anchorsync')];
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
  surface.desc = bilingual('This collaborative study examined electrostatic, ultrasonic and piezoelectric haptic feedback on an automotive touchscreen. The full paper is listed in the ICHEC 2026 program.', '这项合作研究考察了车载触摸屏上的静电、超声和压电触觉反馈。论文已列入 ICHEC 2026 会议手册的长文场次。');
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
    return !item.en.includes('POIROT</b> accepted') && !item.en.includes('which I co-founded');
  });
  site.news.unshift(Object.assign({when:'2026.11'}, bilingual('The ICHEC 2026 program lists our automotive touchscreen study in its full-paper session.', '车载触摸屏研究列入 ICHEC 2026 长文场次。')));
  site.awards = site.awards.filter(function(item) { return item.ti.en !== 'Invited Talk'; });
})(window.SITE);
