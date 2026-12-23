export default function init() {
  const cards = [...document.querySelectorAll('.card')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scrollFx() {
    cards.forEach((card, i) => {
      const box = card.getBoundingClientRect();
      const next = cards[i + 1];
      if (!next || innerWidth <= 800) { card.style.transform = ''; return; }
      const p = Math.min(Math.max(1 - (next.getBoundingClientRect().top - box.top) / box.height, 0), 1);
      card.style.transform = `scale(${1 - p * 0.07}) rotate(${p * (i % 2 ? 2 : -2)}deg)`;
    });
  }
  if (!calm) {
    addEventListener('scroll', () => requestAnimationFrame(scrollFx), { passive: true });
    addEventListener('resize', scrollFx);
    scrollFx();
  }

  // Stickers drag karta yetat
  document.querySelectorAll('.card li').forEach(tag => {
    let x = 0, y = 0, startX, startY;
    tag.addEventListener('pointerdown', e => { startX = e.clientX - x; startY = e.clientY - y; tag.setPointerCapture(e.pointerId); });
    tag.addEventListener('pointermove', e => {
      if (!tag.hasPointerCapture(e.pointerId)) return;
      x = e.clientX - startX; y = e.clientY - startY;
      tag.style.translate = `${x}px ${y}px`;
    });
  });
}
