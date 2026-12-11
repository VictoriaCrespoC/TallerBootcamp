const hora = document.getElementById("hora");
const fecha = document.getElementById("fecha");

export function actualizarReloj() {
    const ahora = new Date();
    //Con Date puedo obtener horas, minutos y segundos (devuelve números no texto)
    let horas = ahora.getHours();
    let minutos = ahora.getMinutes();
    let segundos = ahora.getSeconds();
    
    let dia = ahora.getDate();
    let mes = ahora.getMonth()+1;  //getMonth devuelve números del 0-11
    let año = ahora.getFullYear();

    //Para añadir el 0 delante cuando corresponda:
    if (horas <10) {
        horas = "0" + horas;
    }
    if (minutos <10) {
        minutos = "0" + minutos;
    }
    if (segundos <10) {
        segundos = "0" + segundos;
    }
    if (dia <10) {
        dia = "0" + dia;
    }
    if (mes <10) {
        mes = "0" + mes;
    }

    //Crear la hora y fecha completas:
    const horario = `${horas}:${minutos}:${segundos}`;
    const fechaActual = `${dia}/${mes}/${año}`;

    //introducimos el texto en el html:
    hora.textContent=horario;
    fecha.textContent=fechaActual;
};

//Actualizar reloj
actualizarReloj();
setInterval(actualizarReloj, 1000);