import { $, rupee } from '../ui.js';
let annual = false;
const plans = document.querySelectorAll('.plan'),
  toggle = $('#year');
toggle.onclick = () => {
  annual = !annual;
  toggle.setAttribute('aria-checked', String(annual));
  toggle.textContent = annual ? 'Yearly billing' : 'Monthly billing';
  $('#hint').textContent = annual
    ? 'Annual prices include two free months.'
    : 'Prices in INR per month.';
  for (const card of plans) {
    card.querySelector('.price').textContent = rupee(Number(card.dataset.fee) * (annual ? 10 : 1));
    card.querySelector('small').textContent = annual ? '/ year' : '/ month';
  }
};
for (const card of plans)
  card.querySelector('button').onclick = () => {
    const fee = Number(card.dataset.fee);
    $('#heading').textContent = card.querySelector('h2').textContent + ' plan';
    $('#cost').textContent = annual
      ? rupee(fee * 10) + ' per year. Save ' + rupee(fee * 2) + ' each year.'
      : rupee(fee) + ' per month. A full year costs ' + rupee(fee * 12) + '.';
    $('#details').showModal();
  };
