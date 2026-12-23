export default function init() {
  const nav = document.querySelector('.nav');
  const toggle = nav.querySelector('.nav-toggle');

  // Scroll kela ki navbar pandhra hoto
  const paint = () => nav.classList.toggle('solid', nav.dataset.solid === 'true' || scrollY > 40);
  addEventListener('scroll', paint, { passive: true });
  paint();

  // Mobile menu
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    [...document.body.children].forEach(el => { if (el !== nav) el.inert = open; });
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // Footer: service var hover kela ki BOTREE madhli image badalte
  const word = document.querySelector('.foot-word');
  document.querySelectorAll('[data-img]').forEach(link => {
    const src = link.dataset.img;
    const url = /^(https?:|\/|images\/|\.\.\/)/.test(src) ? src : `https://images.unsplash.com/photo-${src}?fm=jpg&q=80&w=1600&auto=format&fit=crop`;
    const show = () => word.style.backgroundImage = `url('${url}')`;
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
  });
  document.querySelector('.to-top').addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  document.querySelector('.year').textContent = new Date().getFullYear();

  // BOTREE chi size footer chya width madhe basavto
  function fitWord() {
    word.style.fontSize = '100px';
    word.style.width = 'max-content';
    word.style.width = "";
    const full = word.clientWidth;
    word.style.width = "max-content";
    const size = 100 * full * 0.96 / word.offsetWidth;
    word.style.width = '';
    word.style.fontSize = `${Math.min(size, 460)}px`;
  }
  addEventListener('resize', fitWord);
  document.fonts.ready.then(fitWord);
  fitWord();
}
