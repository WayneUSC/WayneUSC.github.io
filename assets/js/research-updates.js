/* Copy shared by the November conference update and the project cards. */
(function (site) {
  'use strict';
  function bilingual(en, zh) { return {en: en, zh: zh}; }
  function project(id) { return site.projects.find(function(item) { return item.id === id; }); }

  site.design.background = bilingual(
    'My path from chemical engineering to robotics took me to the USC Interaction Lab, where I worked on social robot gaze, and to Tsinghua’s SNAIL Lab, where I studied how people interact with robots in group settings.',
    '从化学工程转向机器人研究后，我在南加州大学交互实验室研究社交机器人的视线控制，随后在清华大学 SNAIL Lab 研究人们在群体情境中如何与机器人互动。');

  site.profile.role = bilingual('Research Assistant · SNAIL Lab, The Future Laboratory, Tsinghua University', '研究助理 · 清华大学未来实验室 SNAIL Lab');
  var lab = site.experience.work.find(function(item) { return item.where.en.includes('SNAIL Lab'); });
  lab.when = bilingual('Oct 2023 – present', '2023 年 10 月至今');

  var hostos = project('hostos');
  hostos.flag = bilingual('Software prototype · Simulation study', '软件原型 · 仿真实验');
  hostos.desc = bilingual(
    'I built a Python narrative engine that checks character actions and supports optional language-model dialogue. Across eight configurations and 9,600 simulated days, simulated guests witnessed 80.7% of designated scenes with the narrative director and 47.8% under the baseline.',
    '我开发了一套 Python 叙事引擎，用于检查角色动作，也可接入语言模型生成对白。在八种配置、共 9,600 个模拟日的评估中，启用叙事调度时模拟访客见到了 80.7% 的指定场景，基线设置下为 47.8%。');
  hostos.summary = hostos.desc;

  var ichec = site.publications.find(function(item) { return item.venueShort === 'ICHEC 2026'; });
  ichec.venue = bilingual('International Conference on Human-Engaged Computing (ICHEC 2026). Conditionally accepted in October 2026 and listed in the November full-paper program.', '国际人本计算会议（ICHEC 2026）。2026 年 10 月获有条件录用，11 月列入会议手册的长文场次。');
  var surface = project('smart-surface');
  surface.flag = bilingual('In-vehicle haptics · ICHEC 2026', '车载触觉交互 · ICHEC 2026');

  site.news = site.news.filter(function(item) {
    return !(item.when === '2026.11' && item.en.includes('ICHEC 2026'));
  });
  var poirotTalk = site.news.find(function(item) { return item.when === '2026.03' && item.en.includes('POIROT'); });
  if (poirotTalk) Object.assign(poirotTalk, bilingual(
    '<a href="#project-poirot">POIROT</a>, my first-author HRI 2026 paper, was presented in an oral session in Edinburgh.',
    '我的第一作者论文 <a href="#project-poirot">POIROT</a> 在爱丁堡举行的 HRI 2026 大会上作口头报告。'));
})(window.SITE);
