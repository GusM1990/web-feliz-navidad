/* SORPRESA FINAL */

function initializeSurprise() {
    const button = document.getElementById("reveal-surprise");
    const content = document.getElementById("surprise-content");

    button.addEventListener("click", () => {
        content.hidden = false;
        button.textContent = "¡Feliz Navidad!";
        button.disabled = true;
        content.scrollIntoView({ behavior: "smooth", block: "center" });
        launchConfetti();
    });
}

function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.className = "confetti";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const colores = ["#E8BE72", "#F5D99E", "#C0392B", "#2E8B57", "#FFFFFF"];
    const piezas = Array.from({ length: 140 }, () => ({
        x: canvas.width / 2,
        y: canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 4,
        size: Math.random() * 6 + 3,
        color: colores[Math.floor(Math.random() * colores.length)],
        giro: Math.random() * 6
    }));

    let cuadros = 0;
    (function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        piezas.forEach(p => {
            p.vy += 0.25;           // gravedad
            p.x += p.vx;
            p.y += p.vy;
            p.giro += 0.1;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.giro);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            ctx.restore();
        });
        if (++cuadros < 180) requestAnimationFrame(animar);
        else canvas.remove();
    })();
}