let links = [];

export function linkElements(){
    const nombre = document.getElementById("nombre");
    const url = document.getElementById("url");
    const lista = document.querySelector(".lista");
    const button = document.querySelector(".añadirLink");
    
    if (!nombre || !url || !lista || !button) {
       return;
    }

    loadLinks();

    button.addEventListener("click", (event) => {
        event.preventDefault();

        const nuevoLink = {
            nombre: nombre.value,
            url: url.value
        };
        
        links.push(nuevoLink);
        renderLinks();
        saveLinks();

        //Dejar los inputs en blanco para el siguiente elemento
        nombre.value = "";
        url.value = "";
    });
};

function renderLinks() {
    const lista = document.querySelector(".lista");
    lista.innerHTML = "";
    links.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.url;
        a.textContent = link.nombre;
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        const li = document.createElement("li");
        li.appendChild(a);
        
        //Vamos a añadir un botón para poder eliminar ese elemento
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "x";
        deleteBtn.classList.add("deleteBtn");
        li.appendChild(deleteBtn);
        deleteBtn.addEventListener("click", (event) => {
            event.preventDefault();
            //introducir todos los elementos salvo el seleccionado con la x
            links = links.filter((item) => item !== link);
            saveLinks(); //actualizar el localStorage
            renderLinks();
        });

        lista.appendChild(li);

    });
};

function saveLinks () {
    localStorage.setItem("links", JSON.stringify(links));
}

function loadLinks () {
    const savedLinks = localStorage.getItem("links");

    if(savedLinks) {
        links = JSON.parse(savedLinks);
    }

    renderLinks();

}

