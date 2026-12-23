// A small 24 game: combine four numbers, two at a time, to make 24.
// Numbers are kept as fractions so that division stays exact.
{
  const HANDS = [[2, 3, 4, 6], [1, 2, 3, 4], [1, 3, 4, 6], [3, 5, 7, 9], [2, 4, 7, 8], [1, 5, 6, 8]];
  const OPS = [['+', 'add'], ['−', 'subtract'], ['×', 'multiply'], ['÷', 'divide']];
  const $ = (id) => document.getElementById(id);
  let hand = 0, cards, picked, op, history;

  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a) || 1);
  const label = (c) => (c.d === 1 ? String(c.n) : c.n + '/' + c.d).replace('-', '−');

  function calculate(a, b, op) {
    let n, d = a.d * b.d;
    if (op === '+') n = a.n * b.d + b.n * a.d;
    if (op === '−') n = a.n * b.d - b.n * a.d;
    if (op === '×') n = a.n * b.n;
    if (op === '÷') { n = a.n * b.d; d = a.d * b.n; }
    if (d === 0) return null;
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  }

  function button(text, name, pressed, onClick) {
    const b = document.createElement('button');
    b.textContent = text;
    if (name) b.setAttribute('aria-label', name);
    b.setAttribute('aria-pressed', pressed);
    b.addEventListener('click', onClick);
    return b;
  }

  // Rebuilds a row of buttons without losing the keyboard user's place.
  function fill(row, buttons) {
    const at = [...row.children].indexOf(document.activeElement);
    row.replaceChildren(...buttons);
    if (at >= 0) buttons[Math.min(at, buttons.length - 1)].focus();
  }

  function render(message) {
    fill($('cards'), cards.map((c, i) => button(label(c), '', picked === i, () => tap(i))));
    fill($('ops'), OPS.map(([sign, name]) => button(sign, name, op === sign, () => {
      op = op === sign ? null : sign;
      render();
    })));
    if (message) $('message').textContent = message;
  }

  function deal() {
    cards = HANDS[hand].map((n) => ({ n, d: 1 }));
    picked = op = null;
    history = [];
    render('Pick a number, an operator, then another number.');
  }

  function tap(i) {
    if (picked === null || op === null || picked === i) {
      picked = picked === i ? null : i;
      return render();
    }
    const a = cards[picked], b = cards[i], result = calculate(a, b, op);
    if (!result) { op = null; return render('Can’t divide by zero.'); }
    let message = `${label(a)} ${op} ${label(b)} = ${label(result)}`;
    history.push(cards);
    cards = cards.map((c, j) => (j === i ? result : c)).filter((_, j) => j !== picked);
    if (cards.length === 1) message += result.n === 24 && result.d === 1 ? '. You made 24!' : '. Not 24. Undo and try again.';
    picked = op = null;
    render(message);
  }

  $('undo').addEventListener('click', () => {
    if (!history.length) return;
    cards = history.pop();
    picked = op = null;
    render('Back one step.');
  });
  $('new-hand').addEventListener('click', () => { hand = (hand + 1) % HANDS.length; deal(); });
  deal();
}
