import { $, el, json } from '../ui.js';
const locations = 'https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=';
const forecast =
  'https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=5&timezone=auto';
const degrees = (n) => (typeof n === 'number' ? Math.round(n) + '°' : '—');
function describe(code) {
  if (code === 0) return '☀️ Clear';
  if (code === 1 || code === 2) return '🌤️ Partly cloudy';
  if (code === 3) return '☁️ Overcast';
  if (code === 45 || code === 48) return '🌫️ Fog';
  if (code >= 51 && code <= 57) return '🌦️ Drizzle';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '❄️ Snow';
  if (code >= 95) return '⛈️ Thunderstorms';
  if (code >= 61 && code <= 82) return '🌧️ Rain';
  return 'Conditions unavailable';
}
let active;
async function search() {
  active?.abort();
  const request = (active = new AbortController()),
    city = $('#city').value.trim();
  $('#results').hidden = true;
  if (!city || city.length < 2 || !/[\p{L}]/u.test(city)) {
    $('#notice').textContent = 'Enter a city name with two or more characters.';
    return;
  }
  $('#notice').textContent = 'Checking local conditions…';
  const timer = setTimeout(() => request.abort(), 14000);
  try {
    const { results } = await json(locations + encodeURIComponent(city), request.signal);
    if (active !== request) return;
    if (!results?.length) {
      $('#notice').textContent = 'No match. Check the spelling or try a nearby city.';
      return;
    }
    const place = results[0];
    const { current, daily, timezone_abbreviation } = await json(
      forecast + '&latitude=' + place.latitude + '&longitude=' + place.longitude,
      request.signal,
    );
    if (request !== active) return;
    if (!current || daily?.time?.length !== 5) throw new Error('Incomplete forecast.');
    $('#location').textContent = [place.name, place.country].filter(Boolean).join(', ');
    $('#date').textContent = current.time.replace('T', ' · ') + ' ' + timezone_abbreviation;
    $('#temp').textContent = degrees(current.temperature_2m) + 'C';
    $('#condition').textContent = describe(current.weather_code);
    $('#days').replaceChildren(
      ...daily.time.map((date, i) => {
        const day = el('div', undefined, 'panel stack');
        const title = i
          ? new Date(date + 'T12:00:00').toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
            })
          : 'Today';
        day.append(
          el('strong', title),
          el('p', describe(daily.weather_code[i])),
          el(
            'b',
            degrees(daily.temperature_2m_max[i]) + ' / ' + degrees(daily.temperature_2m_min[i]),
          ),
        );
        return day;
      }),
    );
    $('#results').hidden = false;
    $('#notice').textContent = '';
  } catch (e) {
    if (request === active)
      $('#notice').textContent = 'Forecast unavailable. Check the connection and try again.';
  } finally {
    clearTimeout(timer);
  }
}
$('#cities').onclick = (e) => {
  if (e.target.matches('button')) {
    $('#city').value = e.target.textContent;
    search();
  }
};
$('#search').onsubmit = (e) => {
  e.preventDefault();
  search();
};
search();
