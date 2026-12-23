import { $, el } from '../ui.js';
import { detail } from './api.js';
import { star, poster } from './library.js';
const params = new URLSearchParams(location.search);
$('#back').href = params.has('saved')
  ? './?saved=1'
  : './?q=' + encodeURIComponent(params.get('q') || '');
async function render() {
  try {
    const show = await detail(params.get('id'));
    const box = el('section', undefined, 'stack');
    document.title = show.name + ' • Watchlist';
    const synopsis = show.summary
      ? new DOMParser().parseFromString(show.summary, 'text/html').body.textContent
      : 'Synopsis unavailable.';
    box.append(
      el('p', show.genres.join(' / ') || show.type, 'eyebrow'),
      el('h1', show.name),
      el(
        'p',
        [show.status, show.language, show.premiered?.slice(0, 4)].filter(Boolean).join(' · '),
        'muted',
      ),
      el('p', synopsis),
      star(show),
    );
    if (show.url?.startsWith('https://www.tvmaze.com/')) {
      const a = el('a', 'View on TVmaze ↗');
      a.href = show.url;
      box.append(el('br'), a);
    }
    $('#status').textContent = '';
    $('#show').replaceChildren(box, poster(show));
  } catch {
    $('#status').textContent = 'Unable to load this show. Return to the search or retry.';
  }
}
render();
