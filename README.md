# EDUTECN

Portal institucional construido con React, Vite y React Router.

## Desarrollo

Instala Node.js compatible con las versiones indicadas en `package-lock.json`, ejecuta `npm ci` y después `npm run dev`. Para comprobar el proyecto usa `npm run build` y `npm run lint`. El sitio se publica en GitHub Pages al actualizar `main`.

## Organización

- Inicio conserva el video institucional de `public/videos/hero-institucional.mp4`.
- Las rutas institucionales están en `src/App.jsx`; los menús y páginas base están definidos en `src/data/portal.js`.
- Las páginas internas muestran migas de pan generadas a partir de la navegación institucional.
- Los programas y sus imágenes se mantienen en `src/data/siteData.js`. Cada programa tiene una página bajo `/programas/:slug`.
- El Centro de Idiomas tiene catálogo en `/centro-idiomas/cursos-ingles`, páginas por nivel y una sección `/centro-idiomas/toefl`. Los niveles y sus imágenes se editan en `src/data/idiomas.js`; las imágenes son ilustrativas de Unsplash.
- Las rutas anteriores `/inscripciones` y `/blog` siguen disponibles. Las áreas orientativas se encuentran en Programas.
- Para agregar una publicación oficial, añade un objeto `{ id, category, title, excerpt, date }` a `publications` en `src/data/portal.js`. `category` debe coincidir con uno de los `slug` de `publicationPages`.
- El despliegue usa `public/404.html` e `index.html` para recuperar las rutas internas en GitHub Pages.

## Información pendiente

Los contenidos originales de misión, visión, valores, programas y proceso de admisión son ejemplos y deben validarse. Historia, normatividad, convenios, datos académicos, costos, calendario y contenidos de comunidad necesitan información oficial. Las publicaciones de `/blog` son ejemplos; las nuevas secciones de actualidad empiezan vacías.

Los datos de contacto en `src/data/siteData.js` son de ejemplo. El formulario es una demostración y **no envía mensajes**. El mapa, WhatsApp y la agenda deben configurarse cuando se tengan los datos y enlaces oficiales. Q10 y Microsoft Teams enlazan a sus páginas generales, no a accesos institucionales específicos.

La oferta de inglés, los datos de cada curso y la preparación o aplicación de TOEFL requieren confirmación institucional antes de publicarse como información oficial. Las descripciones de niveles son orientativas.
