export default function contacto() {
  const formulario = document.getElementById("contacto-form");
  if (!formulario) return;
    formulario.addEventListener("submit", async (event) => {
        event.preventDefault(); //evita que el formulario recargue la pagina sin que se ejecute el await

        const nombre = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const asunto = document.getElementById("asunto").value;
        const mensaje = document.getElementById("mensaje").value;

        const datosFormulario = {
           nombre,
           email,
           asunto,
           mensaje
        };

        console.log(datosFormulario);
    });

}



