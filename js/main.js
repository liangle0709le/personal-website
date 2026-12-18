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
}, { threshold: 0.12 });
revealEls.forEach((el) => revealObserver.observe(el));

// ===== 导航高亮当前区块 =====
const sections = ['about', 'education', 'projects', 'experience', 'honors', 'leadership', 'skills', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const linkMap = {};
navLinks.querySelectorAll('a').forEach((a) => {
  const id = a.getAttribute('href').slice(1);
  linkMap[id] = a;
});
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      Object.values(linkMap).forEach((l) => l.classList.remove('active'));
      const active = linkMap[entry.target.id];
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => navObserver.observe(s));

// ===== 页脚年份 =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   动态特效（尊重系统「减少动态效果」设置）
   ============================================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 1. 鼠标跟随光晕 ----------
(function () {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
  let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
  let cx = tx, cy = ty;
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    glow.style.opacity = '1';
  }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  const follow = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    glow.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(follow);
  };
  if (!reduceMotion) follow();
})();

// ---------- 2. 打字机标语 ----------
(function () {
  const el = document.querySelector('.hero__tagline');
  if (!el || reduceMotion) return;
  const text = el.textContent.trim();
  el.textContent = '';
  el.classList.add('typing');
  let i = 0;
  const timer = setInterval(() => {
    el.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(timer);
  }, 75);
})();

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

// ---------- 4. 卡片 3D 倾斜跟随鼠标 ----------
(function () {
  if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
      card.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
})();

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
