document.addEventListener("DOMContentLoaded", () => {
    loadPersonalization();
    initializeMusic();
    initializeSurprise();
    initializeReveal();
    initializeSnow();
    initializeCountdown();
    initializeLightbox();

    document.getElementById("start-experience").addEventListener("click", () => {
        startMusic(); // el clic del usuario permite iniciar el audio
        document.getElementById("greeting").scrollIntoView({ behavior: "smooth" });
    });
});
