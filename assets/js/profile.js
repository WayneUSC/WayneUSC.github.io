/* Printable research profile, using the same records as the homepage. */
(function () {
  'use strict';
  var site = window.SITE;
  if (!site) return;
  var language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';

  function translate(value) {
    return typeof value === 'string' ? value : value[language] || value.en;
  }
  function label(english, chinese) {
    return language === 'zh' ? chinese : english;
  }
  function escape(value) {
    return String(value).replace(/[&<>"']/g, function(c) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
  }
  function link(url, text) {
    if (url.startsWith('#project-')) url = './?lang=' + language + url;
    return '<a href="' + escape(url) + '">' + text + '</a>';
  }
  function section(title, contents) {
    return '<h2>' + title + '</h2>' + contents;
  }
  function timeline(items) {
    return items.map(function(item) {
      return '<div class="row"><span class="date">' + translate(item.when) + '</span><div><strong>' +
        translate(item.what) + '</strong><br><span class="meta">' + translate(item.where) + '</span></div></div>';
    }).join('');
  }
  function selectedProject(id) {
    var project = site.projects.find(function(item) { return item.id === id; });
    var researchLinks = (project.links || []).map(function(item) {
      var url = item.url;
      if (id === 'poirot' && url === 'poirot/' && language === 'en') url = 'poirot/en.html';
      return link(url, translate(item.label));
    });
    return '<article class="project"><strong>' + translate(project.title) + '</strong> <span class="meta">· ' +
      translate(project.displayFlag || project.flag) + '</span><p>' + translate(project.summary || project.desc) +
      '</p>' + (researchLinks.length ? '<p class="meta">' + researchLinks.join(' · ') + '</p>' : '') + '</article>';
  }
  function paper(record) {
    var links = (record.links || []).map(function(item) { return link(item.url, translate(item.label)); });
    return '<article class="paper"><div class="title">' + translate(record.title) + '</div><p class="authors">' +
      escape(record.authors).replace(/Wen Chen/g,'<b>Wen Chen</b>') + '</p><p class="venue">' +
      translate(record.venue) + '</p>' + links.join(' · ') + '</article>';
  }
  function activities(records) {
    return records.map(function(item) {
      return '<div class="project"><strong>' + translate(item.ti) + '</strong><p>' + translate(item.de) + '</p></div>';
    }).join('');
  }
  function render() {
    document.documentElement.lang = language;
    var homeLink = document.getElementById('homeLink');
    homeLink.textContent = label('← Homepage', '← 返回主页');
    homeLink.href = './?lang=' + language;
    document.getElementById('profileCv').textContent = label('CV (PDF)', '学术简历 (PDF)');
    document.getElementById('printProfile').textContent = label('Print profile', '打印研究概览');
    document.getElementById('profileLanguage').textContent = label('中文', 'English');
    var email = site.profile.info.email;
    var selectedPapers = site.publications.filter(function(item) { return item.selected; })
      .sort(function(a, b) { return Number(b.venueShort === 'HRI 2026') - Number(a.venueShort === 'HRI 2026'); });
    document.getElementById('profile').innerHTML =
      '<p class="label">' + label('Research profile', '研究概览') + '</p><h1>Wen Chen <span>陈稳 · Wayne</span></h1>' +
      '<p class="role">' + translate(site.profile.role) + '</p><p class="contact">' + link('mailto:' + email, escape(email)) +
      ' · ' + link(site.profile.links[0].url, label('Google Scholar','谷歌学术')) + ' · ' + link(site.profile.links[1].url, 'GitHub') + '</p>' +
      section(label('Research interests','研究兴趣'), '<p>' + translate(site.design.lead) + '</p>') +
      section(label('Selected research','代表性研究'), site.featuredResearch.map(selectedProject).join('')) +
      section(label('Selected publications','代表性论文'), selectedPapers.map(paper).join('') +
        '<p>' + link('assets/docs/Wen_Chen_Academic_CV.pdf', label('Full publication and manuscript list in my CV (PDF)', '完整论文及在审稿件列表（简历 PDF）')) + '</p>') +
      (site.manuscripts && site.manuscripts.length ? section(label('Manuscript under review','在审稿件'), site.manuscripts.map(paper).join('')) : '') +
      section(translate(site.ui.workTitle), timeline(site.experience.work)) +
      section(translate(site.ui.eduTitle), timeline(site.experience.education)) +
      section(label('Independent project','独立项目'), selectedProject('hostos')) +
      (site.service && site.service.length ? section(label('Teaching, leadership and peer review','教学、团队领导与同行评审'), activities(site.service)) : '') +
      section(translate(site.ui.sec.awards), activities(site.awards)) +
      '<div class="footer">' + link('assets/docs/Wen_Chen_Academic_CV.pdf', label('Academic CV (PDF)','学术简历 (PDF)')) +
      ' · ' + link('./?lang=' + language, label('Full project and publication lists','完整项目与论文列表')) + '</div>';
  }
  document.getElementById('printProfile').addEventListener('click', function() { window.print(); });
  document.getElementById('profileLanguage').addEventListener('click', function() {
    language = language === 'en' ? 'zh' : 'en';
    history.replaceState(null, '', '?lang=' + language);
    render();
  });
  render();
  document.documentElement.classList.add('site-enhanced');
})();
