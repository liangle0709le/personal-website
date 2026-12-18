// ===== 移动端菜单 =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
});

// 点击导航链接后关闭移动端菜单
navLinks.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== 导航滚动阴影 =====
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== 滚动淡入 =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.02 });
revealEls.forEach((el) => revealObserver.observe(el));

// ===== 导航高亮当前区块 =====
const sectionLinks = [...navLinks.querySelectorAll('a[href^="#"]')]
  .map(link => ({ link, section: document.querySelector(link.hash) }))
  .filter(item => item.section);

function highlightSection() {
  const marker = nav.offsetHeight + 48;
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atBottom ? sectionLinks.at(-1)
    : sectionLinks.filter(item => item.section.getBoundingClientRect().top <= marker).pop();
  sectionLinks.forEach(item => {
    const active = item === current;
    if (active === item.link.classList.contains('active')) return;
    item.link.classList.toggle('active', active);
    if (active) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

// ===== 页脚年份 =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   动态特效（尊重系统「减少动态效果」设置）
   ============================================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 3. 滚动进度条（并入已有 onScroll） ----------
const progressBar = document.getElementById('scrollProgress');
const toTop = document.getElementById('toTop');
const onScrollFx = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  if (toTop) toTop.classList.toggle('show', scrollTop > 400);
};
window.addEventListener('scroll', onScrollFx, { passive: true });
onScrollFx();
if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

// ---------- 5. 作品集分类筛选 ----------
(function () {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#projects .card[data-cat]');
  if (!btns.length || !cards.length) return;
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });
})();

// ---------- 6. 3D 交互预览弹窗 ----------
(function () {
  const modal = document.getElementById('previewModal');
  const frame = document.getElementById('previewFrame');
  const titleEl = document.getElementById('previewTitle');
  const openEl = document.getElementById('previewOpen');
  const closeBtn = document.getElementById('previewClose');
  const loadingEl = document.getElementById('previewLoading');
  if (!modal || !frame) return;

  const openModal = (url, title) => {
    titleEl.textContent = title + ' · 3D 交互式预览';
    openEl.href = url;
    if (loadingEl) loadingEl.style.display = 'grid';
    frame.src = url;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    frame.src = 'about:blank';
    document.body.style.overflow = '';
  };

  frame.addEventListener('load', () => {
    if (loadingEl && frame.src !== 'about:blank') loadingEl.style.display = 'none';
  });

  document.querySelectorAll('[data-preview]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el.dataset.preview, el.dataset.title || '温室模型');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();

// 程序化视频按需加载，关闭时释放媒体资源
(function () {
  const dialog = document.getElementById('filmDialog');
  const player = dialog.querySelector('video');
  const title = document.getElementById('filmTitle');

  document.querySelectorAll('[data-film]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const card = link.closest('.card');
      title.textContent = card.querySelector('.card__title').textContent;
      player.poster = card.querySelector('img').src;
      player.src = link.href;
      dialog.showModal();
      player.play().catch(() => {
        if (player.error) title.textContent = '播放失败，请尝试新窗口打开';
      });
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  });
})();

// 首页展台。切换时移除旧场景，让浏览器释放 WebGL 上下文。
const stage = document.querySelector('.stage');
const label = document.querySelector('#figureLabel');
const captions = ['智能玻璃温室 · 概念图','机械助手 · 交互模型','粒子星球 · 动态实验'];
let current = 0;
document.querySelectorAll('figcaption button').forEach((button, i) => {
  button.addEventListener('click', () => {
    current = (current + (i ? 1 : -1) + captions.length) % captions.length;
    stage.querySelector('iframe')?.remove();
    stage.querySelector('img').hidden = !!current;
    label.innerHTML = '<b>FIG. 0' + (current + 1) + '</b> ' + captions[current];
    if (!current) return;
    const frame = document.createElement('iframe');
    frame.title = captions[current];
    frame.src = 'stage.html?' + (current === 1 ? 'bot' : 'particles');
    stage.append(frame);
  });
});
document.querySelector('#watch').onclick = () => {
  document.querySelector('.card[data-cat="video"] [data-film]')?.click();
};

// 保持原作品卡片的 HTML 结构，按需展开工程资料。
document.querySelectorAll('.card__specs').forEach(specs => {
  const body = specs.parentElement;
  const details = document.createElement('details');
  details.className = 'card__details';
  details.innerHTML = '<summary>项目详情与参数</summary>';
  body.querySelector('.card__sub').before(details);
  const cover = body.closest('.card').querySelector('[data-reference]');
  if (cover) {
    const reference = new Image();
    reference.loading = 'lazy';
    reference.alt = cover.alt;
    details.addEventListener('toggle', () => {
      if (details.open && !reference.hasAttribute('src')) reference.src = cover.dataset.reference;
    });
    details.append(reference);
  }
  body.querySelectorAll('.card__sub,.card__desc,.card__specs,.card__tags').forEach(el => details.append(el));
});

// 视频封面延迟静音预览。移动设备和节省流量模式只显示静态封面。
if (!reduceMotion && matchMedia('(hover:hover)').matches && !navigator.connection?.saveData) {
  document.querySelectorAll('.card__media[data-film]').forEach(link => {
    let timer, clip;
    function clear() {
      clearTimeout(timer);
      if (!clip) return;
      clip.pause();
      clip.removeAttribute('src');
      clip.load();
      clip.remove();
      clip = null;
    }
    link.addEventListener('pointerenter', () => {
      timer = setTimeout(() => {
        clip = document.createElement('video');
        clip.className = 'clip';
        clip.muted = clip.playsInline = clip.loop = true;
        clip.poster = link.querySelector('img').src;
        clip.src = link.href;
        link.append(clip);
        clip.play().catch(() => {});
      }, 420);
    });
    link.addEventListener('pointerleave', clear);
    link.addEventListener('click', clear);
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) navToggle.click();
});
