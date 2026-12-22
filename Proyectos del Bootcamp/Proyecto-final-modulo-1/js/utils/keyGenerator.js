import { caracteres } from "../data/passwordCharacters.js";

const length = document.getElementById("length");
const keyBtn = document.getElementById("keyGenerator");
const sectionKey= document.querySelector(".password");

if (keyBtn) {

keyBtn.addEventListener ("click", (event) =>{
    event.preventDefault();

    const longitud = Number(length.value);  //Number evita que la respuesta sea un string y me devuelve el valor numérico
    const password = generatePassword(longitud);

    const contenedor = document.createElement("div");
    contenedor.classList.add("respuestaPassword");
    const mensaje = document.createElement("p");
    mensaje.classList.add("keyMessage");
    const respuesta = document.createElement("p");
    respuesta.classList.add("keyAnswer");

    //borrar respuesta anterior para nueva contraseña:
    const anterior = document.querySelector(".respuestaPassword");
    if(anterior) {
        anterior.remove();
    }

    //Introducir la nueva contraseña
    sectionKey.appendChild(contenedor);
    
    contenedor.appendChild(mensaje);
    contenedor.appendChild(respuesta);

    if (password === null) {
        mensaje.textContent = "No se ha podido generar la contraseña";
        respuesta.textContent = "Introduce un número entero entre 12 y 50.";
    } else {
        mensaje.textContent = "Contraseña generada:";
        respuesta.textContent = password;
    }
    
});
};
export function generatePassword(longitud) {
    
    //Primero hay que validar la longitud
    if(!Number.isInteger(longitud) || longitud < 12 || longitud > 50) {
        return null;
    }


    let password = "";

    const todosCaracteres = caracteres.map(categoria => Object.values(categoria)[0]).join("");
    //categoría representa cada objeto (numbers, upper...) el indice [0] es para acceder a los elementos que tiene que en este caso es uno solo, por eso el 0
    //Recorremos el array, extraemos el valor de cada objeto y unimos todas las cadenas en una sola para disponer de todos los caracteres posibles.

    for (let i = 0; i < longitud; i++) {

        const selector = Math.floor(Math.random() * todosCaracteres.length);
        const response = todosCaracteres[selector];

        password += response;

    }
    return password;
}
