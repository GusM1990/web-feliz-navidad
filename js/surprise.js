
/* ========================================
   SORPRESA FINAL
======================================== */

function initializeSurprise() {

    const surpriseButton = document.getElementById("reveal-surprise");

    const surpriseContent = document.getElementById("surprise-content");

    surpriseButton.addEventListener("click", () => {

        surpriseContent.hidden = false;

        surpriseButton.textContent = "¡Feliz Navidad!";

        surpriseButton.disabled = true;

        surpriseContent.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}
