
/* ========================================
   CONTROL DE MÚSICA
======================================== */

function initializeMusic() {

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-toggle");

    let isPlaying = false;

    musicButton.addEventListener("click", async () => {

        try {

            if (!isPlaying) {

                await music.play();

                isPlaying = true;

                musicButton.textContent = "Ⅱ";
                musicButton.setAttribute("aria-label", "Pausar música");

            } else {

                music.pause();

                isPlaying = false;

                musicButton.textContent = "♫";
                musicButton.setAttribute("aria-label", "Reproducir música");

            }

        } catch (error) {

            console.error("No se pudo reproducir la música:", error);

        }

    });

    // Mantener sincronizado el estado
    music.addEventListener("ended", () => {
        isPlaying = false;
        musicButton.textContent = "♫";
    });

}
