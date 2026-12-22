(() => {
  const cards = [...document.querySelectorAll('article.game-card')];
  const all = document.querySelector('.game-toggle-all');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setOpen(card, open) {
    const button = card.querySelector('.game-toggle');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close preview' : 'Quick view';
    card.querySelector('.game-card-body').hidden = !open;
    card.classList.toggle('is-open', open);
  }

  function updateAll() {
    all.textContent = cards.every(c => c.classList.contains('is-open'))
      ? 'Collapse all games' : 'Expand all games';
  }

  for (const card of cards) {
    const button = card.querySelector('.game-toggle');
    button.hidden = false;
    setOpen(card, false);
    button.addEventListener('click', () => {
      setOpen(card, !card.classList.contains('is-open'));
      updateAll();
    });
  }
  all.hidden = false;
  all.addEventListener('click', () => {
    const open = cards.some(c => !c.classList.contains('is-open'));
    for (const card of cards) setOpen(card, open);
    updateAll();
  });

  const jump = document.createElement('select');
  jump.className = 'game-jump';
  jump.setAttribute('aria-label', 'Jump to a game');
  jump.add(new Option('Jump to a game…', ''));
  for (const card of [...cards].sort((a, b) => a.id.localeCompare(b.id))) {
    jump.add(new Option(card.querySelector('h3').textContent, card.id));
  }
  all.before(jump);
  jump.addEventListener('change', () => {
    if (!jump.value) return;
    if (location.hash === '#' + jump.value) openLinkedGame();
    else location.hash = jump.value;
    jump.value = '';
  });

  // Preserve /games#title links from news posts and the individual game pages.
  function openLinkedGame() {
    const target = document.getElementById(location.hash.slice(1));
    const card = target && target.closest('.game-card');
    if (!card) return;
    setOpen(card, true);
    updateAll();
    card.scrollIntoView({ block: 'start' });
    card.querySelector('h3 a').focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', openLinkedGame);
  openLinkedGame();

  // Native horizontal scrolling remains available for touch, keyboard and reduced motion.
  const slides = document.querySelectorAll('.game-slideshow');
  setInterval(() => {
    if (reduced.matches || document.hidden) return;
    for (const strip of slides) {
      const rect = strip.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > innerHeight || strip.matches(':hover, :focus-within')) continue;
      const next = (Math.round(strip.scrollLeft / rect.width) + 1) % strip.children.length;
      strip.scrollTo({ left: next * rect.width, behavior: 'smooth' });
    }
  }, 4500);
})();
