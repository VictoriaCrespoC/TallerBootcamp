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

 








//boton para buscar tiempo en otra ubicación

export function weatherManual() {
    const weatherForm = document.getElementById("weather-form");
    const cityInput = document.getElementById("city-input");

    if (!weatherForm || !cityInput) return;

    weatherForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const city = cityInput.value.trim();

        console.log("Ciudad introducida: ", city);
    });
};
