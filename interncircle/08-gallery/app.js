import { $, el, action } from '../ui.js';
const photos = [
  {
    group: 'Earth',
    alt: 'A thin blue Earth above the lunar horizon',
    title: 'Earthrise, Apollo 11',
    by: 'NASA',
    source:
      'https://assets.science.nasa.gov/content/dam/science/psd/lunar-science/2023/09/as11-44-6551_orig.jpg',
  },
  {
    group: 'Moon',
    alt: 'Bright full Moon against black space',
    title: 'December moon',
    by: 'NASA / Goddard',
    source:
      'https://assets.science.nasa.gov/dynamicimage/assets/science/cds/general/images/2024/05/christmas2015fullmoon.jpg?crop=faces%2Cfocalpoint&fit=clip&h=3240&w=3240',
  },
  {
    group: 'Mars',
    alt: 'Wind-carved dunes crossed by small ripples on Mars',
    title: 'Ridges in the sand',
    by: 'NASA / JPL-Caltech / University of Arizona',
    source:
      'https://assets.science.nasa.gov/dynamicimage/assets/science/psd/mars/downloadable_items/4/5/45147_5_PIA24036.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1920&w=2560',
  },
  {
    group: 'Earth',
    alt: 'The eye of Hurricane Florence seen from orbit',
    title: 'Florence from above',
    by: 'NASA',
    source:
      'https://assets.science.nasa.gov/dynamicimage/assets/science/esd/climate/internal_resources/details/original/1664_Dm6f1pYX0AM1-aI.jpg?crop=faces%2Cfocalpoint&fit=clip&h=467&w=700',
  },
  {
    group: 'Moon',
    alt: 'Craggy surface of the lunar crater Tycho',
    title: 'The floor of Tycho',
    by: 'NASA / GSFC / Arizona State University',
    source:
      'https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia12/pia12941/PIA12941.jpg?crop=faces%2Cfocalpoint&fit=clip&h=1000&w=1000',
  },
  {
    group: 'Mars',
    alt: 'Dark dunes along the floor of a crater on Mars',
    title: 'Noachis Terra',
    by: 'NASA / JPL-Caltech / University of Arizona',
    source:
      'https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia15/pia15283/PIA15283.jpg?crop=faces%2Cfocalpoint&fit=clip&h=2008&w=2023',
  },
];
photos.forEach((photo, i) => (photo.file = 'images/' + i));
photos.unshift(photos.splice(3, 1)[0]);
const viewer = $('#viewer');
let visible = photos,
  index = 0;
function show(n) {
  index = (n + visible.length) % visible.length;
  const p = visible[index];
  $('#title').textContent = p.title;
  $('#large').onerror = () => {
    if ($('#large').src !== p.source) $('#large').src = p.source;
  };
  $('#large').alt = p.alt;
  $('#large').src = p.file + '.webp';
  $('#credit').textContent = index + 1 + ' of ' + visible.length + ' · ' + p.by;
  if (!viewer.open) viewer.showModal();
}
function render(filter) {
  visible = photos.filter((p) => filter === 'All' || p.group === filter);
  $('#count').textContent = visible.length + ' images';
  $('#gallery').replaceChildren(
    ...visible.map((p, i) => {
      const card = el('figure'),
        btn = action('', () => show(i), 'photo'),
        img = el('img');
      img.width = 640;
      img.height = 480;
      img.loading = i ? 'lazy' : 'eager';
      img.alt = p.alt;
      img.sizes = '(max-width:590px) 90vw,(max-width:850px) 43vw,350px';
      const width = p.file === 'images/3' ? 700 : p.file === 'images/4' ? 1000 : 1024;
      img.srcset = p.file + '-sm.webp 440w, ' + p.file + '.webp ' + width + 'w';
      img.src = p.file + '-sm.webp';
      img.onerror = () => {
        if (img.src !== p.source) {
          img.removeAttribute('srcset');
          img.src = p.source;
        }
      };
      btn.append(img, el('span', p.title));
      const credit = el('a', p.by);
      credit.href = p.source;
      const text = el('figcaption', p.group + ' · ');
      text.append(credit);
      card.append(btn, text);
      return card;
    }),
  );
}
$('#tabs').onclick = (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  for (const b of $('#tabs').children) b.setAttribute('aria-pressed', String(b === e.target));
  render(e.target.textContent);
};
$('#prev').onclick = () => show(index - 1);
$('#next').onclick = () => show(index + 1);
viewer.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') show(index - 1);
  if (e.key === 'ArrowRight') show(index + 1);
};
render('All');
