const API_KEY = 'a785a24ee1e43b9e0e1cdbf013aa0fae';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// 52 principali città europee: nome italiano → query OpenWeatherMap
export const EUROPEAN_CITIES = {
  Roma:        'Rome,IT',
  Milano:      'Milan,IT',
  Napoli:      'Naples,IT',
  Torino:      'Turin,IT',
  Firenze:     'Florence,IT',
  Venezia:     'Venice,IT',
  Bologna:     'Bologna,IT',
  Palermo:     'Palermo,IT',
  Genova:      'Genoa,IT',
  Bari:        'Bari,IT',
  Parigi:      'Paris,FR',
  Lione:       'Lyon,FR',
  Marsiglia:   'Marseille,FR',
  Bordeaux:    'Bordeaux,FR',
  Tolosa:      'Toulouse,FR',
  Berlino:     'Berlin,DE',
  Monaco:      'Munich,DE',
  Amburgo:     'Hamburg,DE',
  Francoforte: 'Frankfurt,DE',
  Colonia:     'Cologne,DE',
  Londra:      'London,GB',
  Manchester:  'Manchester,GB',
  Edimburgo:   'Edinburgh,GB',
  Madrid:      'Madrid,ES',
  Barcellona:  'Barcelona,ES',
  Siviglia:    'Seville,ES',
  Valencia:    'Valencia,ES',
  Bilbao:      'Bilbao,ES',
  Lisbona:     'Lisbon,PT',
  Porto:       'Porto,PT',
  Amsterdam:   'Amsterdam,NL',
  Rotterdam:   'Rotterdam,NL',
  Bruxelles:   'Brussels,BE',
  Vienna:      'Vienna,AT',
  Graz:        'Graz,AT',
  Zurigo:      'Zurich,CH',
  Ginevra:     'Geneva,CH',
  Stoccolma:   'Stockholm,SE',
  Oslo:        'Oslo,NO',
  Helsinki:    'Helsinki,FI',
  Copenhagen:  'Copenhagen,DK',
  Dublino:     'Dublin,IE',
  Varsavia:    'Warsaw,PL',
  Cracovia:    'Krakow,PL',
  Budapest:    'Budapest,HU',
  Praga:       'Prague,CZ',
  Bucarest:    'Bucharest,RO',
  Sofia:       'Sofia,BG',
  Atene:       'Athens,GR',
  Istanbul:    'Istanbul,TR',
  Kiev:        'Kyiv,UA',
  Mosca:       'Moscow,RU',
};

// ─── Helper (queste funzioni rendono i dati leggibili per l'interfaccia) ────────────────────────────────────────────────────────────────
// converte il codice meteo in emoji
function conditionEmoji(id) {
  if (id >= 200 && id < 300) return '⛈️';
  if (id >= 300 && id < 400) return '🌦';
  if (id >= 500 && id < 600) return '🌧';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫';
  if (id === 800)             return '☀️';
  if (id === 801)             return '🌤';
  if (id === 802)             return '⛅';
  if (id >= 803)              return '☁️';
  return '🌡';
}

// converte i gradi del vento in direzione
function windDegToDir(deg) {
  const dirs = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest'];
  return dirs[Math.round((deg || 0) / 45) % 8];
}

