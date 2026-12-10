import images from "../data/background.js";
export default function background() {
    const background = document.querySelector("body");
    const randomImage = Math.floor(Math.random() * images.length);
    // con Math.floor() redondeo hacia abajo el resultado de Math.random para conseguir un índice entero
    background.style.backgroundImage = `url("${images[randomImage].url}")`;
};