/* CONTROL DE MÚSICA
   La fuente de la verdad es music.paused; los eventos play/pause mantienen el botón sincronizado. */

function initializeMusic() {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-toggle");

    const actualizarBoton = () => {
        const sonando = !music.paused;
        button.textContent = sonando ? "Ⅱ" : "♫";
        button.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
    };

    button.addEventListener("click", () => {
        if (music.paused) {
            music.play().catch(error => console.error("No se pudo reproducir la música:", error));
        } else {
            music.pause();
        }
    });

    music.addEventListener("play", actualizarBoton);
    music.addEventListener("pause", actualizarBoton);
}

// Se llama desde el botón "Descubrir el mensaje": ese clic permite iniciar el audio
function startMusic() {
    const music = document.getElementById("background-music");
    if (music.paused) music.play().catch(() => {});
}
