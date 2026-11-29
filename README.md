# Andrés de los Santos · Portfolio interactivo

SPA estática, mobile-first, con HTML semántico, CSS y JavaScript vanilla. No hay dependencias de ejecución, build, npm, frameworks ni backend.

## Ejecutar

Abrí `index.html` directamente en tu navegador o serví la carpeta con un servidor HTTP local (por ejemplo, `python -m http.server 8000` si tenés Python instalado). La navegación principal y el contenido funcionan sin JavaScript.

## Publicar en GitHub Pages

1. Creá o elegí el repositorio público `andresdelossantos99.github.io`.
2. Subí **el contenido de esta carpeta**, con `index.html` y `.nojekyll` en la raíz, a la rama `main`.
3. En Settings → Pages, elegí **Deploy from a branch** y seleccioná `main` y `/(root)`.
4. Guardá y esperá que GitHub Pages termine el despliegue. La URL esperada es `https://andresdelossantos99.github.io/`.

Si usás otro nombre de repositorio, los recursos relativos y anclas funcionarán igualmente; cambiá las URLs absolutas de canonical, Open Graph, Twitter, JSON-LD, robots.txt y sitemap.xml al dominio/ruta final. No se ha publicado el sitio.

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
