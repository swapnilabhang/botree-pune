export default function init() {
  const bgs = document.querySelectorAll('.bg');
  document.querySelectorAll('.col').forEach((col, i) => {
    const show = () => bgs.forEach((bg, j) => bg.classList.toggle('active', i === j));
    col.addEventListener('mouseenter', show);
    col.addEventListener('focus', show);
  });

  // Counter: number screen var aala ki 0 pasun target paryant
  const counter = document.querySelector('.count');
  if (counter && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const target = Number(counter.dataset.target);
    counter.textContent = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const tick = (time) => {
        start ??= time;
        const progress = Math.min((time - start) / 1500, 1);
        counter.textContent = Math.round(progress * target);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(counter.parentElement);
  }

  // Scroll nusar video halu halu ughadto
  const work = document.querySelector('.work');
  if (work) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    const animate = () => {
      const box = work.getBoundingClientRect();
      const start = innerHeight * 0.85; // section khalun yetana suru
      const end = Math.max((innerHeight - box.height) / 2, 0); // madhe aala ki purna
      const target = still ? 1 : Math.min(Math.max((start - box.top) / (start - end), 0), 1);
      current += (target - current) * 0.08; // kami value = jast slow
      work.style.setProperty('--p', current.toFixed(4));
      requestAnimationFrame(animate);
    };
    animate();
  }

  // Project images scroll nusar tilt pasun straight hotat
  const projects = [...document.querySelectorAll('.project')];
  if (projects.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const values = projects.map(() => 0);
    const update = () => {
      projects.forEach((row, i) => {
        const top = row.getBoundingClientRect().top;
        const target = Math.min(Math.max((innerHeight - top) / (innerHeight * 0.8), 0), 1);
        values[i] += (target - values[i]) * 0.1;
        row.style.setProperty('--p', values[i].toFixed(4));
      });
      requestAnimationFrame(update);
    };
    update();
  }

  // Marquee: swataha chalto, page scroll kela ki veg vadhto
  const track = document.querySelector('.m-track');
  if (track && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let x = 0, lastY = scrollY;
    const move = () => {
      x = (x + 0.8 + Math.abs(scrollY - lastY) * 0.5) % (track.scrollWidth / 2);
      lastY = scrollY;
      track.style.transform = `rotate(-1.9deg) translateX(${x - track.scrollWidth / 2}px)`;
      requestAnimationFrame(move);
    };
    move();
  }
}
