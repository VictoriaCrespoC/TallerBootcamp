const hora = document.getElementById("hora");
const fecha = document.getElementById("fecha");
const fraseReloj = document.getElementById("mensaje-reloj");

export function actualizarReloj() {

    if (!hora || !fecha) {
        return;
    }

    const ahora = new Date();
    //Con Date puedo obtener horas, minutos y segundos (devuelve números no texto)
    let horas = ahora.getHours();
    fraseHoraria(horas);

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


//Añadir frases según franja horaria:
export function fraseHoraria (horas) {
    if(!fraseReloj){return;}

    if (horas >= 6 && horas < 10) {
        const despertar = `¡Buenos días! Nuevo día, nuevas posibilidades.`;
        fraseReloj.textContent=despertar;
    } else if (horas >= 10 && horas < 15) {
        const mañana = `¡Manos a la obra! Tienes cosas que hacer.`;
        fraseReloj.textContent=mañana;
    } else if(horas >= 15 && horas < 20) {
        const tarde = `¡Que la tarde no se te escape!`;
        fraseReloj.textContent=tarde;
    } else if(horas >= 20 && horas < 23) {
        const noche = `Desconecta un poco, te lo has ganado.`;
        fraseReloj.textContent=noche;
    } else if((horas >= 23 && horas <= 24) || (horas >= 0 && horas < 6)) {
        const madrugada = `Mañana será otro día. ¡A dormir!`;
        fraseReloj.textContent=madrugada;
    };
}