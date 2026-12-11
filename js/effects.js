/* EFECTOS: aparición al hacer scroll, nieve, cuenta regresiva y galería ampliable */

const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Aparición al hacer scroll ---- */
function initializeReveal() {
    const items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window) || sinMovimiento()) {
        items.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    items.forEach(el => observer.observe(el));
}

/* ---- Nieve en canvas ---- */
function initializeSnow() {
    if (sinMovimiento()) return;

    const hero = document.querySelector(".hero");
    const canvas = document.createElement("canvas");
    canvas.className = "snow";
    hero.prepend(canvas);
    const ctx = canvas.getContext("2d");

    let w, h;
    const ajustar = () => { w = canvas.width = hero.clientWidth; h = canvas.height = hero.clientHeight; };
    ajustar();
    window.addEventListener("resize", ajustar);

    const copos = Array.from({ length: Math.min(90, Math.round(w / 12)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.8,
        v: Math.random() * 0.8 + 0.4,
        fase: Math.random() * Math.PI * 2
    }));

    (function dibujar() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        copos.forEach(c => {
            c.y += c.v;
            c.fase += 0.01;
            c.x += Math.sin(c.fase) * 0.4;
            if (c.y > h) { c.y = -5; c.x = Math.random() * w; }
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(dibujar);
    })();
}

/* ---- Cuenta regresiva a Navidad ---- */
function initializeCountdown() {
    const el = document.getElementById("countdown");
    const hoy = new Date();
    const navidad = new Date(hoy.getFullYear(), 11, 25);

    if (hoy.getMonth() === 11 && hoy.getDate() === 25) {
        el.textContent = "¡Hoy es Navidad!";
    } else if (hoy > navidad) {
        el.textContent = "Que las fiestas sigan llenas de alegría";
    } else {
        const dias = Math.ceil((navidad - hoy) / 86400000);
        el.textContent = dias === 1 ? "Falta 1 día para Navidad" : `Faltan ${dias} días para Navidad`;
    }
}

/* ---- Galería ampliable (toca una foto para verla grande) ---- */
function initializeLightbox() {
    const dialog = document.createElement("dialog");
    const imagen = document.createElement("img");
    imagen.alt = "";
    dialog.appendChild(imagen);
    document.body.appendChild(dialog);

    // Un solo "escuchador" en la galería sirve para todas las fotos, incluso las que se agregan después
    document.getElementById("photo-gallery").addEventListener("click", (e) => {
        if (e.target.tagName !== "IMG") return;
        imagen.src = e.target.src;
        imagen.alt = e.target.alt;
        dialog.showModal();
    });
    dialog.addEventListener("click", () => dialog.close());
}
