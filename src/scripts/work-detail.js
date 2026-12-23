import { WORK_PROJECTS } from "./work-data";

export default function init() {
  // Populates work-detail.html from WORK_PROJECTS before js/case.js builds the carousel.
  (() => {
    const params = new URLSearchParams(location.search);
    const slug = params.get('project');
    const idx = WORK_PROJECTS.findIndex(p => p.slug === slug);
    const project = WORK_PROJECTS[idx >= 0 ? idx : 0];
    const currentIdx = idx >= 0 ? idx : 0;

    document.title = `${project.title} | Botree`;

    const head = document.querySelector('.c-head');
    const titleEl = document.querySelector('#case-title');
    const pillEl = document.querySelector('#case-pill');
    titleEl.textContent = project.title;
    if (project.title.length > 14) head.classList.add('is-long');
    pillEl.textContent = project.pill || 'Brand promotion and advertising';

    // Build thumbnails from images/all_work/<folder>/01.jpg..NN.jpg (or cover fallback)
    const thumbsList = document.querySelector('.thumbs');
    const sources = project.count > 0
      ? Array.from({ length: project.count }, (_, i) =>
          `/images/all_work/${project.folder}/${String(i + 1).padStart(2, '0')}.jpg`
        )
      : [project.cover];

    thumbsList.innerHTML = '';
    sources.forEach((src, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      if (i === 0) btn.setAttribute('aria-current', 'true');
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${project.title} creative ${i + 1}`;
      img.loading = i < 10 ? 'eager' : 'lazy';
      btn.append(img);
      li.append(btn);
      thumbsList.append(li);
    });

    // Only show the story section when problem/solution copy is available
    const story = document.querySelector('.story');
    if (project.problem || project.solution) {
      story.innerHTML = '';
      if (project.problem) {
        const s = document.createElement('section');
        s.innerHTML = '<h2>The problem</h2>';
        const p = document.createElement('p');
        p.textContent = project.problem;
        s.append(p);
        story.append(s);
      }
      if (project.solution) {
        const s = document.createElement('section');
        s.innerHTML = '<h2>The solution</h2>';
        const p = document.createElement('p');
        p.textContent = project.solution;
        s.append(p);
        story.append(s);
      }
    } else {
      story.hidden = true;
    }

    // Related work: next 3 projects in order
    const relatedList = document.querySelector('#related-folders');
    relatedList.innerHTML = '';
    for (let offset = 1; offset <= 3; offset++) {
      const rel = WORK_PROJECTS[(currentIdx + offset) % WORK_PROJECTS.length];
      const li = document.createElement('li');
      li.className = 'folder';
      const h2 = document.createElement('h2');
      h2.textContent = rel.title;
      const div = document.createElement('div');
      const a = document.createElement('a');
      a.href = rel.slug === 'stihl' ? '/work-stihl' : `/work-detail?project=${encodeURIComponent(rel.slug)}`;
      const img = document.createElement('img');
      img.src = rel.cover;
      img.alt = rel.title;
      img.loading = 'lazy';
      a.append(img);
      div.append(a);
      li.append(h2, div);
      relatedList.append(li);
    }
  })();
}
