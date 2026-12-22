//Mostrar errores 
function showWeatherError(message) {
    const weatherLocation = document.getElementById("weather-location");
    const weatherHourly = document.getElementById("weather-hourly");

    if (!weatherLocation) return;

    weatherLocation.innerHTML = `
        <p class="weather-error">${message}</p>
    `;

    if (weatherHourly) {
        weatherHourly.innerHTML = "";
    }
}

// Consultar Weather API
async function getWeather(location) {
    const API_KEY = "8f96419aee4a4c86abd102458262611";

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}&days=1&lang=es`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No se ha podido obtener el tiempo");
        }

        const data = await response.json();

        currentWeather(data);
        hourlyForecast(data);

    } catch (error) {
        console.error("Error al consultar el tiempo:", error);
        showWeatherError("No ha sido posible cargar la información meteorológica. Inténtalo más tarde.");
    }
};

// Mostrar el tiempo actual
function currentWeather(data) {
    const city = data.location.name;
    const country = data.location.country;
    const temperature = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;
    const humidity = data.current.humidity;
    const precipitation = data.current.precip_mm;
    const wind = data.current.wind_kph;

    const weatherLocation = document.getElementById("weather-location");

    if(!weatherLocation) {
        return;
    }

    weatherLocation.innerHTML = `
        <article class="tarjeta-weather">
        <div class="general">
        <h3>${city}, ${country}</h3>
        <div class="weather-current">
            <p class="weather-temp">${temperature} °C</p>
            <img src="https:${icon}" alt="${condition}">
            <p>${condition}</p>
        </div>
        </div>

        <div class="weather-details general">
            <p>Precipitaciones: ${precipitation} mm</p>
            <p>Humedad: ${humidity}%</p>
            <p>Viento: ${wind} km/h</p>
        </div>
        </article>
    `;
};

// Mostrar la previsión por horas
function hourlyForecast(data) {
    const hourly = data.forecast.forecastday[0].hour;
    const weatherHourly = document.getElementById("weather-hourly");

    if(!weatherHourly) {
        return;
    }

    weatherHourly.innerHTML = hourly.map((hour) => `
        <div class="weather-hour">
            <p>${hour.time.split(" ")[1]}</p>
            <img src="https:${hour.condition.icon}" alt="${hour.condition.text}">
            <p>${hour.temp_c} °C</p>
        </div>
    `).join("");
};

//Solicitar permiso de ubicación y mostrar errores
export function weatherActual () {
    const weatherLocation = document.getElementById("weather-location");
    if (!weatherLocation) return;
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const location = `${lat},${lon}`;

            getWeather(location);
        },
        (error) => {
            const weatherCity = document.getElementById("weather-city");
            console.warn(error);
            weatherCity.textContent = "No has permitido acceder a tu ubicación.";
            getWeather("Madrid");
           
        }
    );

};   

 