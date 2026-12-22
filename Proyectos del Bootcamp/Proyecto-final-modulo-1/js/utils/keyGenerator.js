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

    //Obtener los 4 grupos de caracteres
    const grupos = caracteres.map(categoria => Object.values(categoria)[0]);

    //Seleccionar obligatoriamente un carácter de cada grupo
    let password = grupos.map(grupo => {
        const indice = Math.floor(Math.random() * grupo.length);
        return grupo[indice];
    });

    const todosCaracteres = password.join("");
    //categoría representa cada objeto (numbers, upper...) el indice [0] es para acceder a los elementos que tiene que en este caso es uno solo, por eso el 0
    //Recorremos el array, extraemos el valor de cada objeto y unimos todas las cadenas en una sola para disponer de todos los caracteres posibles.

    //Completar los caracteres que faltam
    while (password.length < longitud) {
        const indice = Math.floor(Math.random() * todosCaracteres.length);
        password.push(todosCaracteres[indice]);
    }

    //Mezclar los caracteres con Fisher-Yates
    for (let i = password.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [password[i], password[j]] = [password[j], password[i]];
    }

    //Convertir el array en una cadena
    return password.join("");
}