// converte timestamp in ora leggibile
function formatTime(unixTs) {
  const d = new Date(unixTs * 1000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// mette le maiuscole alle parole (cielo coperto -> Cielo Coperto)
function capitalizeWords(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

// ----- PARSING DEI DATI (trasformano i dati grezzi dell'API in strutture pronte per grafici e componenti)

// crea le previsioni 
function parseHourly(currentData, forecastList) {
  const current = {
    time: 'ORA',
    emoji: conditionEmoji(currentData.weather[0].id),
    temp: `${Math.round(currentData.main.temp)}°`,
    active: true,
    hot: currentData.main.temp >= 25,
  };
  const future = forecastList.slice(0, 6).map(item => {
    const d = new Date(item.dt * 1000);
    return {
      time: `${String(d.getHours()).padStart(2, '0')}:00`,
      emoji: conditionEmoji(item.weather[0].id),
      temp: `${Math.round(item.main.temp)}°`,
      active: false,
      hot: item.main.temp >= 25,
    };
  });
  return [current, ...future];
}

// costruisce le previsioni giornaliere
function parseWeekly(forecastList) {
  const dayMap = {};
  forecastList.forEach(item => {
    const dateStr = item.dt_txt.split(' ')[0];
    if (!dayMap[dateStr]) dayMap[dateStr] = { temps: [], ids: [], pops: [] };
    dayMap[dateStr].temps.push(item.main.temp);
    dayMap[dateStr].ids.push(item.weather[0].id);
    dayMap[dateStr].pops.push(item.pop || 0);
  });

  const today = new Date().toISOString().split('T')[0];
  const IT_DAYS = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

  return Object.keys(dayMap)
    .filter(d => d > today)
    .slice(0, 4)
    .map((dateStr, i) => {
      const d = dayMap[dateStr];
      const min = Math.round(Math.min(...d.temps));
      const max = Math.round(Math.max(...d.temps));
      const dominantId = d.ids[Math.floor(d.ids.length / 2)];
      const avgPop = Math.round((d.pops.reduce((a, b) => a + b, 0) / d.pops.length) * 100);
      const dayName = i === 0 ? 'Domani' : IT_DAYS[new Date(dateStr + 'T12:00:00').getDay()];
      return {
        day: dayName,
        emoji: conditionEmoji(dominantId),
        min: `${min}°`,
        max: `${max}°`,
        rain: `${avgPop}%`,
        hot: max >= 25,
      };
    });
}

// genera punti normalizzati per grafico linea (trasforma le temperature in valori tra 0.1 e 0.9)
function parseChartPoints(forecastList) {
  const temps = forecastList.slice(0, 11).map(item => item.main.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  return temps.map(t => (max - t) / range * 0.8 + 0.1);
}

// genera punti normalizzati per grafico a barre
function parseBarPoints(forecastList) {
  const temps = forecastList.slice(0, 7).map(item => item.main.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  return temps.map(t => (t - min) / range * 0.6 + 0.25);
}

// ─── API pubbliche ─────────────────────────────────────────────────────────

// Meteo corrente (leggero) per una città — usato per monitorare tutte le 52 città
async function fetchCurrentWeather(cityKey) {
  const q = encodeURIComponent(EUROPEAN_CITIES[cityKey] || cityKey);
  const res = await fetch(`${BASE_URL}/weather?q=${q}&appid=${API_KEY}&units=metric&lang=it`);
  if (!res.ok) throw new Error(`${cityKey}: ${res.status}`);
  const data = await res.json();
  return {
    country:   data.sys.country,
    temp:      `${Math.round(data.main.temp)}°`,
    condition: capitalizeWords(data.weather[0].description),
    emoji:     conditionEmoji(data.weather[0].id),
    humidity:  `${data.main.humidity}%`,
  };
}

// Scarica meteo corrente per tutte le 52 città europee (per trovare min/max)
export async function fetchCurrentWeatherForAll() {
  const results = await Promise.allSettled(
    Object.keys(EUROPEAN_CITIES).map(city =>
      fetchCurrentWeather(city).then(data => ({ city, data }))
    )
  );
  const allTemps = {};
  results.forEach(r => {
    if (r.status === 'fulfilled') allTemps[r.value.city] = r.value.data;
  });
  return allTemps;
}

// Dati completi (corrente + forecast 5gg) per una singola città preferita
export async function fetchCityFullData(cityKey) {
  const q = encodeURIComponent(EUROPEAN_CITIES[cityKey] || cityKey);
  const [curRes, foreRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?q=${q}&appid=${API_KEY}&units=metric&lang=it`),
    fetch(`${BASE_URL}/forecast?q=${q}&appid=${API_KEY}&units=metric&lang=it`),
  ]);
  if (!curRes.ok || !foreRes.ok) throw new Error(`Errore fetch per ${cityKey}`);
  const [current, forecast] = await Promise.all([curRes.json(), foreRes.json()]);

  return {
    country:     current.sys.country,
    temp:        `${Math.round(current.main.temp)}°`,
    feels:       `${Math.round(current.main.feels_like)}°`,
    max:         `${Math.round(current.main.temp_max)}°`,
    min:         `${Math.round(current.main.temp_min)}°`,
    condition:   capitalizeWords(current.weather[0].description),
    emoji:       conditionEmoji(current.weather[0].id),
    humidity:    `${current.main.humidity}%`,
    wind:        `${Math.round((current.wind.speed || 0) * 3.6)} km/h`,
    windDir:     windDegToDir(current.wind.deg),
    sunset:      formatTime(current.sys.sunset),
    hourly:      parseHourly(current, forecast.list),
    weekly:      parseWeekly(forecast.list),
    chartPoints: parseChartPoints(forecast.list),
    barPoints:   parseBarPoints(forecast.list),
  };
}

// Dati completi per una lista di città (usato all'avvio per i preferiti)
export async function fetchFullDataForCities(cityKeys) {
  const results = await Promise.allSettled(
    cityKeys.map(city => fetchCityFullData(city).then(data => ({ city, data })))
  );
  const weatherData = {};
  results.forEach(r => {
    if (r.status === 'fulfilled') weatherData[r.value.city] = r.value.data;
  });
  return weatherData;
}
