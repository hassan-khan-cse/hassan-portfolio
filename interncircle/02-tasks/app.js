import { $, el, action, save, load } from '../ui.js';
const key = 'hk.daylist.v1',
  input = $('#task');
let tasks = load(key).filter((x) => x && typeof x.text === 'string'),
  filter = 'All';
$('#today').textContent = new Date().toLocaleDateString('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});
function draw() {
  const list = $('#tasks'),
    done = tasks.filter((t) => t.done).length;
  list.replaceChildren();
  $('#summary').textContent = done + ' of ' + tasks.length + ' complete';
  $('#progress').value = tasks.length ? done / tasks.length : 0;
  $('#clear').disabled = done === 0;
  for (const task of tasks) {
    if (filter !== 'All' && task.done !== (filter === 'Done')) continue;
    const item = el('li', undefined, 'spread line'),
      label = el('label'),
      box = el('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.addEventListener('change', () => {
      task.done = box.checked;
      save(key, tasks);
      draw();
      const row = tasks
        .filter((x) => filter === 'All' || x.done === (filter === 'Done'))
        .indexOf(task);
      (list.children[row]?.querySelector('input') || input).focus();
    });
    label.append(box, el('span', task.text, task.done ? 'done' : ''));
    const remove = action('Delete', () => {
      tasks = tasks.filter((t) => t !== task);
      save(key, tasks);
      draw();
      input.focus();
    });
    remove.setAttribute('aria-label', 'Delete ' + task.text);
    item.append(label, remove);
    list.append(item);
  }
  $('#empty').hidden = !!list.childElementCount;
  $('#empty').textContent = tasks.length
    ? 'No tasks match this filter.'
    : 'Add a task to get started.';
}
function select(value) {
  filter = value;
  for (const b of document.querySelectorAll('#filters button'))
    b.setAttribute('aria-pressed', String(b.textContent === filter));
  draw();
}
$('#filters').onclick = (e) => {
  if (e.target.matches('button')) select(e.target.textContent);
};
$('#new').onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.value = '';
    input.reportValidity();
    return;
  }
  tasks.push({ text, done: false });
  save(key, tasks);
  input.value = '';
  select('All');
  input.focus();
};
$('#clear').onclick = () => {
  tasks = tasks.filter((t) => !t.done);
  save(key, tasks);
  draw();
};
draw();
