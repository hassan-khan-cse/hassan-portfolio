import { json } from '../ui.js';
const endpoint = 'https://api.tvmaze.com/';
export const search = (q, signal) =>
  json(endpoint + 'search/shows?q=' + encodeURIComponent(q), signal);
export function detail(id) {
  if (!/^\d+$/.test(id || '')) throw new Error('Choose a show from the search results.');
  return json(endpoint + 'shows/' + id, AbortSignal.timeout(12000));
}
