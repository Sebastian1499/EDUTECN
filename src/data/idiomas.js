const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const languageImage = image('idiomas-aprendizaje.jpg');
// Imagen del banner del Home; si el archivo no existe se usa languageImage.
export const languageBannerImage = image('idiomas-banner.jpg');

export const englishLevels = [
  {
    slug: 'a1',
    name: 'A1',
    image: image('idiomas-estudio.jpg'),
    description: 'Un primer acercamiento al inglés y a expresiones de uso cotidiano.',
    skills: 'Comprensión y uso de expresiones sencillas para situaciones cotidianas.',
  },
  {
    slug: 'a2',
    name: 'A2',
    image: languageImage,
    description: 'Avanza en la comunicación sobre temas familiares y actividades habituales.',
    skills: 'Intercambio de información sencilla sobre experiencias y necesidades habituales.',
  },
  {
    slug: 'b1',
    name: 'B1',
    image: image('idiomas-libros.jpg'),
    description: 'Fortalece tu comunicación en situaciones conocidas de estudio, trabajo y viaje.',
    skills: 'Comprensión de ideas principales y expresión sobre temas familiares.',
  },
  {
    slug: 'b2',
    name: 'B2',
    image: image('idiomas-estudio.jpg'),
    description: 'Desarrolla mayor autonomía para comprender y comunicar ideas en inglés.',
    skills: 'Interacción y expresión de puntos de vista sobre diversos temas.',
  },
  {
    slug: 'c1',
    name: 'C1',
    image: languageImage,
    description: 'Profundiza en el uso del inglés para contextos académicos y profesionales.',
    skills: 'Comprensión de textos exigentes y expresión flexible en distintos contextos.',
  },
];
