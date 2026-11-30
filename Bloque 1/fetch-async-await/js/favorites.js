
const favoritesApp = document.querySelector("#favoritesApp");


// OBTENER LOS FAVORITOS GUARDADOS
const getFavorites = () => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
};


// ELIMINAR UN POKÉMON DE FAVORITOS
const removeFavorite = (pokemonId) => {
    let favorites = getFavorites();

    favorites = favorites.filter(
        (pokemon) => pokemon.id !== pokemonId
    );

    localStorage.setItem("favorites", JSON.stringify(favorites));
};


// MOSTRAR LOS POKÉMON FAVORITOS
const renderFavorites = () => {
    favoritesApp.innerHTML = "";

    const favorites = getFavorites();

    // Comprobar si hay favoritos
    if (favorites.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Todavía no tienes Pokémon favoritos.";
        message.classList.add("error-message");

        favoritesApp.append(message);
        return;
    }

    favorites.forEach((pokemon) => {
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

        // Botón para eliminar de favoritos
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "★ Quitar de favoritos";
        removeBtn.classList.add("favorite-btn", "is-favorite");

        removeBtn.addEventListener("click", () => {
            removeFavorite(pokemon.id);
            renderFavorites();
        });

        card.append(number, image, name, types, description, removeBtn);
        favoritesApp.append(card);
    });
};

renderFavorites();
