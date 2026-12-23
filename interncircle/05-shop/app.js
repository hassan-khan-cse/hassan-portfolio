import { $, el, rupee, action } from '../ui.js';
const products = [
  {
    id: 'art-1',
    name: 'Morning light',
    bg: '#ffd48a',
    ink: '#b93819',
    line: '#1d3732',
    price: 450,
  },
  { id: 'art-2', name: 'Interchange', bg: '#cde0e4', ink: '#124d63', line: '#e5aa62', price: 550 },
  { id: 'art-3', name: 'High tide', bg: '#e1dfbc', ink: '#2f5741', line: '#16382b', price: 650 },
  { id: 'art-4', name: 'The long way', bg: '#e8cbc2', ink: '#813c51', line: '#5b2638', price: 400 },
  { id: 'art-5', name: 'North window', bg: '#dad5ea', ink: '#4334a1', line: '#1d2047', price: 750 },
  { id: 'art-6', name: 'In bloom', bg: '#ffdea8', ink: '#d75041', line: '#612d16', price: 500 },
];
const cart = new Map();
const find = (id) => products.find((p) => p.id === id);
function adjust(id, delta) {
  const qty = (cart.get(id) || 0) + delta;
  if (qty > 0) cart.set(id, qty);
  else cart.delete(id);
  render();
}
function render(preview = false) {
  let count = 0,
    total = 0;
  const items = $('#items');
  items.replaceChildren();
  for (const [id, qty] of cart) {
    const p = find(id),
      sub = p.price * qty;
    count += qty;
    total += sub;
    const row = el('div', undefined, 'stack line');
    const line = el('div', undefined, 'spread');
    line.append(el('strong', p.name + ' × ' + qty), el('span', rupee(sub)));
    row.append(line);
    if (!preview) {
      const controls = el('div', undefined, 'actions');
      for (const [label, n] of [
        ['−', -1],
        ['+', 1],
        ['Remove', -qty],
      ]) {
        const b = action(label, () => {
          adjust(id, n);
          $('#preview').disabled ? $('#cart form button').focus() : $('#preview').focus();
        });
        b.setAttribute(
          'aria-label',
          { '−': 'Decrease', '+': 'Increase', Remove: 'Remove' }[label] + ' ' + p.name,
        );
        controls.append(b);
      }
      row.append(controls);
    }
    items.append(row);
  }
  if (!count) items.append(el('p', 'Choose a print to start your order.', 'empty'));
  $('#open').textContent = 'Cart (' + count + ')';
  $('#msg').textContent = count
    ? count + ' print' + (count === 1 ? '' : 's') + ' in cart · ' + rupee(total)
    : 'Your cart is empty.';
  $('#sum').replaceChildren(el('b', 'Total'), el('b', rupee(total)));
  $('#preview').disabled = !count;
  $('#title').textContent = preview ? 'Checkout preview' : 'Your cart';
  $('#preview').textContent = preview ? 'Edit cart' : 'Preview checkout';
  $('#preview').onclick = () => render(!preview);
}
products.forEach((p, i) => {
  const card = el('article', undefined, 'stack'),
    poster = el('div', undefined, 'print');
  poster.style.background =
    'radial-gradient(circle at ' +
    (30 + i * 7) +
    '% 36%, ' +
    p.ink +
    ' 0 19%,transparent 19.3%),repeating-radial-gradient(ellipse at ' +
    (i % 2 ? 92 : 12) +
    '% 68%, ' +
    p.line +
    ' 0 4px, transparent 5px 13px),' +
    p.bg;
  poster.append(el('b', String(i + 1).padStart(2, '0')));
  const detail = el('div', undefined, 'spread');
  detail.append(el('h2', p.name), el('b', rupee(p.price)));
  const add = action('Add to cart', () => adjust(p.id, 1), '');
  add.setAttribute('aria-label', 'Add to cart · ' + p.name);
  card.append(poster, detail, add);
  $('#products').append(card);
});
$('#open').onclick = () => {
  render();
  $('#cart').showModal();
};
render();
