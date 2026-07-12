// =====================================
// ELEMENTOS
// =====================================

const viewer = document.getElementById("viewer");
const pointsContainer = document.getElementById("points-container");

const titulo = document.getElementById("titulo-anatomia");

const zonaTitulo = document.getElementById("zona-titulo");
const zonaDescripcion = document.getElementById("zona-descripcion");
const zonaCuriosidad = document.getElementById("zona-curiosidad");
const sensibilidad = document.getElementById("sensibilidad");

const infoBox = document.querySelector(".info-box");

const btnBack = document.getElementById("btn-back");

// =====================================
// LEER ANATOMÍA
// =====================================

const anatomia = localStorage.getItem("anatomiaSeleccionada");


if (!anatomia) {

    window.location.href = "contenido.html";

}

// =====================================
// DATOS
// =====================================

let datos = [];

const imagen = document.createElement("img");

// =====================================
// CARGAR SVG
// =====================================

if (anatomia === "mujer") {

    imagen.src = "assets/svg/mujer.svg";
    imagen.alt = "Anatomía femenina";

    titulo.textContent = "Anatomía femenina";

    datos = mujerData;

} else {

    imagen.src = "assets/svg/hombre.svg";
    imagen.alt = "Anatomía masculina";

    titulo.textContent = "Anatomía masculina";

    datos = hombreData;

}

viewer.prepend(imagen);

// Esperar a que cargue el SVG

imagen.onload = () => {

    imagen.classList.add("ready");

    crearPuntos();

};

// =====================================
// CREAR PUNTOS
// =====================================

function crearPuntos() {

    pointsContainer.innerHTML = "";

    datos.forEach((zona) => {

        const point = document.createElement("div");

        point.className = "point";

        point.style.left = zona.x + "%";
        point.style.top = zona.y + "%";

        point.dataset.id = zona.id;

        point.addEventListener("click", () => {

            seleccionarZona(zona, point);

        });

        pointsContainer.appendChild(point);

    });

}

// =====================================
// SELECCIONAR ZONA
// =====================================

function seleccionarZona(zona, point){

    document.querySelectorAll(".point").forEach(p=>{

        p.classList.remove("active");

    });

    point.classList.add("active");

    point.animate(

[
    {

        transform:"translate(-50%,-50%) scale(2.2)",

        opacity:1

    },

    {

        transform:"translate(-50%,-50%) scale(3.3)",

        opacity:.35

    },

    {

        transform:"translate(-50%,-50%) scale(2.2)",

        opacity:1

    }

],

{

    duration:600,

    easing:"ease-out"

}

);

    mostrarZona(zona.id);

}

// =====================================
// MOSTRAR INFORMACIÓN
// =====================================

function mostrarZona(id){

    const info = anatomia === "mujer"
        ? contenidoMujer[id]
        : contenidoHombre[id];

    if(!info){

        console.warn("No existe:", id);

        return;

    }

    zonaTitulo.textContent = info.titulo;

    zonaDescripcion.textContent = info.descripcion;

    zonaCuriosidad.textContent = info.curiosidad;

    sensibilidad.innerHTML = "";

    for(let i=0;i<5;i++){

        const estrella=document.createElement("span");

        estrella.textContent = i < info.nivel ? "★" : "☆";

        sensibilidad.appendChild(estrella);

    }

}

// =====================================
// BOTÓN REGRESAR
// =====================================

btnBack.addEventListener("click",()=>{

    localStorage.removeItem("anatomiaSeleccionada");

    window.location.href="contenido.html";

});