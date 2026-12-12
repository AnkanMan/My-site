'use strict';
// Render local editorial content with DOM methods: prose is text, never executable HTML.
(() => {
  const data = window.SITE_COLLECTIONS || { paintings: [], poems: [], projects: [] };
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function link(href, label, className = 'text-link') {
    const a = node('a', className, label);
    const url = new URL(href, document.baseURI);
    if (!['https:', 'http:', 'file:'].includes(url.protocol)) return null;
    a.href = href;
    if (url.origin !== window.location.origin) {
      a.target = '_blank'; a.rel = 'noopener noreferrer';
    }
    return a;
  }
  function empty(target, title, text) {
    const box = node('div', 'collection-empty');
    box.append(node('span', 'empty-symbol', '✳'), node('h3', '', title), node('p', '', text));
    target.append(box);
  }
  // Shared collection reader: Escape, close button, and outside click dismiss it.
  const reader = document.querySelector('#collection-reader');
  let trigger = null;
  function openReader(title, content, source) {
    trigger = source;
    document.querySelector('#reader-title').textContent = title;
    document.querySelector('#reader-content').replaceChildren(content);
    reader.showModal(); document.body.classList.add('modal-open');
  }
  if (reader) {
    document.querySelector('#close-reader').addEventListener('click', () => reader.close());
    reader.addEventListener('click', event => {
      if (event.target !== reader) return;
      const rect = reader.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) reader.close();
    });
    reader.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      document.querySelector('#reader-content').replaceChildren();
      trigger?.focus();
    });
  }
  const paintings = document.querySelector('#painting-collection');
  if (paintings) {
    if (!data.paintings.length) empty(paintings, 'The wall is waiting.', 'My paintings will find a home here. Nothing on display just yet.');
    for (const painting of data.paintings) {
      const card = node('button', 'painting-entry');
      card.type = 'button'; card.setAttribute('aria-label', `View ${painting.title}`);
      const image = node('img'); image.src = painting.image; image.alt = painting.alt || painting.title;
      image.loading = 'lazy'; image.decoding = 'async';
      card.append(image, node('h3', '', painting.title), node('p', '', [painting.medium, painting.year].filter(Boolean).join(' · ')));
      card.addEventListener('click', () => {
        const figure = node('figure', 'reader-painting');
        const full = node('img'); full.src = painting.image; full.alt = image.alt;
        const caption = node('figcaption');
        caption.append(node('p', '', [painting.medium, painting.year].filter(Boolean).join(' · ')), node('p', '', painting.description || ''));
        figure.append(full, caption); openReader(painting.title, figure, card);
      });
      paintings.append(card);
    }
  }
  const poems = document.querySelector('#poem-collection');
  if (poems) {
    if (!data.poems.length) empty(poems, 'A little room for words.', 'Poems will appear here when I’m ready to share them.');
    for (const poem of data.poems) {
      const card = node('button', 'poem-entry'); card.type = 'button';
      card.append(node('span', 'entry-meta', [poem.language, poem.year].filter(Boolean).join(' · ')), node('h3', '', poem.title), node('p', 'poem-excerpt', poem.lines.slice(0, 3).join('\n')), node('span', 'text-link', 'Read the poem'));
      card.addEventListener('click', () => {
        const content = node('div', 'poem-body');
        content.append(node('p', 'entry-meta', [poem.language, poem.year].filter(Boolean).join(' · ')), node('div', 'poem-lines', poem.lines.join('\n')));
        openReader(poem.title, content, card);
      });
      poems.append(card);
    }
  }
  const projects = document.querySelector('#project-list');
  if (projects) {
    let category = 'all';
    function render() {
      const query = document.querySelector('#project-search').value.trim().toLowerCase();
      const selected = data.projects.filter(p => (category === 'all' || p.category === category) && [p.title, p.description, p.kind, ...p.tags].join(' ').toLowerCase().includes(query));
      projects.replaceChildren();
      if (!selected.length) empty(projects, 'No projects found.', 'Try another search or collection.');
      for (const project of selected) {
        const card = node('article', 'project-entry');
        card.append(node('p', 'entry-meta', project.kind), node('h3', '', project.title), node('p', '', project.description));
        const tags = node('ul', 'project-tags');
        for (const tag of project.tags) tags.append(node('li', '', tag));
        card.append(tags, node('p', 'project-note', project.note));
        const actions = node('div', 'project-actions');
        const source = link(project.source, 'View source on GitHub'); if (source) actions.append(source);
        if (project.demo) { const demo = link(project.demo, project.demoLabel || 'Open project'); if (demo) actions.append(demo); }
        card.append(actions); projects.append(card);
      }
      document.querySelector('#project-results').textContent = `${selected.length} project${selected.length === 1 ? '' : 's'}`;
    }
    document.querySelector('#project-search').addEventListener('input', render);
    document.querySelectorAll('[data-project-filter]').forEach(button => button.addEventListener('click', () => {
      category = button.dataset.projectFilter;
      document.querySelectorAll('[data-project-filter]').forEach(b => {
        b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button));
      }); render();
    }));
    render();
  }
})();
