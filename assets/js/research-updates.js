/* Copy shared by the November conference update and the project cards. */
(function (site) {
  'use strict';
  function bilingual(en, zh) { return {en: en, zh: zh}; }
  function project(id) { return site.projects.find(function(item) { return item.id === id; }); }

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
  surface.desc = bilingual(
    'I designed study protocols and analyzed how people used an automotive touchscreen with electrostatic, ultrasonic and piezoelectric haptic feedback. We worked with City University of Hong Kong and the Hong Kong Productivity Council. The paper received conditional acceptance in October 2026 and appeared in the November full-paper program.',
    '我设计了实验方案，分析了人们使用车载触摸屏上静电、超声和压电触觉反馈时的交互数据。研究与香港城市大学及香港生产力促进局合作完成。论文于 2026 年 10 月获有条件录用，11 月列入会议手册的长文场次。');

  var update = site.news.find(function(item) { return item.when === '2026.11' && item.en.includes('ICHEC 2026'); });
  if (update) Object.assign(update, bilingual('Following conditional acceptance in October, our automotive touchscreen paper is listed in the ICHEC 2026 full-paper program.', '车载触摸屏论文于 10 月获有条件录用，11 月列入 ICHEC 2026 会议手册的长文场次。'));
})(window.SITE);
