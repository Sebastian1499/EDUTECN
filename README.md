# EDUTECN

Portal institucional construido con React, Vite y React Router.

## Desarrollo

Instala Node.js compatible con las versiones indicadas en `package-lock.json`, ejecuta `npm ci` y después `npm run dev`. Para comprobar el proyecto usa `npm run build` y `npm run lint`. El sitio se publica en GitHub Pages al actualizar `main`.

## Organización

- Inicio conserva el video institucional de `public/videos/hero-institucional.mp4`.
- Las rutas institucionales están en `src/App.jsx`; los menús y páginas base están definidos en `src/data/portal.js`.
- Las páginas internas muestran migas de pan generadas a partir de la navegación institucional.
- Los programas y sus imágenes se mantienen en `src/data/siteData.js`. Cada programa tiene una página bajo `/programas/:slug`.
- Fotografías locales de programas: [seguridad ocupacional, Jimmy Nilsson Masth](https://unsplash.com/photos/a-man-wearing-a-helmet-and-goggles-ZC_bI3NG83A) y [veterinaria, Judy Beth Morris](https://unsplash.com/photos/a-white-kitten-being-examined-by-a-veterinator-5Bi6MWlWMbw), disponibles bajo la [licencia de Unsplash](https://unsplash.com/license).
- Fotografías del catálogo, hero y descripción de programas (en ese orden; fuentes y licencias):
  - Seguridad: [Mario Spencer, Unsplash](https://unsplash.com/photos/worker-in-hard-hat-and-safety-vest-looks-away-l2f5TXCP2TE), [Mikael Blomkvist, Pexels](https://www.pexels.com/photo/man-in-blue-shirt-and-yellow-hard-hat-holding-white-board-8960991/) y Jimmy Nilsson Masth (enlace anterior).
  - Software: [Naboth Otieno, Pexels](https://www.pexels.com/photo/man-posing-with-a-computer-in-the-background-19805885/), [Mikhail Nilov, Pexels](https://www.pexels.com/photo/men-working-on-a-computer-7988742/) y [Zayed Hossain, Pexels](https://www.pexels.com/photo/developer-working-on-code-in-a-modern-office-36706460/).
  - Veterinaria: [Alexander Mass, Unsplash](https://unsplash.com/photos/veterinarian-examines-a-black-dachshunds-teeth-yme-xntjSKY), [Tima Miroshnichenko, Pexels](https://www.pexels.com/photo/a-veterinarian-using-a-stethoscope-on-a-dog-6235648/) y [Mikhail Nilov, Pexels](https://www.pexels.com/photo/woman-in-blue-shirt-holding-a-dog-7469231/).
  - Procesos administrativos: [Kelly Sikkema, Unsplash](https://unsplash.com/photos/person-reviewing-documents-with-calculator-and-laptop-0oZpRxG5Hkk), [Edmond Dantès, Pexels](https://www.pexels.com/photo/people-on-a-business-meeting-4344114/) y [Mizuno K, Pexels](https://www.pexels.com/photo/businesswoman-with-documents-at-an-office-desk-12911204/).
  - Las fotografías se usan bajo las licencias de [Unsplash](https://unsplash.com/license) y [Pexels](https://www.pexels.com/license/).
- Fotografías adicionales para los perfiles: [Pavel Danilyuk](https://www.pexels.com/photo/engineer-in-helmet-7937365/), [ThisIsEngineering](https://www.pexels.com/photo/female-software-engineer-coding-on-computer-3861972/) y [Mizuno K](https://www.pexels.com/photo/people-working-together-in-office-12903175/), bajo la licencia de Pexels. El perfil de veterinaria utiliza la fotografía de Judy Beth Morris indicada arriba.
- Fotografías de información académica, bajo la licencia de Pexels: [Mikael Blomkvist](https://www.pexels.com/photo/woman-wearing-safety-helmet-holding-a-whiteboard-8960942/), [Mizuno K](https://www.pexels.com/photo/programmer-in-office-12899156/), [Sueda Güzeldere](https://www.pexels.com/photo/veterinarian-examining-cat-in-clinic-28644631/) y [Ron Lach](https://www.pexels.com/photo/woman-working-in-an-office-8682775/).
- El plan de estudios muestra las asignaturas y créditos registrados sin asignarlos a semestres, porque la distribución, las horas y los créditos totales requieren validación. No se ofrece descarga hasta disponer de información y documentos validados.
- El Centro de Idiomas tiene catálogo en `/centro-idiomas/cursos-ingles`, páginas por nivel y una sección `/centro-idiomas/toefl`. Los niveles y sus imágenes se editan en `src/data/idiomas.js`; las imágenes son ilustrativas de Unsplash.
- Las rutas anteriores `/inscripciones` y `/blog` siguen disponibles. Las áreas orientativas se encuentran en Programas.
- Para agregar una publicación oficial, añade un objeto `{ id, category, title, excerpt, date }` a `publications` en `src/data/portal.js`. `category` debe coincidir con uno de los `slug` de `publicationPages`.
- El despliegue usa `public/404.html` e `index.html` para recuperar las rutas internas en GitHub Pages.

## Información pendiente

Los contenidos originales de misión, visión, valores, programas y proceso de admisión son ejemplos y deben validarse. Historia, normatividad, convenios, datos académicos, costos, calendario y contenidos de comunidad necesitan información oficial. Las publicaciones de `/blog` son ejemplos; las nuevas secciones de actualidad empiezan vacías.

Los datos de contacto en `src/data/siteData.js` son de ejemplo. El formulario es una demostración y **no envía mensajes**. El mapa, WhatsApp y la agenda deben configurarse cuando se tengan los datos y enlaces oficiales. Q10 y Microsoft Teams enlazan a sus páginas generales, no a accesos institucionales específicos.

La oferta de inglés, los datos de cada curso y la preparación o aplicación de TOEFL requieren confirmación institucional antes de publicarse como información oficial. Las descripciones de niveles son orientativas.
