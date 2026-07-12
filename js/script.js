// ==============================
// ELEMENTOS
// ==============================

const video = document.getElementById("introVideo");

const boton = document.getElementById("startBtn");

const overlay = document.getElementById("overlay");

const experience = document.getElementById("experience");

// ==============================
// MOSTRAR BOTÓN
// ==============================

video.addEventListener("ended", () => {

    boton.style.visibility = "visible";

    boton.animate(

        [

            {

                opacity:0,

                transform:"translate(-50%,25px)"

            },

            {

                opacity:1,

                transform:"translate(-50%,0)"

            }

        ],

        {

            duration:1000,

            easing:"ease-out",

            fill:"forwards"

        }

    );

});

// ==============================
// BOTÓN
// ==============================

boton.addEventListener("click", () => {

    // Desactivar botón
    boton.style.pointerEvents = "none";

    // Fundido a negro
    overlay.animate(

        [

            { opacity:0 },

            { opacity:1 }

        ],

        {

            duration:900,

            fill:"forwards"

        }

    );

    // Scroll después del fundido

    setTimeout(() => {

        experience.scrollIntoView({

            behavior:"smooth"

        });

    },900);

    // Quitar la intro después

    setTimeout(() => {

        document.getElementById("intro").style.display="none";

    },1700);

});
