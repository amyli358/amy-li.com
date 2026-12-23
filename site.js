// Shows one activity at a time: its words, its colors, and its drawing.
{
  const $ = (id) => document.getElementById(id);
  const keys = Object.keys(ACTIVITIES);
  const words = document.querySelectorAll('[data-pick]');
  const stillPlease = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 'work';
  let frame;

  // Points evenly spaced along a path, so that any drawing can turn into any other.
  function sample(d) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    const length = path.getTotalLength(), n = 420;
    return Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength(length * i / n));
  }

  function draw(to) {
    cancelAnimationFrame(frame);
    const line = $('line');
    if (stillPlease.matches) { line.setAttribute('d', to); return; }
    const a = sample(line.getAttribute('d')), b = sample(to), start = performance.now();
    const step = (now) => {
      const x = Math.min(1, Math.max(0, (now - start) / 700));
      if (x === 1) { line.setAttribute('d', to); return; }
      const e = x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
      line.setAttribute('d', 'M' + a.map((p, i) =>
        (p.x + (b[i].x - p.x) * e).toFixed(1) + ' ' + (p.y + (b[i].y - p.y) * e).toFixed(1)).join('L'));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  function show(key) {
    if (key === current) return;
    current = key;
    const { title, text, link, colors, line } = ACTIVITIES[key];

    const root = document.documentElement.style;
    ['--bg', '--ink', '--accent'].forEach((name, i) => root.setProperty(name, colors[i]));
    document.querySelector('meta[name="theme-color"]').content = colors[0];
    words.forEach((w) => w.setAttribute('aria-pressed', w.dataset.pick === key));

    $('game').hidden = key !== 'game';
    $('fact').hidden = key === 'game';
    if (key !== 'game') {
      $('big').textContent = title;
      $('small').textContent = text;
      $('link').hidden = !link;
      if (link) [$('link').href, $('link').textContent] = link;
    }
    draw(line);
  }

  const move = (by) => show(keys[(keys.indexOf(current) + by + keys.length) % keys.length]);

  words.forEach((w) => {
    w.setAttribute('aria-pressed', w.dataset.pick === current);
    w.addEventListener('click', () => show(w.dataset.pick));
    if (w.tagName !== 'BUTTON') w.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(w.dataset.pick); }
    });
  });
  $('next').addEventListener('click', () => move(1));
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else return;
    e.preventDefault();
  });
}
