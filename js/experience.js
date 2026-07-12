// ==========================
// TARJETAS
// ==========================

const cards = document.querySelectorAll(".card");

// ==========================
// CLICK
// ==========================

cards.forEach(card => {

    card.addEventListener("click", () => {

        const anatomia = card.dataset.body;

        // Guardar elección
        localStorage.setItem("anatomiaSeleccionada", anatomia);

        // Animación de salida
        document.body.classList.add("fade-out");

        // Esperar la animación
        setTimeout(() => {

            window.location.href = "cuerpo.html";

        }, 800);

    });

});