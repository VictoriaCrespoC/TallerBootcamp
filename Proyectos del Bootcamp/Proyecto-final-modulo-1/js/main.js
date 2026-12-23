import {header, footer} from "./templates/template.js"
document.getElementById("header-container").innerHTML = header;
document.getElementById("footer-container").innerHTML = footer;


//carrusel de fotos en el fondo
import background from "./utils/backgroundChange.js";
background();
setInterval(background, 15000); //programa que la funcion se repita a los 15 seg


//Weather widget
import {weatherActual} from "./utils/weather.js";
weatherActual();

//Links
import {linkElements} from "./utils/links.js";
linkElements();

//Password Generator
import {generatePassword} from "./utils/keyGenerator.js";
generatePassword();

//Reloj:
import {actualizarReloj} from "./utils/clock.js";
actualizarReloj();
setInterval(actualizarReloj, 1000);




