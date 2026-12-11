/*==============================
Personalización del destinatario
==============================*/

function loadPersonalization() {
    //1. Obtener los parámetros de la URL
    const params = new URLSearchParams(window.location.search);

    //2. Obtener el identificador
    const recipientId = params.get("id");

    //3. Buscar los datos del destinatario
    const recipient = greetings[recipientId];

    //4. Obtener los elementos HTML
    const recipientName = document.getElementById("recipient-name");
    const personalMessage = document.getElementById("personal-message");
    const surpriseMessage = document.getElementById("surprise-message");

    //5. Validar si existe el destinatario
    if(!recipient){
        recipientName.textContent = "Alguien especial";
        personalMessage.textContent = "Que esta navidad esté llena de paz, amor y felicidad";
        surpriseMessage.textContent = "¡Te deseo una Feliz Navidad!";
        renderGallery([]);
        return;
    }

     // 6. Mostrar los datos personalizados
    recipientName.textContent = recipient.name;

    personalMessage.textContent = recipient.message;

    surpriseMessage.textContent = recipient.surprise;

    // 7. Cargar las fotografías
    renderGallery(recipient.photos);
}


/* ========================================
   GALERÍA DE FOTOGRAFÍAS
======================================== */

function renderGallery(photos) {

    const gallery = document.getElementById("photo-gallery");

    // Limpiar la galería
    gallery.innerHTML = "";

    // Si no hay fotografías
    if (!photos || photos.length === 0) {

        gallery.textContent = "Los mejores recuerdos viven en el corazón.";

        return;
    }

    // Crear las imágenes dinámicamente
    photos.forEach((photo, index) => {

        const image = document.createElement("img");

        image.src = photo;

        image.alt = `Recuerdo especial ${index + 1}`;

        image.loading = "lazy";

        gallery.appendChild(image);

    });
}
