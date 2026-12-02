/*export function weatherActual () {
    const weatherLocation = document.getElementById("weather-location");

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            //si conseguimos la ubicación:
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                console.log("Latitud: ", latitude);
                console.log("longitud: ", longitude);

                weatherLocation.innerHTML = `
                <p>Latitud: ${latitude}</p>
                <p>Longitud: ${longitude}</p>
                `;
            },
            //si ocurre algún error
            (error) => {
                console.error("Eror de geolocalización: ", error);
                weatherLocation.innerHTML = `
                <p>No se ha podido obtener tu ubicación.</p>`;
            }
        );
    } else {
        weatherLocation.innerHTML = `
        <p>Tu navegador no admite geolocaclización.</p>`;
    }
};*/








//boton para buscar tiempo en otra ubicación

export function weatherManual() {
    const weatherForm = document.getElementById("weather-form");
    const cityInput = document.getElementById("city-input");

    weatherForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const city = cityInput.value.trim();

        console.log("Ciudad introducida: ", city);
    });
};
