import { $, el, action, load, save, rupee } from '../ui.js';
const key = 'hk.pocket.v1',
  form = $('#entry'),
  money = (n) => rupee(n / 100);
let entries = load(key).filter(
    (x) => x && Number.isSafeInteger(x.amount) && x.amount > 0 && typeof x.label === 'string',
  ),
  editing = null;
function reset() {
  editing = null;
  form.reset();
  $('#cancel').hidden = true;
  $('#heading').textContent = 'New entry';
  $('#save').textContent = 'Add entry';
}
function edit(x) {
  editing = x;
  $('#kind').value = x.kind;
  $('#category').value = x.category;
  $('#label').value = x.label;
  $('#amount').value = (x.amount / 100).toFixed(2);
  $('#heading').textContent = 'Edit entry';
  $('#save').textContent = 'Save changes';
  $('#cancel').hidden = false;
  $('#label').focus();
}
function commit() {
  save(key, entries);
  reset();
  render();
}
function render() {
  let income = 0,
    spent = 0;
  const grouping = new Map();
  $('#sample').hidden = !!entries.length;
  $('#entries').replaceChildren();
  for (const item of entries) {
    const { kind, label, amount, category } = item,
      expense = kind === 'Expense';
    if (expense) {
      spent += amount;
      grouping.set(category, (grouping.get(category) || 0) + amount);
    } else income += amount;
    const line = el('article', undefined, 'spread line'),
      desc = el('div', undefined, 'grow'),
      buttons = el('div', undefined, 'actions');
    desc.append(el('strong', label), el('p', category + ' · ' + kind, 'muted'));
    const change = action('Edit', () => edit(item)),
      del = action('Delete', () => {
        entries = entries.filter((x) => x !== item);
        commit();
      });
    change.setAttribute('aria-label', 'Edit ' + label);
    del.setAttribute('aria-label', 'Delete ' + label);
    buttons.append(change, del);
    line.append(desc, el('b', (expense ? '−' : '+') + money(amount)), buttons);
    $('#entries').append(line);
  }
  [income - spent, income, spent].forEach((n, i) => ($('#s' + i).textContent = money(n)));
  $('#count').textContent = 'Entries (' + entries.length + ')';
  $('#chart').replaceChildren();
  if (!spent) $('#chart').append(el('p', 'Add an expense to see the breakdown.', 'muted'));
  for (const [cat, cost] of [...grouping].sort((a, b) => b[1] - a[1])) {
    const label = el('div', undefined, 'spread'),
      bar = el('div', undefined, 'bar'),
      fill = el('span'),
      percent = (cost / spent) * 100;
    label.append(el('strong', cat), el('span', money(cost) + ' · ' + percent.toFixed(1) + '%'));
    fill.style.width = percent + '%';
    bar.setAttribute('aria-hidden', 'true');
    bar.append(fill);
    $('#chart').append(label, bar);
  }
}
form.onsubmit = (e) => {
  e.preventDefault();
  const amount = Math.round(Number($('#amount').value) * 100),
    label = $('#label').value.trim();
  if (!label || !Number.isSafeInteger(amount) || amount < 1) return;
  const x = { kind: $('#kind').value, category: $('#category').value, amount, label };
  if (editing) entries = entries.map((old) => (old === editing ? x : old));
  else entries.unshift(x);
  commit();
};
$('#cancel').onclick = reset;
$('#sample').onclick = () => {
  if (entries.length) return;
  entries = [
    ['Print order', 'Projects', 2300],
    ['Part-time work', 'Salary', 6200],
    ['Train pass', 'Travel', 700],
    ['Lunch', 'Food', 130],
    ['Groceries', 'Food', 740],
    ['Room share', 'Rent', 3200],
    ['Reference book', 'Learning', 550],
    ['Tea', 'Food', 20],
    ['Bus fare', 'Travel', 35],
    ['Paper', 'Projects', 150],
  ].map(([label, category, n], i) => ({
    label,
    category,
    kind: i < 2 ? 'Income' : 'Expense',
    amount: n * 100,
  }));
  commit();
};
render();
