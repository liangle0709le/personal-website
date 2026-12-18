// 只在从首页进入时播放，带锚点的分享链接直达内容。
(() => {
  const intro = document.getElementById('intro');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const initial = document.documentElement.classList.contains('opening');
  document.documentElement.classList.remove('opening');
  if (!intro.showModal) return;

  const reel = intro.querySelector('.reel');
  for (let i = 0; i < 12; i++) {
    const panel = document.createElement('span');
    panel.style.backgroundPosition = (i % 4) * 100 / 3 + '% ' + Math.floor(i / 4) * 50 + '%';
    panel.style.transform = 'rotateX(' + i * 30 + 'deg) translateZ(var(--radius-reel))';
    reel.append(panel);
  }
  let timer;
  function finish() {
    clearTimeout(timer);
    if (intro.open) intro.close();
    intro.classList.remove('ready');
    window.removeEventListener('wheel', finish);
    window.removeEventListener('pagehide', finish);
    reduced.removeEventListener('change', finish);
  }
  intro.addEventListener('click', finish);
  intro.addEventListener('cancel', finish);
  intro.addEventListener('touchmove', finish, {passive:true});
  intro.addEventListener('animationend', event => {
    if (event.animationName === 'reveal-home') finish();
  });

  function play() {
    if (intro.open || reduced.matches) return;
    intro.showModal();
    window.addEventListener('wheel', finish, {passive:true});
    window.addEventListener('pagehide', finish);
    reduced.addEventListener('change', finish);
    timer = setTimeout(finish, 2000);
    const cover = new Image();
    cover.src = 'assets/reel.webp';
    cover.decode().then(() => {
      if (!intro.open) return;
      clearTimeout(timer);
      timer = setTimeout(finish, 2900);
      intro.classList.add('ready');
    }).catch(finish);
  }
  if (initial && !location.hash && !window.scrollY) play();
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav__logo') || window.scrollY > 1 || reduced.matches ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    play();
  });
})();
