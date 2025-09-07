const apiKey = "629e697d31ca73c734e7958689ccf222";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weather");
const forecastDiv = document.getElementById("forecast");
const forecastTitle = document.getElementById("forecastTitle");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeatherByCity(city);
});

async function getWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url, city);
}

async function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

async function fetchWeather(url, cityName = null) {
  try {
    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    forecastDiv.classList.add("hidden");
    forecastTitle.classList.add("hidden");

    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      alert("City not found!");
      loading.classList.add("hidden");
      return;
    }

    document.getElementById("city").innerText = cityName || `${data.name}, ${data.sys.country}`;
    document.getElementById("temp").innerText = `🌡️ ${data.main.temp}°C`;
    document.getElementById("condition").innerText = data.weather[0].description;
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherCard.classList.remove("hidden");

    const resForecast = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${data.name}&appid=${apiKey}&units=metric`
    );
    const forecastData = await resForecast.json();

    forecastDiv.innerHTML = "";
    const daily = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));
    daily.slice(0, 3).forEach(day => {
      const card = document.createElement("div");
      card.classList.add("forecast-card");
      card.innerHTML = `
        <h4>${new Date(day.dt_txt).toLocaleDateString()}</h4>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" />
        <p>${day.main.temp}°C</p>
        <p>${day.weather[0].description}</p>
      `;
      forecastDiv.appendChild(card);
    });

    forecastTitle.classList.remove("hidden");
    forecastDiv.classList.remove("hidden");
  } catch (error) {
    alert("Error fetching weather data");
  } finally {
    loading.classList.add("hidden");
  }
}

window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => getWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
      () => getWeatherByCity("Lahore")
    );
  } else {
    getWeatherByCity("Lahore");
  }
};
