const apiKey = '1101244ef8afb25f8d04d31d9fb1c8fe';
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const geoBtn = document.getElementById('geo-btn');
const weatherCard = document.getElementById('weatherCard');
const errorMsg = document.getElementById('errorMsg');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('description');
const humidEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const iconEl = document.getElementById('weather-icon');
const themeToggle = document.getElementById('theme-toggle');

// Theme toggling
themeToggle.addEventListener('change', () => {
  document.documentElement.setAttribute('data-theme', themeToggle.checked ? 'dark' : 'light');
});

// Get weather by city name
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) return showError('Please enter a city name.');
  fetchWeather(city);
});

// Get weather by geolocation
geoBtn.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
    }, () => showError('Unable to access location.'));
  } else showError('Geolocation not supported.');
});

async function fetchWeather(city) {
  resetDisplay();
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    showError(err.message);
  }
}

async function fetchWeatherByCoords(lat, lon) {
  resetDisplay();
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
    if (!res.ok) throw new Error('Location not found');
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    showError(err.message);
  }
}

function displayWeather(data) {
  const weather = data.weather[0].main.toLowerCase();
  applyBackground(weather);

  errorMsg.classList.add('hidden');
  weatherCard.classList.remove('hidden');

  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  descEl.textContent = data.weather[0].description;
  humidEl.textContent = data.main.humidity;
  windEl.textContent = data.wind.speed;
  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function showError(msg) {
  weatherCard.classList.add('hidden');
  errorMsg.textContent = msg;
  errorMsg.classList.remove('hidden');
}

function resetDisplay() {
  errorMsg.classList.add('hidden');
  weatherCard.classList.add('hidden');
}

function applyBackground(weatherType) {
  let bg;
  switch (weatherType) {
    case 'clear': bg = 'linear-gradient(to right, #fefcea, #f1da36)'; break;
    case 'clouds': bg = 'linear-gradient(to right, #d7d2cc, #304352)'; break;
    case 'rain': bg = 'linear-gradient(to right, #4e54c8, #8f94fb)'; break;
    case 'snow': bg = 'linear-gradient(to right, #e6dada, #274046)'; break;
    case 'thunderstorm': bg = 'linear-gradient(to right, #141e30, #243b55)'; break;
    default: bg = 'linear-gradient(to right, #c0e8ff, #fdd9ff)';
  }
  document.body.style.background = bg;
}
