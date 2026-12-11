document.addEventListener("DOMContentLoaded", () => {

    console.log("Web Feliz Navidad iniciada.");

    loadPersonalization();

    // Navegación
    const startButton = document.getElementById("start-experience");

    startButton.addEventListener("click", () => {
        document.getElementById("greeting").scrollIntoView({
            behavior: "smooth"
        });
    });

    // Música
    initializeMusic();

    // Sorpresa
    initializeSurprise();

});