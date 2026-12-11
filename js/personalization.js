/*==============================
Personalización del destinatario
Cada persona tiene su propio archivo: data/<codigo>.json
Link de ejemplo: https://TU-USUARIO.github.io/web-feliz-navidad/?id=<codigo>
==============================*/

// Solo se aceptan códigos de 6 a 12 letras/números (evita rutas raras en el link)
const ID_VALIDO = /^[a-z0-9]{6,12}$/;

const DESTINATARIO_POR_DEFECTO = {
    name: "Alguien especial",
    message: "Que esta Navidad esté llena de paz, amor y felicidad.",
    surprise: "¡Te deseo una Feliz Navidad!",
    photos: []
};

async function loadPersonalization() {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("id") || "").trim().toLowerCase();

    let recipient = DESTINATARIO_POR_DEFECTO;

    if (ID_VALIDO.test(id)) {
        try {
            const respuesta = await fetch(`data/${id}.json`);
            if (respuesta.ok) recipient = await respuesta.json();
        } catch (error) {
            console.error("No se pudieron cargar los datos:", error);
        }
    }

    // textContent (no innerHTML) para que el contenido nunca se interprete como código
    document.getElementById("recipient-name").textContent = recipient.name;
    document.getElementById("personal-message").textContent = recipient.message;
    document.getElementById("surprise-message").textContent = recipient.surprise;

    // Las fotos viven en assets/images/<codigo>/
    renderGallery((recipient.photos || []).map(foto => `assets/images/recipients/${id}/${foto}`));
}

function renderGallery(photos) {
    const gallery = document.getElementById("photo-gallery");
    gallery.innerHTML = "";

    if (photos.length === 0) {
        gallery.textContent = "Los mejores recuerdos viven en el corazón.";
        return;
    }

    photos.forEach((photo, index) => {
        const image = document.createElement("img");
        image.src = photo;
        image.alt = `Recuerdo especial ${index + 1}`;
        image.loading = "lazy";
        image.decoding = "async";
        // Si una foto no carga, se quita en lugar de mostrar un ícono roto
        image.addEventListener("error", () => image.remove());
        gallery.appendChild(image);
    });
}
