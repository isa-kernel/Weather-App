const apiKey = 'a4a525e47e66460d9f2a9b1a80b72678'; 
const weatherDiv = document.getElementById('weather');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const cityInput = document.getElementById('cityInput');

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    weatherDiv.innerHTML = 'Please enter a city name.';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();
    
    weatherDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>Temperature: ${data.main.temp} °C</p>
      <p>Weather: ${data.weather[0].main} - ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `Error: ${error.message}`;
  }
}

getWeatherBtn.addEventListener('click', getWeather);

// Optional: Press "Enter" to fetch weather
cityInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') getWeather();
});