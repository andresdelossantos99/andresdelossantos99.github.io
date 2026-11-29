# Andrés de los Santos · Portfolio interactivo

SPA estática, mobile-first, con HTML semántico, CSS y JavaScript vanilla. No hay dependencias de ejecución, build, npm, frameworks ni backend.

## Ejecutar

Abrí `index.html` directamente en tu navegador o serví la carpeta con un servidor HTTP local (por ejemplo, `python -m http.server 8000` si tenés Python instalado). La navegación principal y el contenido funcionan sin JavaScript.

## Personalización

- **index.html:** historias, enlaces, metadatos SEO, navegación y referencias a recursos.
- **css/reset.css:** reset.
- **css/styles.css:** paletas claro/oscuro, layout mobile-first, navegación y media queries.
- **css/avatars.css:** animaciones por fotogramas. Cada tarjeta contiene un único div visual con una hoja WebP local de 8 fotogramas (4 columnas × 2 filas), más la versión estática. Son ciclos sutiles creados a partir de las ilustraciones finales acordadas; no son CSS art de Single Div estricto ni incluyen cambios de pose completos. La animación se detiene con el botón Pausar y bajo movimiento reducido.
- **js/main.js:** tema persistente, control de animación y sección activa. El resto de la navegación es nativa.
- **assets/cv/:** CV de desarrollo público, actualizado a noviembre de 2026. Reemplazá el PDF con el mismo nombre cuando lo actualices.
- **assets/social-cover.jpg:** imagen de vista previa social.
- **assets/icons/:** favicon local.

Los enlaces externos incluyen target="_blank" y rel="noopener noreferrer". No se incluyeron teléfono, domicilio, DNI ni correo en el CV público: se puede contactar a Andrés a través de sus redes.

## Referencia creativa

Inspiración conceptual: [A Single Div, por Lynn Fisher](https://github.com/lynnandtonic/a-single-div). Se conservan los avatares elegidos de Andrés en lugar de redibujarlos con CSS puro.
