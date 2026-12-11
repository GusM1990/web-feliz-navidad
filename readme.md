# Web Feliz Navidad

Una experiencia navideña digital, interactiva y personalizada para compartir momentos especiales con familiares y amigos.

## Descripción

Web Feliz Navidad es un proyecto de desarrollo web creado con el propósito de ofrecer una alternativa personalizada a las tradicionales felicitaciones navideñas.

Mediante un único sitio web, cada destinatario puede acceder a una experiencia individual a través de un enlace personalizado.

La página presenta el nombre del destinatario, un mensaje especial, fotografías, música de fondo, animaciones y una sorpresa final.

El proyecto fue desarrollado como una iniciativa de aprendizaje práctico en desarrollo frontend.

## Características principales

- **Personalización individual:** identificación del destinatario mediante parámetros URL.
- **Mensajes personalizados:** dedicatorias diferentes para cada persona.
- **Galería fotográfica:** presentación de recuerdos y fotografías.
- **Música de fondo:** reproducción y pausa mediante controles interactivos.
- **Animaciones:** efectos visuales y transiciones cinematográficas.
- **Sorpresa final:** contenido especial que el destinatario puede descubrir.
- **Diseño responsive:** adaptación a dispositivos móviles y computadoras.

## Tecnologías utilizadas

- HTML5: estructura semántica del sitio.
- CSS3: diseño visual, animaciones y adaptación responsive.
- JavaScript: personalización dinámica, manipulación del DOM e interactividad.
- Git: control de versiones.
- GitHub: alojamiento del repositorio.
- GitHub Pages: publicación del sitio web.

## Estructura del proyecto

```text
web-feliz-navidad/
│
├── index.html
│
├── css/
│   ├── styles.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── personalization.js
│   ├── music.js
│   └── surprise.js
│
├── data/
│   └── greetings.js
│
├── assets/
│   ├── images/
│   └── audio/
│
└── README.md
```

## Personalización

La aplicación utiliza parámetros URL para identificar al destinatario.

Ejemplo:

```text
https://TU-USUARIO.github.io/TU-REPOSITORIO/?id=mama
```

Los datos de cada destinatario se administran desde el archivo `data/greetings.js`.

Cada registro contiene:

- Identificador.
- Nombre.
- Mensaje personalizado.
- Rutas de fotografías.
- Mensaje sorpresa.

Para agregar un destinatario, basta con incorporar un nuevo registro siguiendo la estructura existente.

## Instalación y ejecución local

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Abrir la carpeta del proyecto en Visual Studio Code.

3. Ejecutar `index.html` utilizando Live Server.

4. Acceder a la página desde el navegador.

## Despliegue

El proyecto está preparado para publicarse mediante GitHub Pages.

Para actualizar la versión publicada:

```bash
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

GitHub Pages realizará el despliegue de los cambios desde la rama configurada.

## Autor

Desarrollado como proyecto personal de aprendizaje en Ingeniería en Tecnologías de la Información.

**Propósito:** demostrar cómo las tecnologías web pueden utilizarse para crear experiencias digitales personalizadas y significativas.

---

*Hecho con dedicación para compartir la magia de la Navidad.*