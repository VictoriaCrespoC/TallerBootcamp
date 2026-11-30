
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const resetBtn = document.querySelector("#resetBtn");

const app = document.querySelector("#app");

// Configuración de la paginación
let limit = 10;
let offset = 0;


// FUNCIONES DE FAVORITOS

// Obtener los favoritos guardados
const getFavorites = () => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
};

// Añadir o eliminar un Pokémon de favoritos
const toggleFavorite = (pokemon) => {
    let favorites = getFavorites();

    const isFavorite = favorites.some(
        (favorite) => favorite.id === pokemon.id
    );

    if (isFavorite) {
        favorites = favorites.filter(
            (favorite) => favorite.id !== pokemon.id
        );
    } else {
        favorites.push(pokemon);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    return !isFavorite;
};


// FUNCIÓN PARA MOSTRAR LAS TARJETAS
const renderPokemons = (pokemonList) => {
    app.innerHTML = "";

    pokemonList.forEach((pokemon) => {
        const card = document.createElement("div");
        card.classList.add("pokemon-card");

        const number = document.createElement("p");
        number.textContent = `#${String(pokemon.id).padStart(3, "0")}`;

        const name = document.createElement("h3");
        name.textContent = pokemon.name;

        const image = document.createElement("img");
        image.src = pokemon.sprites.front_default;
        image.alt = pokemon.name;

        const types = document.createElement("p");
        types.classList.add("pokemon-type");
        types.textContent = pokemon.types
            .map((type) => type.type.name)
            .join(" / ");

        const description = document.createElement("p");
        description.textContent = `Altura: ${pokemon.height / 10} m | Peso: ${pokemon.weight / 10} kg`;

        // Botón de favoritos
        const favoriteBtn = document.createElement("button");

        const isFavorite = getFavorites().some(
            (favorite) => favorite.id === pokemon.id
        );

        favoriteBtn.textContent = isFavorite
            ? "★ Quitar de favoritos"
            : "☆ Añadir a favoritos";

        favoriteBtn.classList.add("favorite-btn");

        if (isFavorite) {
            favoriteBtn.classList.add("is-favorite");
        }

        favoriteBtn.addEventListener("click", () => {
            const added = toggleFavorite(pokemon);

            favoriteBtn.textContent = added
                ? "★ Quitar de favoritos"
                : "☆ Añadir a favoritos";

            favoriteBtn.classList.toggle("is-favorite", added);
        });

        card.append(number, image, name, types, description, favoriteBtn);
        app.append(card);
    });
};


// FUNCIÓN PARA OBTENER LOS POKÉMON DE LA API
const getPokemons = async () => {
    try {
        const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No hemos podido obtener los Pokémon");
        }

        const data = await response.json();

        // Obtenemos los detalles de cada Pokémon
        const pokemonPromises = data.results.map(async (pokemon) => {
            const response2 = await fetch(pokemon.url);

            if (!response2.ok) {
                throw new Error("No hemos podido obtener los datos del Pokémon");
            }

            const pokemonData = await response2.json();

            return pokemonData;
        });

        // Esperamos a que terminen todas las peticiones
        const pokemonDetails = await Promise.all(pokemonPromises);

        // Mostramos las tarjetas
        renderPokemons(pokemonDetails);

    } catch (error) {
        console.error(error.message);
        app.innerHTML = `<p class="error-message">${error.message}</p>`;
    }
};


// FUNCIÓN PARA BUSCAR UN POKÉMON POR SU NOMBRE
const searchPokemon = async () => {
    try {
        const pokemonName = searchInput.value.trim().toLowerCase();

        if (pokemonName === "") {
            app.innerHTML = '<p class="error-message">Escribe el nombre de un Pokémon</p>';
            return;
        }

        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No hemos encontrado ese Pokémon");
        }

        const pokemon = await response.json();

        renderPokemons([pokemon]);

    } catch (error) {
        console.error(error.message);
        app.innerHTML = `<p class="error-message">${error.message}</p>`;
    }
};


// EVENTOS DE LOS BOTONES

// Buscar al hacer clic
searchBtn.addEventListener("click", () => {
    searchPokemon();
});

// Buscar al pulsar Enter
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchPokemon();
    }
});

// Página anterior
prevBtn.addEventListener("click", () => {
    if (offset > 0) {
        offset -= limit;
        getPokemons();
    }
});

// Página siguiente
nextBtn.addEventListener("click", () => {
    offset += limit;
    getPokemons();
});

// Volver al listado inicial
resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    offset = 0;
    getPokemons();
});


// CARGAR LOS POKÉMON AL ABRIR LA PÁGINA
getPokemons();
