const video = document.getElementById("introVideo");

const boton = document.getElementById("startBtn");


video.addEventListener("ended",()=>{

    boton.style.visibility="visible";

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
