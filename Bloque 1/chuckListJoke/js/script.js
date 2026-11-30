const fetchJoke = document.getElementById("fetchJoke");
const jokeList = document.querySelector("#jokeList");
const deleteAll = document.querySelector("#deleteAll");

let jokes = [];

// Guardar los chistes en LocalStorage
function saveJokes() {
    localStorage.setItem("jokes", JSON.stringify(jokes));
}

// Mostrar los chistes en el DOM
function renderJokes() {
    jokeList.innerHTML = ""; //Me elimina el contenido de ul antes de añadir nuevamente el contenido actual para evitar duplicarlo

    jokes.forEach((joke, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const button = document.createElement("button");

        span.textContent = joke;
        button.textContent = "Eliminar";

        //Eliminar un chiste individual
        button.addEventListener("click", () => {
            jokes.splice(index, 1); //index es lo que quieres eliminar y 1 el numero de elementos que eliminas desde ese punto
            saveJokes();
            renderJokes();
        });

        li.appendChild(span);
        li.appendChild(button);
        jokeList.appendChild(li);
    });
}

// Obtener un chiste de la API
async function getJoke() {
    try {
        const response = await fetch(
            "https://api.chucknorris.io/jokes/random"
        );

        if (!response.ok) {
            throw new Error("Error al obtener el chiste");
        }

        const data = await response.json();

        jokes.push(data.value);

        saveJokes();
        renderJokes();

    } catch (error) {
        console.error("Error:", error);
    }
}

// Recuperar los chistes al cargar la página
function loadJokes() {
    const savedJokes = localStorage.getItem("jokes");

    if (savedJokes !== null) {
        jokes = JSON.parse(savedJokes);
    }

    renderJokes();
}

// Eliminar todos los chistes
function deleteAllJokes() {
    jokes = [];
    saveJokes();
    renderJokes();
}

// Eventos
fetchJoke.addEventListener("click", getJoke);
deleteAll.addEventListener("click", deleteAllJokes);

// Inicialización
loadJokes();

