export default function init() {
  // Thumbnails varunach carousel banto: navi image add karaychi asel tar fakt HTML madhe <li> vadhva
  const stage = document.querySelector('.stage');
  const thumbs = [...document.querySelectorAll('.thumbs button')];
  const n = thumbs.length;
  let current = Math.max(thumbs.findIndex(t => t.hasAttribute('aria-current')), 0);

  if (n > 0) {
  const slides = thumbs.map((thumb, i) => {
    const slide = document.createElement('button');
    slide.type = 'button';
    slide.className = 'slide';
    const clone = thumb.querySelector('img').cloneNode();
    clone.removeAttribute('loading');
    slide.append(clone);
    slide.addEventListener('click', () => go(i));
    thumb.addEventListener('click', () => go(i));
    stage.append(slide);
    return slide;
  });

  // Eye icon + lightbox
  const eyeSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const eye = document.createElement('button');
  eye.type = 'button';
  eye.className = 'eye';
  eye.setAttribute('aria-label', 'View image full size');
  eye.innerHTML = eyeSvg;
  stage.append(eye);

  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="Close">&times;</button><button type="button" class="lb-prev" aria-label="Previous image">&#8249;</button><button type="button" class="lb-next" aria-label="Next image">&#8250;</button>';
  document.body.append(box);
  const big = box.querySelector('img');
  const lbPrev = box.querySelector('.lb-prev');
  const lbNext = box.querySelector('.lb-next');
  if (n <= 1) { lbPrev.hidden = true; lbNext.hidden = true; }

  eye.addEventListener('click', () => {
    box.showModal();
    document.body.style.overflow = 'hidden';
  });
  box.addEventListener('close', () => { document.body.style.overflow = ''; });
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  lbPrev.addEventListener('click', () => go(current - 1));
  lbNext.addEventListener('click', () => go(current + 1));
  // buttons sodun kuthehi click kela ki band
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  function go(i) {
    current = (i + n) % n;
    slides.forEach((slide, j) => {
      // current pasun antar: -1 dava, 0 madhla, 1 ujva
      const pos = ((j - current + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
      slide.dataset.pos = pos;
      slide.tabIndex = Math.abs(pos) === 1 ? 0 : -1;
    });
    thumbs.forEach((t, j) => j === current ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
    const img = thumbs[current].querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
    // active thumbnail disat rahava (horizontal scroll bar madhe)
    const list = thumbs[current].closest('ul');
    const item = thumbs[current].parentElement;
    list.scrollLeft = item.offsetLeft - list.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
  }
  go(current);

  addEventListener('keydown', e => {
    if (n <= 1 || document.querySelector('.nav.open')) return;
    if (e.key === 'ArrowLeft') go(current - 1);
    if (e.key === 'ArrowRight') go(current + 1);
  });

  // Mobile swipe
  let startX = null;
  stage.addEventListener('pointerdown', e => { startX = e.clientX; });
  stage.addEventListener('pointercancel', () => { startX = null; });
  stage.addEventListener('pointerup', e => {
    if (n <= 1 || startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
  });
  }
}
