// Resolve shared project links inside the portfolio's own GitHub Pages folder.
const pages = new Set(['daylist', 'pocketbook', 'watchlist']);
function route() {
  const fragment = location.hash;
  if (!fragment.startsWith('#/')) return;
  const slug = fragment.slice(2);
  location.replace(pages.has(slug) ? slug + '.html' : '404.html');
}
window.addEventListener('hashchange', route);
route();
