# Andrés de los Santos · Portfolio personal

Sitio web personal que reúne mi trayectoria en música, desarrollo de software y servicio técnico. Desarrollado con HTML, CSS y JavaScript, con diseño adaptable a dispositivos móviles, temas claro y oscuro y navegación por secciones.

El recorrido presenta música, servicio técnico y desarrollo en orden cronológico, seguido de una sección personal con fotografía familiar y enlaces a mis escritos, Instagram y YouTube.

## Descargar el proyecto

Con Git instalado:

```sh
git clone https://github.com/andresdelossantos99/andresdelossantos99.github.io.git
cd andresdelossantos99.github.io
```

También se puede descargar desde **Code → Download ZIP** en el repositorio y descomprimir el archivo.

## Ejecutar en local

El sitio no requiere compilación, frameworks ni instalación de dependencias. Para una vista directa, abrir `index.html` en el navegador.

Para trabajar con un servidor local, instalar [Node.js](https://nodejs.org/) y ejecutar desde la carpeta del proyecto:

```sh
npx --yes http-server . -p 8000 -a 127.0.0.1 -c-1
```

En Windows PowerShell, utilizar `npx.cmd` en lugar de `npx` si la política de ejecución bloquea los scripts.

Abrir **http://127.0.0.1:8000**. El comando descarga la utilidad `http-server` en su primer uso y desactiva la caché para facilitar la revisión de cambios. Guardar los archivos y recargar el navegador para ver las modificaciones. Detener el servidor con `Ctrl+C`.

## Estructura

```text
├── index.html          # Contenido, navegación y metadatos
├── css/
│   ├── reset.css        # Normalización de estilos
│   ├── styles.css       # Diseño adaptable y temas
│   └── avatars.css      # Presentación de retratos estáticos
├── js/
│   ├── main.js          # Tema, navegación y contacto interactivo
│   └── language.js      # Traducciones y preferencia de idioma
├── assets/
│   ├── avatars/         # Imágenes de las tres facetas
│   ├── cv/              # Currículum descargable
│   ├── icons/           # Favicon
│   └── social-cover.jpg # Vista previa para redes sociales
├── robots.txt
└── sitemap.xml
```

## Edición

- **Textos y enlaces:** modificar `index.html`.
- **Colores y diseño:** ajustar las variables y reglas en `css/styles.css`.
- **Retratos:** actualizar las imágenes de `assets/avatars/` y sus referencias en `index.html` y `css/avatars.css`. Las tarjetas utilizan una proporción de 9:16.
- **Currículum:** reemplazar el PDF en `assets/cv/` y actualizar su enlace y fecha en `index.html` cuando corresponda.

## Características

- HTML semántico y navegación mediante enlaces nativos.
- Diseño responsive con navegación inferior y galería de retratos estáticos.
- Tema claro y oscuro con preferencia guardada localmente.
- Selector español/inglés con preferencia guardada localmente; el CV se ofrece en español.
- Contacto por WhatsApp desde el pie de página, con una interacción lúdica para mouse y pantallas táctiles.
- Navegación por teclado, indicadores de foco y enlace para saltar al contenido.
- Contenido y navegación principal disponibles sin JavaScript.
- Metadatos Open Graph, Twitter Card y datos estructurados de perfil.
