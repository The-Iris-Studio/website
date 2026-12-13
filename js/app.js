// Отрисовка сайта из файлов data/*.js. Править этот файл при добавлении новостей, игр и инструментов не нужно.
(() => {
  'use strict';

  const { site, news = [], games = [], tools = [] } = window.IRIS;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ext = url => /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '';
  const BRANCH_ICON = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2dd4e0" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 7v10M18 11c0 4-6 3-12 6"/></svg>';

  // Ссылка, если url задан, иначе обычный блок
  const wrap = (url, cls, inner) => url
    ? `<a class="${cls}" href="${esc(url)}"${ext(url)}>${inner}</a>`
    : `<div class="${cls}">${inner}</div>`;

  function renderAbout() {
    $('#about-title').textContent = site.about.title;
    $('#about-text').textContent = site.about.text;
  }

  function renderNews() {
    const lead = news.find(n => n.featured && n.image);
    const rest = news.filter(n => n !== lead);
    const meta = n => (n.tag || n.date)
      ? `<div>${n.tag ? `<span class="tag${n.tagColor === 'violet' ? ' v' : ''}">${esc(n.tag)}</span>` : ''}${n.date ? `<span class="date">${esc(n.date)}</span>` : ''}</div>`
      : '';
    const body = n => `${meta(n)}<h3>${esc(n.title)}</h3>${n.text ? `<p class="mute">${esc(n.text)}</p>` : ''}`;

    const leadHtml = lead ? wrap(lead.link, 'lead', `<img src="${esc(lead.image)}" alt=""><div>${body(lead)}</div>`) : '';
    const items = rest.map(n => wrap(n.link, 'item glass', body(n))).join('');
    $('#news-list').innerHTML = `<div class="news rv${lead ? '' : ' solo'}">${leadHtml}<div class="side">${items}</div></div>`;
    $('#news').hidden = !news.length;
  }

  function renderLauncher() {
    const l = site.launcher;
    $('#launcher-box').innerHTML = `
      <div class="device rv"><img src="${esc(l.image)}" alt="Окно Iris Launcher" loading="lazy"></div>
      <div class="rv"><h3 style="font-size:1.8rem">${esc(l.title)}</h3><p class="mute">${esc(l.text)}</p>
      <a class="btn" href="${esc(l.url)}"${ext(l.url)}>${esc(l.button)}</a></div>`;
  }

  function renderGames() {
    $('#games-list').innerHTML = games.map(g => `
      <a class="gcard" href="#game-${esc(g.id)}"><img src="${esc(g.card)}" alt="" loading="lazy">
      <div><h3>${esc(g.title)}</h3><p>${esc(g.description[0])}</p></div></a>`).join('');
    $('#games').hidden = !games.length;
  }

  function renderTools() {
    $('#tools-list').innerHTML = tools.map(t => {
      const icon = t.icon === 'branch' ? BRANCH_ICON : t.icon ? `<img src="${esc(t.icon)}" alt="" loading="lazy">` : '';
      return `<div class="tool ${t.style === 'dark' ? 'dk' : 'glass'}">${icon}<h3>${esc(t.title)}</h3>
        <p class="mute">${esc(t.text)}</p>${t.url ? `<a href="${esc(t.url)}"${ext(t.url)}>${esc(t.urlLabel || t.url)}</a>` : ''}</div>`;
    }).join('');
    $('#tools').hidden = !tools.length;
  }

  function renderSocials() {
    $('#socials-list').innerHTML = site.socials.map(s =>
      wrap(s.url, 's glass', `<i style="background:${esc(s.color)}">${esc(s.badge)}</i><b>${esc(s.name)}</b><small>${esc(s.handle)}</small>`)
    ).join('');
    $('#socials').hidden = !site.socials.length;
  }

  function showGame(g) {
    const features = g.features ? `<ul class="feat">${g.features.map(f => `<li><b>${esc(f.title)}.</b> ${esc(f.text)}</li>`).join('')}</ul>` : '';
    const note = g.note ? `<p><a href="${esc(g.note.url)}"${ext(g.note.url)}>${esc(g.note.text)}</a></p>` : '';
    $('#gv').innerHTML = `
      <div class="info"><h1>${esc(g.title)}</h1>${g.description.map(p => `<p>${esc(p)}</p>`).join('')}${features}${note}
      <a class="btn alt" href="${esc(g.download)}"${ext(g.download)}>${esc(g.downloadLabel || 'Скачать билд (.zip)')}</a></div>
      <div><img id="gmain" src="${esc(g.screenshots[0])}" alt="Скриншот игры «${esc(g.title)}»">
      <div class="thumbs">${g.screenshots.map((s, i) => `<button data-src="${esc(s)}" aria-label="Скриншот ${i + 1}"${i ? '' : ' aria-current="true"'}><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  }

  $('#gv').addEventListener('click', e => {
    const b = e.target.closest('.thumbs button');
    if (!b) return;
    $('#gmain').src = b.dataset.src;
    document.querySelectorAll('.thumbs button').forEach(x => x.removeAttribute('aria-current'));
    b.setAttribute('aria-current', 'true');
  });

  // Адреса: #game-<id> открывает страницу игры, остальные #якоря — разделы главной
  function route() {
    const h = location.hash.slice(1);
    const game = h.startsWith('game-') ? games.find(g => g.id === h.slice(5)) : null;
    $('#home').hidden = !!game;
    $('#game').hidden = !game;
    if (game) {
      showGame(game);
      document.title = `${game.title} — Iris Studio`;
      scrollTo(0, 0);
    } else {
      document.title = 'Iris Studio';
      const el = h && document.getElementById(h);
      if (el) setTimeout(() => el.scrollIntoView(), 0);
    }
  }

  renderAbout(); renderNews(); renderLauncher(); renderGames(); renderTools(); renderSocials();
  $('#footer').textContent = site.footer;
  document.documentElement.classList.add('js');
  addEventListener('hashchange', route);
  route();

  new IntersectionObserver(([e]) => $('.bar').classList.toggle('on', !e.isIntersecting), { rootMargin: '-80px' }).observe($('.hero'));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();
