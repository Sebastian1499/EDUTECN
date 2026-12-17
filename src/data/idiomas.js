const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const languageImage = image('idiomas-aprendizaje.jpg');
// Imagen del banner del Home; si el archivo no existe se usa languageImage.
export const languageBannerImage = image('idiomas-banner.jpg');

export const englishLevels = [
  {
    slug: 'a1',
    name: 'A1',
    image: image('idiomas-estudio.jpg'),
    description: 'Aprende a presentarte, compartir información personal y comunicarte con expresiones básicas.',
    skills: 'Presentaciones personales e intercambio de información básica.',
  },
  {
    slug: 'a2',
    name: 'A2',
    image: languageImage,
    description: 'Comunícate en situaciones cotidianas, describe experiencias y expresa tus ideas.',
    skills: 'Comunicación en situaciones cotidianas y descripción de experiencias.',
  },
  {
    slug: 'b1',
    name: 'B1',
    image: image('idiomas-libros.jpg'),
    description: 'Desarrolla conversaciones, expresa opiniones y comunícate en contextos académicos y laborales.',
    skills: 'Conversación, expresión de opiniones y comunicación académica y laboral.',
  },
  {
    slug: 'b2',
    name: 'B2',
    image: image('idiomas-estudio.jpg'),
    description: 'Fortalece tu fluidez, argumentación y comprensión de textos especializados.',
    skills: 'Comunicación avanzada, argumentación y comprensión de textos especializados.',
  },
];
