import { el, action, load, save } from '../ui.js';
const key = 'hk.tv.v1';
let shows = load(key).filter((s) => Number.isInteger(s?.id));
export const favourites = () => shows;
export function star(show, changed = () => {}) {
  const active = () => shows.some((s) => s.id === show.id);
  const b = action(
    '',
    () => {
      if (active()) shows = shows.filter((s) => s.id !== show.id);
      else
        shows.push({ id: show.id, name: show.name, image: show.image, premiered: show.premiered });
      save(key, shows);
      refresh();
      changed();
    },
    'mini',
  );
  function refresh() {
    b.textContent = active() ? 'Saved ♥' : 'Save ♡';
    b.setAttribute('aria-label', b.textContent + ' ' + show.name);
    b.setAttribute('aria-pressed', String(active()));
  }
  refresh();
  return b;
}
export function poster(show) {
  const fallback = el('div', 'No poster', 'poster');
  if (!show.image?.medium?.startsWith('https://')) return fallback;
  const image = el('img', undefined, 'poster');
  image.alt = '';
  image.width = 210;
  image.height = 315;
  image.loading = 'lazy';
  image.onerror = () => image.replaceWith(fallback);
  image.src = show.image.medium;
  return image;
}
