# PokéDex

Mini-proyecto práctico para repasar el flujo del Frontend, el posicionamiento `sticky` doble, las Promesas (`resolve` y `reject`) y `fetch()` con `async/await` usando PokéAPI y `localStorage`.

## Qué repasamos con este ejercicio

- **CSS (`position: sticky` y `z-index`):** cómo coordinar una cabecera fija arriba (`top: 0`) y una barra de búsqueda debajo (`top: var(--altura-header)`) para que no se pisen al hacer scroll.
- **Estado, DOM y `localStorage`:** guardar y recuperar el equipo (`máx. 6` Pokémon) con `JSON.stringify()` y `JSON.parse()`, además de delegar eventos en elementos dinámicos.
- **`fetch()` + `async/await` (`buscarPokemon`):** consultar PokéAPI con `try / catch / finally`, comprobar `response.ok` para capturar errores `404` y pintar la tarjeta.
- **Promesas propias (`lanzarPokeball` e `intentarCapturar`):** crear una promesa con `resolve` y `reject` según si se captura o escapa, y reaccionar en la interfaz.

## Cómo probarlo

1. Abre `index.html` con **Live Server** (o en el navegador).
2. Busca un Pokémon.
3. Pulsa **Lanzar Pokéball** varias veces para ver en directo `resolve` (`try`) y `reject` (`catch`).
4. Recarga la página y revisa _DevTools → Application → Local Storage_ para comprobar que el equipo se conserva.
