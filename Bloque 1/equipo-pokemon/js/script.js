const STORAGE_KEY = "pokedex"
let miEquipo = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
let pokemonActual = null
// const baseUrl = `https://pokeapi.co/api/v2/pokemon`

const formBuscar = document.getElementById("form-buscar")
const inputPokemon = document.getElementById("input-pokemon")
const btnBuscar = document.getElementById("btn-buscar")
const estadoApiEl = document.getElementById("estado-api")
const visorPokemonEl = document.getElementById("visor-pokemon")

const estadoCapturaEl = document.getElementById("estado-captura")
const gridEquipoEl = document.getElementById("grid-equipo")
const contadorEquipoEl = document.getElementById("contador-equipo")
const btnVaciar = document.getElementById("btn-vaciar")

async function buscarPokemon(nombre) {
  estadoApiEl.className = "banner-estado"
  estadoApiEl.textContent = `Buscando a "${nombre} en PokéAPI..."`
  visorPokemonEl.innerHTML = ""
  btnBuscar.disabled = true

  try {
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`
    // const response = await fetch(`${baseUrl}/${nombre.toLowerCase()}`)
    const response = await fetch(url)
    // console.log(response)
    if (!response.ok) {
      if (response.status === "404") {
        throw new Error(
          `No existe ningún Pokémon llamado "${nombre}" - Error 404`,
        )
      }

      throw new Error(`Error del servidor: ${response.status}`)
    }

    const data = await response.json()
    console.log(data)
    const pokemonLimpio = {
      id: data.id,
      nombre: data.name,
      imagen:
        data.sprites.other["official-artwork"].front_default ||
        data.sprites.front_default,
      tipos: data.types.map((item) => item.type.name),
      hp: data.stats[0].base_stat,
      altura: data.height,
      peso: data.weight,
    }

    estadoApiEl.textContent = `¡${pokemonLimpio.nombre.toUpperCase()} encontrado!`
    estadoApiEl.classList.add("exito")
    pintarTarjetaPokemon(pokemonLimpio)
  } catch (error) {
    estadoApiEl.textContent = error.message
    estadoApiEl.classList.add("error")
  } finally {
    btnBuscar.disabled = false
  }
}

function pintarTarjetaPokemon(pokemon) {
  pokemonActual = pokemon
  visorPokemonEl.innerHTML = `
    <article class="card-pokemon-destacado">
      <img src="${pokemon.imagen}" alt="${pokemon.nombre}" />
      <div class="info-pokemon">
        <span class="numero-poke">#${String(pokemon.id).padStart(3, "0")}</span>
        <h3 class="nombre-poke">${pokemon.nombre}</h3>
        <div class="tipos">
          ${pokemon.tipos.map((t) => `<span class="badge-tipo">${t}</span>`).join("")}
        </div>
        <div class="stats-fila">
          <span><strong>HP:</strong> ${pokemon.hp}</span>
          <span><strong>Altura:</strong> ${pokemon.altura / 10} m</span>
          <span><strong>Peso:</strong> ${pokemon.peso / 10} kg</span>
        </div>
        <button type="button" id="btn-lanzar-pokeball" class="btn btn-capturar">
          🎯 Lanzar Pokéball (Probar Promesa resolve / reject)
        </button>
      </div>
    </article>
  `
}

formBuscar.addEventListener("submit", (e) => {
  e.preventDefault()
  const nombre = inputPokemon.value.trim()
  if (nombre) buscarPokemon(nombre)
})

function lanzarPokeball(pokemon) {
  return new Promise((resolve, reject) => {
    const yaCapturado = miEquipo.some((poke) => poke.id === pokemon.id)
    if (yaCapturado) {
      reject(new Error(`¡Ya tienes a ${pokemon.nombre} en tu equipo!`))
      return
    }

    if (miEquipo.length >= 6) {
      reject(
        new Error(`¡Equipo lleno! Máximo 6 pokémon. Suelta a alguno primero.`),
      )
      return
    }

    setTimeout(() => {
      const huboSuerte = Math.random() < 0.7 // true o false
      if (huboSuerte) {
        resolve(`¡Gotcha! ${pokemon.nombre.toUpperCase()} ha sido capturado.`)
      } else {
        reject(
          new Error(
            `¡Oh no! ${pokemon.nombre} se ha escapado. ¡Prueba de nuevo!`,
          ),
        )
      }
    }, 900)
  })
}

async function intentarCapturar() {
  if (!pokemonActual) return

  const btnCapturar = document.getElementById("btn-lanzar-pokeball")
  btnCapturar.disabled = true
  estadoCapturaEl.className = "banner-estado"
  estadoCapturaEl.textContent = `Lanzando Pokéball a ${pokemonActual.nombre}...`

  try {
    const mensajeOk = await lanzarPokeball(pokemonActual)
    miEquipo = [...miEquipo, pokemonActual]
    guardarYPintarEquipo()
    estadoCapturaEl.textContent = mensajeOk
    estadoCapturaEl.classList.add("exito")
  } catch (error) {
    estadoCapturaEl.textContent = error.message
    estadoCapturaEl.classList.add("error")
  } finally {
    btnCapturar.disabled = false
  }
}

function guardarYPintarEquipo() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(miEquipo))
  contadorEquipoEl.textContent = miEquipo.length

  if (miEquipo.length === 0) {
    gridEquipoEl.innerHTML = `<p class="subtitulo">Aún no has capturado ningún Pokémon.</p>`
    return
  }

  gridEquipoEl.innerHTML = miEquipo
    .map(
      (poke) => `
      <div class="card-equipo">
        <img src="${poke.imagen}" alt="${poke.nombre}" />
        <h4>${poke.nombre}</h4>
        <button type="button" class="btn-soltar" data-id="${poke.id}">Soltar</button>
      </div>
    `,
    )
    .join("")
}

visorPokemonEl.addEventListener("click", (e) => {
  if (e.target.id === "btn-lanzar-pokeball") {
    intentarCapturar()
  }
})

gridEquipoEl.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-soltar")) {
    const id = Number(e.target.dataset.id)
    miEquipo = miEquipo.filter((poke) => poke.id !== id)
    guardarYPintarEquipo()
  }
})

btnVaciar.addEventListener("click", () => {
  miEquipo = []
  guardarYPintarEquipo()
})

guardarYPintarEquipo()
