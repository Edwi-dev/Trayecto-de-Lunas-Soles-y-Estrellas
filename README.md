# Trayecto de Lunas, Soles y Estrellas — plataforma web

Sitio estático: HTML, CSS y JavaScript, sin base de datos ni servidor especial.
Se puede alojar gratis y funciona aunque se abra `index.html` directamente.

## Estructura

```
index.html        Página principal (no hace falta tocarla)
css/styles.css    Diseño: colores, tipografías, espacios (aquí entra la imagen de Carlos Cifuentes)
js/data.js        ★ TODO EL CONTENIDO: textos, capítulos, actividades, colaboradores, patrocinadores
js/app.js         Lógica (idiomas, accesibilidad, navegación, lector de libros)
media/            Videos, audios, PDF, imágenes, fotos y logos
docs/boceto-1.png Boceto original de la clienta
```

## Cómo agregar contenido

Todo se edita en `js/data.js`. Por ejemplo, para agregar un video al capítulo 3,
dentro de `obras: [ ... ]` de ese capítulo:

```js
{ tipo: "video", titulo: "Ensayo abierto", youtube: "dQw4w9WgXcQ" },
```

Tipos disponibles: `libro` (PDF para leer en pantalla y descargar), `video` (YouTube, Vimeo o mp4 con
subtítulos .vtt), `audio` (con transcripción), `imagen` (con texto alternativo), `enlace` (cursos),
`envivo` (fecha y video en vivo) y `producto` (tienda).

**Videos pesados:** conviene subirlos a YouTube o Vimeo (sin listar, si se quiere) y poner solo el ID.
Así no se consume el ancho de banda del hosting y los subtítulos funcionan automáticamente.

## Tienda (oculta durante el FONCA 2026)

En `js/data.js` → `config.tiendaActiva: false`. Al cambiarla a `true` aparecen el menú «Tienda» y las
secciones de productos en cada capítulo. Para cobrar se pueden enlazar productos a Stripe Payment Links,
Mercado Pago o PayPal (campo `url` de cada producto).

## Idiomas

Español, inglés y holandés están completos. **El lacandón (hach t'an) requiere traducción hecha por
hablantes de la lengua**; mientras tanto el sitio muestra el español con un aviso. Para agregarlo, llene
`ui.lac` y añada `lac: "..."` junto a cada `es: "..."`.

## Accesibilidad incluida

- Tipografía Atkinson Hyperlegible, diseñada para personas con baja visión.
- Panel de ajustes: tamaño de texto (85–190 %), alto contraste, subrayado de enlaces, detener animaciones.
- Navegación completa con teclado, enlace «Saltar al contenido», foco visible, botones de 44 px mínimo.
- Lectores de pantalla: estructura de encabezados, etiquetas ARIA y anuncio de cambios de página.
- Videos con subtítulos, audios con transcripción e imágenes con texto alternativo.
- Modo claro y oscuro automático según el dispositivo.

## Publicarlo en línea

### Opción A: Netlify Drop (la más rápida, sin cuenta técnica)
1. Entre a https://app.netlify.com/drop e inicie sesión (gratis).
2. Arrastre la carpeta `trayectos` completa a la página.
3. En segundos le da una dirección tipo `https://nombre.netlify.app`.
4. Para actualizar, vuelva a arrastrar la carpeta en *Deploys*.

### Opción B: GitHub Pages (recomendada a largo plazo: historial de cambios)
1. Cree un repositorio en GitHub y suba esta carpeta.
2. *Settings → Pages → Deploy from a branch → main / root*.
3. Queda en `https://usuario.github.io/repositorio`.

### Dominio propio (p. ej. trayectos.mx)
1. Compre el dominio (Namecheap, Cloudflare, GoDaddy, Akky para .mx), aprox. 15–40 USD al año.
2. En Netlify: *Domain management → Add domain*. En GitHub: *Settings → Pages → Custom domain*.
3. Copie los registros DNS que le indiquen en el panel del dominio. El HTTPS es automático.
