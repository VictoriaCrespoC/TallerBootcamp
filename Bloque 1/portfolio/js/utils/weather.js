//Consultar Weather API
async function getWeather(location) {
    const API_KEY = "8f96419aee4a4c86abd102458262611";

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&lang=es`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No se ha podido obtener el tiempo");
        }

        const data = await response.json();
        const city = data.location.name;
        const temperature = data.current.temp_c;
        const icon = data.current.condition.icon;

        document.getElementById("weather-city").textContent = city;
        document.getElementById("weather-temp").textContent = `${temperature} °C`;
        const weatherIcon = document.getElementById("weather-icon");
        weatherIcon.src = `https:${icon}`;
        weatherIcon.alt = data.current.condition.text;
        weatherIcon.hidden = false;

        console.log(data);

    } catch (error) {
        console.error("Error al consultar el tiempo:", error);
    }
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

            if (error.code === error.PERMISSION_DENIED) {
                weatherCity.textContent = "No has permitido acceder a tu ubicación. Puedes consultar el tiempo introduciendo una ciudad.";
            } else {
                weatherCity.textContent = "No se ha podido obtener tu ubicación. Puedes consultar el tiempo introduciendo una ciudad.";
            }
        }
    );

};   

 








//boton para buscar tiempo en otra ubicación. Hacer el weather widget funcional para cualquiera que visita la página sin mostrar mi API key
//OpenMeteo API
export function weatherManual () {
    const weatherForm = document.getElementById("weather-form");
    const cityInput = document.getElementById("city-input");

    if (!weatherForm || !cityInput) return;
    weatherForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const city = cityInput.value.trim();

        const ubicacion = await getCoordinates (city);
        console.log(ubicacion);
        weatherForecast(
            city,
            ubicacion.latitude,
            ubicacion.longitude
        );
    });
}
//Obtiene las coordenadas de la ciudad que recibe de weatherManual
export async function getCoordinates (city) {
    const coordinates = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=es&format=json`;
    const geocoding = await fetch(coordinates);

    if (!geocoding.ok){
        throw new Error("No se ha podido obtener el tiempo");
    };

    const localizacion = await geocoding.json();
    //Si no encuentra la ciudad:
    if (!localizacion.results || localizacion.results.length === 0) {
        throw new Error("No se ha encontrado esa ciudad");
    };

    const latitud = localizacion.results[0].latitude;
    const longitud = localizacion.results[0].longitude;

    return {
        latitude: latitud,
        longitude: longitud
    };
}

//Pinta el resultado en base a los datos que recibe de getCoordinates
export async function weatherForecast (city, latitude, longitude) {
    const weatherSearch = document.getElementById("weather-search-result");
    if (!weatherSearch) return;
    const link = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`;

    try {    
        const response = await fetch(link);
        if(!response.ok){
            throw new Error("No se han podido obtener los datos metereológicos. Error:", error);
        };

        const data = await response.json();

        const temp = data.current.temperature_2m;
        const weatherCode = data.current.weather_code;

        let icon = "";

        if (weatherCode === 0) {
            icon = "☀️";
        } else if (weatherCode === 1 || weatherCode === 2) {
            icon = "🌤️";
        } else if (weatherCode === 3) {
            icon = "☁️";
        } else if (weatherCode === 45 || weatherCode === 48) {
            icon = "🌫️";
        } else if (weatherCode >= 51 && weatherCode <= 67) {
            icon = "🌧️";
        } else if (weatherCode >= 71 && weatherCode <= 77) {
            icon = "❄️";
        } else if (weatherCode >= 80 && weatherCode <= 82) {
            icon = "🌦️";
        } else if (weatherCode >= 95) {
            icon = "⛈️";
        } else {
            icon = "🌡️";
        }

        weatherSearch.innerHTML = `
            <h4>${city}</h4>
            <p id="weather-temp">${temp} °C</p>
            <p class="emoti-tiempo" id="weather-icon">${icon}</p>
        `;

    } catch (error) {
        console.error("Error al consultar el tiempo:", error);
        weatherSearch.textContent = "No se ha podido consultar el tiempo de esta ciudad.";
    };
};


