export const $ = (selector) => document.querySelector(selector);
export function el(tag, text, cls = '') {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
export function action(label, handler, cls = 'ghost mini') {
  const b = el('button', label, cls);
  b.type = 'button';
  b.addEventListener('click', handler);
  return b;
}
export function load(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
export function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    alert('Storage is unavailable. Changes only apply to this tab.');
    return false;
  }
}
export const rupee = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n);
export async function json(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok)
    throw new Error('Service unavailable (' + response.status + '). Try again in a moment.');
  return response.json();
}
