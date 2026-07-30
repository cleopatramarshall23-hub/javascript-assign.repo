const apiKey = "92fdaf2740b605b139954a032b8c64ff";
const apiBaseUrl = "https://api.openweathermap.org/data/2.5/weather";

const cityQueryBox = document.getElementById("city-query-box");

cityQueryBox.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        executeSearchPipeline();
    }
});

function executeSearchPipeline() {
    let cleanStringValue = cityQueryBox.value.trim();
    if (cleanStringValue !== "") {
        fetchWeatherData(cleanStringValue);
    }
}

const weatherFocalDisplay = document.getElementById("weather-focal-display");
const displayCityHeader = document.getElementById("display-city-header");
const displayConditionDesc = document.getElementById("display-condition-desc");
const displayTemperatureCount = document.getElementById("display-temperature-count");
const displayWeatherGraphic = document.getElementById("display-weather-graphic");
const airMetricPanel = document.getElementById("air-metrics-panel");
const metricRealfeel = document.getElementById("metric-realfeel");
const metricWindspeed = document.getElementById("metric-windspeed");

const hourlyForecastPanel = document.getElementById("hourly-forecast-panel");
const hourlyRaw = document.getElementById("hourly-raw");
const sevenDayContainer = document.getElementById("seven-day-container");
const displayAdvice = document.getElementById("display-advice");

async function fetchWeatherData(cityName) {
    try {
        let safeEncodedCityName = encodeURIComponent(cityName);
        let requestUrl = `${apiBaseUrl}?q=${safeEncodedCityName}&appid=${apiKey}&units=metric`;

        let response = await fetch(requestUrl);

        if (!response.ok) {
            throw new Error("Target location data index properties missing inside meteorological records database tables.");
         }

        let weatherDataPackage = await response.json();
        // Process weather data here
    } catch (error) {
        console.error(error);

        handleDatabaseLookupError(error);
    }
}
  
    function renderDashbpardToInterface(data) {
      displayCityHeader.textcontent = data.name;
      displayConditionDesc.textContent = `current conditions: ${data.weather[0].description}`;
      displayTemperatureCount.textcount.textcontent = `${Math.round(data.main.temp)}`
    }