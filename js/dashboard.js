/**
 * Skyline Weather - Dashboard logic
 * Integrates Open-Meteo Geocoding & Weather APIs with session checking and UI updates.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Session Protection verification
    const username = sessionStorage.getItem('username');
    if (!username) {
        window.location.replace('index.html');
        return;
    }

    // Show logged-in username in header
    document.getElementById('username-display').textContent = username;

    // Logout flow
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('username');
        sessionStorage.clear();
        window.location.replace('index.html');
    });

    // DOM Elements
    const searchForm = document.getElementById('search-form');
    const cityInput = document.getElementById('city-input');
    const weatherResults = document.getElementById('weather-results');
    const loader = document.getElementById('loader');
    const errorContainer = document.getElementById('dashboard-error');
    const errorText = errorContainer.querySelector('.error-text');

    // Display targets
    const displayCity = document.getElementById('display-city');
    const displayTime = document.getElementById('display-time');
    const displayIcon = document.getElementById('display-icon');
    const displayTemp = document.getElementById('display-temp');
    const displayCondition = document.getElementById('display-condition');
    const displayWind = document.getElementById('display-wind');
    const displayCode = document.getElementById('display-code');
    const displayLat = document.getElementById('display-lat');
    const displayLon = document.getElementById('display-lon');

    // Map WMO interpretation codes (0-99) to clean icons and text
    const getWeatherCondition = (code) => {
        const wmoMap = {
            0: { desc: 'Clear sky', icon: '☀️' },
            1: { desc: 'Mainly clear', icon: '🌤️' },
            2: { desc: 'Partly cloudy', icon: '⛅' },
            3: { desc: 'Overcast', icon: '☁️' },
            45: { desc: 'Foggy', icon: '🌫️' },
            48: { desc: 'Depositing rime fog', icon: '🌫️' },
            51: { desc: 'Light drizzle', icon: '🌧️' },
            53: { desc: 'Moderate drizzle', icon: '🌧️' },
            55: { desc: 'Dense drizzle', icon: '🌧️' },
            56: { desc: 'Light freezing drizzle', icon: '🌧️❄️' },
            57: { desc: 'Dense freezing drizzle', icon: '🌧️❄️' },
            61: { desc: 'Slight rain', icon: '🌧️' },
            63: { desc: 'Moderate rain', icon: '🌧️' },
            65: { desc: 'Heavy rain', icon: '🌧️' },
            66: { desc: 'Light freezing rain', icon: '🌧️❄️' },
            67: { desc: 'Heavy freezing rain', icon: '🌧️❄️' },
            71: { desc: 'Slight snowfall', icon: '❄️' },
            73: { desc: 'Moderate snowfall', icon: '❄️' },
            75: { desc: 'Heavy snowfall', icon: '❄️' },
            77: { desc: 'Snow grains', icon: '❄️' },
            80: { desc: 'Slight rain showers', icon: '🌦️' },
            81: { desc: 'Moderate rain showers', icon: '🌦️' },
            82: { desc: 'Violent rain showers', icon: '🌦️' },
            85: { desc: 'Slight snow showers', icon: '🌨️' },
            86: { desc: 'Heavy snow showers', icon: '🌨️' },
            95: { desc: 'Thunderstorm', icon: '⛈️' },
            96: { desc: 'Thunderstorm with slight hail', icon: '⛈️🌨' },
            99: { desc: 'Thunderstorm with heavy hail', icon: '⛈️🌨' }
        };
        return wmoMap[code] || { desc: 'Unknown conditions', icon: '🌡️' };
    };

    // Error helper
    const showDashboardError = (message) => {
        errorText.textContent = message;
        errorContainer.classList.remove('hidden');
        
        // Shake animation triggering
        errorContainer.classList.remove('shake-anim');
        void errorContainer.offsetWidth; // force redraw
        errorContainer.classList.add('shake-anim');
    };

    // Hide error helper
    const hideDashboardError = () => {
        errorContainer.classList.add('hidden');
        errorText.textContent = '';
    };

    // Fetch and process weather details
    const fetchWeatherDetails = async (cityQuery) => {
        hideDashboardError();
        weatherResults.classList.add('hidden');
        loader.classList.remove('hidden');

        try {
            // Step 1: Geocoding lookup to translate city to Lat/Lon
            const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`;
            const geocodeResponse = await fetch(geocodeUrl);

            if (!geocodeResponse.ok) {
                throw new Error('Geocoding server responded with an error.');
            }

            const geocodeData = await geocodeResponse.json();

            if (!geocodeData.results || geocodeData.results.length === 0) {
                showDashboardError(`Could not find coordinates for city "${cityQuery}". Check the spelling and try again.`);
                loader.classList.add('hidden');
                return;
            }

            const bestMatch = geocodeData.results[0];
            const { name, country, latitude, longitude } = bestMatch;
            const fullLocationName = country ? `${name}, ${country}` : name;

            // Step 2: Retrieve live weather conditions from Open-Meteo using coords
            const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`;
            const forecastResponse = await fetch(forecastUrl);

            if (!forecastResponse.ok) {
                throw new Error('Forecast server responded with an error.');
            }

            const forecastData = await forecastResponse.json();
            const current = forecastData.current;

            if (!current) {
                throw new Error('Weather data payload is incomplete.');
            }

            // Step 3: Parse dates and map data to visual templates
            const weatherCondition = getWeatherCondition(current.weather_code);
            const reportDate = new Date(current.time);
            const formattedTime = reportDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            // Set UI texts
            displayCity.textContent = fullLocationName;
            displayTime.textContent = formattedTime;
            displayIcon.textContent = weatherCondition.icon;
            displayTemp.textContent = Math.round(current.temperature_2m);
            displayCondition.textContent = weatherCondition.desc;
            displayWind.textContent = `${current.wind_speed_10m} km/h`;
            displayCode.textContent = `WMO ${current.weather_code}`;
            displayLat.textContent = `${latitude.toFixed(4)}° N`;
            displayLon.textContent = `${longitude.toFixed(4)}° E`;

            // Transition UI views
            loader.classList.add('hidden');
            weatherResults.classList.remove('hidden');

        } catch (err) {
            console.error('Weather retrieve failure:', err);
            showDashboardError('Unable to connect to the weather database. Please verify your internet connection and try again.');
            loader.classList.add('hidden');
        }
    };

    // Hook search submission
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const queryVal = cityInput.value.trim();
        if (queryVal) {
            fetchWeatherDetails(queryVal);
        } else {
            showDashboardError('Please specify a city location.');
        }
    });

    // Default load location
    fetchWeatherDetails('New Delhi');
});
