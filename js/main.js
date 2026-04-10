/**
 * 洛恩工具网 · 交互逻辑
 */
(function () {
  'use strict';

  /* ── utils ── */
  function debounce(fn, ms) {
    let t;
    return function (...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), ms); };
  }
  function getFavicon(url) {
    try { return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=32`; }
    catch { return ''; }
  }

  const isIndex = !location.pathname.includes('work.html');
  const isWork  =  location.pathname.includes('work.html');

  /* ══════════════════════════════════════════════
     INDEX PAGE
  ══════════════════════════════════════════════ */
  function renderIndex() {
    const elSites = document.getElementById('totalSites');
    const elCats  = document.getElementById('totalCats');
    if (elSites) elSites.textContent = totalSites;
    if (elCats)  elCats.textContent  = totalCats;

    const grid = document.getElementById('moduleGrid');
    if (!grid) return;

    modules.forEach(mod => {
      const a = document.createElement('a');
      a.href = mod.url;
      a.className = 'module-card';
      a.innerHTML = `
        <div class="module-card-top">
          <div class="module-icon-wrap">${mod.icon}</div>
          <div class="module-arrow">
            <svg viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </div>
        </div>
        <div class="module-name">${mod.name}</div>
        <div class="module-desc">${mod.desc}</div>
        <div class="module-count">${mod.stat || `收录 <strong>${totalSites}</strong> 个网站`}</div>
      `;
      grid.appendChild(a);
    });
  }

  /* ══════════════════════════════════════════════
     WORK PAGE
  ══════════════════════════════════════════════ */
  let currentCat     = 'all';
  let currentKeyword = '';

  function buildSidebar() {
    const list = document.getElementById('categoryList');
    if (!list) return;

    // 更新「全部」计数
    const allCountEl = document.getElementById('allCount');
    if (allCountEl) allCountEl.textContent = totalSites;

    // 页头计数
    const headerCount = document.getElementById('headerSiteCount');
    if (headerCount) headerCount.textContent = totalSites;

    // 清空旧条目（保留第一个 li）
    while (list.children.length > 1) list.removeChild(list.lastChild);

    workResources.forEach(group => {
      const li = document.createElement('li');
      li.innerHTML = `
        <a href="#" class="cat-link" data-cat="${group.cat}">
          <span class="cat-link-icon">${group.icon}</span>
          <span class="cat-link-name">${group.cat}</span>
          <span class="cat-count">${group.sites.length}</span>
        </a>
      `;
      list.appendChild(li);
    });

    // 事件委托
    list.addEventListener('click', e => {
      const link = e.target.closest('.cat-link');
      if (!link) return;
      e.preventDefault();
      currentCat = link.dataset.cat;
      updateActive();
      renderGrid();
      if (window.innerWidth <= 720) {
        document.querySelector('.resource-area')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  function updateActive() {
    document.querySelectorAll('.cat-link').forEach(l =>
      l.classList.toggle('active', l.dataset.cat === currentCat)
    );
    const title = document.getElementById('currentCatTitle');
    if (!title) return;
    if (currentCat === 'all') {
      title.textContent = '全部资源';
    } else {
      const g = workResources.find(x => x.cat === currentCat);
      title.textContent = g ? `${g.icon}  ${g.cat}` : currentCat;
    }
  }

  function getFiltered() {
    let list = [];
    if (currentCat === 'all') {
      workResources.forEach(g => g.sites.forEach(s => list.push({ ...s, _cat: g.cat, _icon: g.icon })));
    } else {
      const g = workResources.find(x => x.cat === currentCat);
      if (g) list = g.sites.map(s => ({ ...s, _cat: g.cat, _icon: g.icon }));
    }
    if (currentKeyword) {
      const kw = currentKeyword.toLowerCase();
      list = list.filter(s =>
        s.name.toLowerCase().includes(kw) ||
        (s.desc  && s.desc.toLowerCase().includes(kw)) ||
        (s.tags  && s.tags.some(t => t.toLowerCase().includes(kw))) ||
        s._cat.toLowerCase().includes(kw)
      );
    }
    return list;
  }

  function renderGrid() {
    const grid    = document.getElementById('resourceGrid');
    const empty   = document.getElementById('emptyState');
    const countEl = document.getElementById('filterCount');
    if (!grid) return;

    const sites = getFiltered();
    if (countEl) countEl.innerHTML = `共 <strong>${sites.length}</strong> 个资源`;

    if (!sites.length) {
      grid.innerHTML = '';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (empty) empty.style.display = 'none';

    grid.innerHTML = '';

    sites.forEach((site, i) => {
      const card = document.createElement('a');
      card.href   = site.url;
      card.target = '_blank';
      card.rel    = 'noopener noreferrer';
      card.className = 'resource-card';
      card.style.animationDelay = `${Math.min(i * 0.03, 0.36)}s`;

      /* 图片区 */
      let imgHTML;
      if (site.img) {
        imgHTML = `
          <div class="rc-image">
            <img src="${site.img}" alt="${site.name}" loading="lazy"
              onerror="this.parentElement.innerHTML='<div class=\\'rc-image-placeholder\\'>${site._icon || '○'}</div>'" />
          </div>`;
      } else {
        const fav = getFavicon(site.url);
        imgHTML = `
          <div class="rc-image">
            <div class="rc-image-placeholder">${site._icon || '○'}</div>
            ${fav ? `<img class="rc-favicon" src="${fav}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ''}
          </div>`;
      }

      /* 标签 */
      const tagsHTML = site.tags?.length
        ? `<div class="rc-tags">${site.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`
        : '';

      card.innerHTML = `
        ${imgHTML}
        <div class="rc-body">
          <div class="rc-header">
            <span class="rc-name">${site.name}</span>
            <span class="rc-arrow">↗</span>
          </div>
          ${site.desc ? `<p class="rc-desc">${site.desc}</p>` : ''}
          ${tagsHTML}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function bindSearches() {
    const rs = document.getElementById('resourceSearch');
    const gs = document.getElementById('globalSearch');

    rs?.addEventListener('input', debounce(function () {
      currentKeyword = this.value.trim();
      renderGrid();
    }, 220));

    gs?.addEventListener('input', debounce(function () {
      currentKeyword = this.value.trim();
      currentCat = 'all';
      updateActive();
      renderGrid();
    }, 220));
  }

  /* ── init ── */
  document.addEventListener('DOMContentLoaded', () => {
    if (isIndex) renderIndex();
    if (isWork)  { buildSidebar(); renderGrid(); bindSearches(); }
  });

})();
