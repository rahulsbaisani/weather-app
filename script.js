// Simple Weather App
// Replace 'YOUR_API_KEY' with your OpenWeatherMap API key.
const apiKey = '1079dcf2bdd25a98639060f83807fd5d';

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const weatherCard = document.getElementById('weatherCard');

const cityNameEl = document.getElementById('cityName');
const weatherIconEl = document.getElementById('weatherIcon');
const tempEl = document.getElementById('temp');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');

// Utility: show/hide elements
function show(element){ element.classList.remove('hidden'); }
function hide(element){ element.classList.add('hidden'); }

// Update UI with the fetched weather data
function updateUI(data){
  const { name } = data;
  const { icon, description } = data.weather[0];
  const { temp, humidity } = data.main;
  const { speed } = data.wind;

  cityNameEl.textContent = name;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  weatherIconEl.alt = description;
  tempEl.textContent = `${Math.round(temp)} °C`;
  conditionEl.textContent = description.replace(/\b\w/g, c => c.toUpperCase());
  humidityEl.textContent = `${humidity} %`;
  windEl.textContent = `${speed} m/s`;

  show(weatherCard);
}

// Fetch weather from OpenWeatherMap
async function fetchWeather(city){
  // Validate input and provide immediate feedback
  if(!city){
    errorEl.textContent = 'Please enter a city name.';
    show(errorEl);
    return;
  }

  hide(errorEl);
  hide(weatherCard);
  show(loadingEl);

  try{
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if(!res.ok){
      // If the API returns a message (e.g., "invalid api key"), show it to help debugging
      const msg = data && data.message ? data.message : 'Unable to fetch weather. Try again later.';
      errorEl.textContent = (res.status === 404) ? 'City not found. Please check the spelling.' : msg;
      show(errorEl);
      console.error('Weather API error:', res.status, data);
      return;
    }

    updateUI(data);
  } catch(err){
    console.error('Fetch error:', err);
    errorEl.textContent = 'Network error. Please check your connection.';
    show(errorEl);
  } finally{
    hide(loadingEl);
  }
}

// Event listeners
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  fetchWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter'){
    searchBtn.click();
  }
});

// Optional: load a default city on first open (uncomment to enable)
// fetchWeather('New York');
