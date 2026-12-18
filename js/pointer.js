// 一个共享的局部折射滤镜。指针停止后衰减，静止时不继续绘制。
(() => {
  const enabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  if (!enabled.matches) return;
  const cursor = document.createElement('div');
  cursor.className = 'follow';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.append(cursor);

  // R/G 两个通道分别储存水平与垂直位移，圆形区域之外为中性灰。
  const map = document.createElement('canvas');
  const size = map.width = map.height = 128;
  const ctx = map.getContext('2d');
  const pixels = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + .5) / 64 - 1;
      const v = (y + .5) / 64 - 1;
      const r = Math.hypot(u, v);
      const falloff = r < 1 ? 320 * (1 - r * r) ** 3 : 0;
      pixels.data.set([128 - u * falloff, 128 - v * falloff, 128, 255], 4 * (y * size + x));
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const defs = document.createElementNS('http://www.w3.org/2000/svg','svg');
  defs.setAttribute('aria-hidden','true');
  defs.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
  defs.innerHTML = `<defs><filter id="refract" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
    <feFlood flood-color="#808080" result="flat"/>
    <feImage width="200" height="200" result="spot"/>
    <feComposite in="spot" in2="flat" operator="over" result="field"/>
    <feDisplacementMap in="SourceGraphic" in2="field" scale="0" xChannelSelector="R" yChannelSelector="G"/>
  </filter></defs>`;
  document.body.append(defs);
  const spot = defs.querySelector('feImage');
  const lens = defs.querySelector('feDisplacementMap');
  spot.setAttribute('href', map.toDataURL());

  let x = 0, y = 0, cx = 0, cy = 0, power = 0, frame = 0, active;
  function clear() {
    active?.classList.remove('refracting');
    active = null;
    cursor.className = 'follow';
    power = 0;
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function draw() {
    cx += (x - cx) * .32;
    cy += (y - cy) * .32;
    cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
    if (active) {
      const target = active.querySelector('.clip') || active.querySelector('img');
      const box = target.getBoundingClientRect();
      spot.setAttribute('x', (cx - box.left) * target.clientWidth / (box.width || 1) - 100);
      spot.setAttribute('y', (cy - box.top) * target.clientHeight / (box.height || 1) - 100);
      power *= .88;
      lens.setAttribute('scale', power.toFixed(1));
      active.classList.toggle('refracting', power > .6);
    }
    frame = Math.abs(cx - x) + Math.abs(cy - y) > .5 || (active && power > .6)
      ? requestAnimationFrame(draw) : 0;
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !enabled.matches || document.querySelector('dialog[open],.preview-modal.is-open')) return;
    const next = event.target.closest('.card__media,.stage');
    const media = next?.querySelector('iframe') ? null : next;
    if (active !== media) {
      active?.classList.remove('refracting');
      active = media;
    }
    if (!cursor.classList.contains('visible')) {
      cx = x = event.clientX;
      cy = y = event.clientY;
    }
    power = Math.min(52, power + .85 * Math.hypot(x-event.clientX,y-event.clientY));
    x = event.clientX;
    y = event.clientY;
    const card = active?.matches('.card__media');
    if (card) {
      cursor.style.setProperty('--dx', x > innerWidth - 126 ? '-114px' : '14px');
      cursor.style.setProperty('--dy', y > innerHeight - 56 ? '-48px' : '14px');
    }
    cursor.className = 'follow visible' + (card ? ' action' : event.target.closest('a,button,summary') ? ' link' : '');
    cursor.textContent = card ? (active.hasAttribute('data-film') ? '播放短片 ↗' : '查看模型 ↗') : '';
    if (!frame) frame = requestAnimationFrame(draw);
  }, {passive:true});
  document.addEventListener('pointerleave', clear);
  document.addEventListener('pointerdown', clear);
  window.addEventListener('blur', clear);
  window.addEventListener('scroll', clear, {passive:true});
  enabled.addEventListener('change', clear);
})();
