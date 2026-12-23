import { $, el } from '../ui.js';
import { favourites, star, poster } from './library.js';
import { search } from './api.js';
const query = $('#query'),
  info = $('#info'),
  list = $('#results'),
  params = new URLSearchParams(location.search);
let timer,
  controller,
  revision = 0;
function display(shows, saved = false) {
  list.replaceChildren();
  info.textContent = saved
    ? shows.length + ' saved shows'
    : shows.length
      ? shows.length + ' matches'
      : 'No results. Try a different title.';
  for (const show of shows) {
    const card = el('article', undefined, 'stack'),
      a = el('a'),
      heading = el('h2', show.name);
    heading.style.fontSize = '1.22rem';
    a.href =
      'show.html?id=' +
      show.id +
      '&' +
      (saved ? 'saved=1' : 'q=' + encodeURIComponent(query.value.trim()));
    a.append(poster(show), heading);
    a.style.display = 'grid';
    a.style.gap = '.8rem';
    card.append(
      a,
      el('p', show.premiered?.slice(0, 4) || 'Year unavailable', 'muted'),
      star(show, () => {
        if (saved) display(favourites(), true);
      }),
    );
    list.append(card);
  }
}
function run(delay) {
  const text = query.value.trim(),
    key = ++revision;
  clearTimeout(timer);
  controller?.abort();
  list.replaceChildren();
  history.replaceState(null, '', text ? '?q=' + encodeURIComponent(text) : location.pathname);
  if (text.length < 2) {
    info.textContent = 'Type at least two characters to search.';
    return;
  }
  info.textContent = 'Searching…';
  timer = setTimeout(async () => {
    const local = (controller = new AbortController()),
      deadline = setTimeout(() => local.abort(), 12000);
    try {
      const rows = await search(text, local.signal);
      if (key === revision) display(rows.map((r) => r.show));
    } catch {
      if (key === revision)
        info.textContent = 'Search failed. Check your connection and try again.';
    } finally {
      clearTimeout(deadline);
    }
  }, delay);
}
query.oninput = () => run(360);
$('#find').onsubmit = (event) => {
  event.preventDefault();
  run(0);
};
if (params.has('saved')) display(favourites(), true);
else if (params.has('q')) {
  query.value = params.get('q');
  run(0);
}
