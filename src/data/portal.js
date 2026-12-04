import { programs } from './siteData';

export const institutionPages = [
  { slug: 'quienes-somos', title: 'Quiénes Somos', text: 'Conoce a EDUTECN y nuestra propuesta de formación técnica orientada al mundo laboral.' },
  { slug: 'mision', title: 'Misión', text: 'Formar técnicos laborales competentes, con valores éticos y enfoque práctico, preparándolos para responder a las necesidades del mundo laboral actual.' },
  { slug: 'vision', title: 'Visión', text: 'Ser reconocidos como una institución educativa líder, referente en calidad académica, formación en valores e innovación pedagógica en la región.' },
  { slug: 'historia', title: 'Historia' },
  { slug: 'politica-de-calidad', title: 'Política de Calidad' },
  { slug: 'normatividad', title: 'Normatividad' },
  { slug: 'convenios', title: 'Convenios' },
];

export const languagePages = [
  { slug: 'cursos-ingles', title: 'Cursos de Inglés' },
  { slug: 'toefl', title: 'Certificaciones TOEFL' },
];

export const admissionPages = [
  { slug: 'proceso-de-inscripcion', title: 'Proceso de Inscripción', to: '/inscripciones' },
  { slug: 'requisitos', title: 'Requisitos' },
  { slug: 'costos-y-formas-de-pago', title: 'Costos y Formas de Pago' },
  { slug: 'calendario-academico', title: 'Calendario Académico' },
  { slug: 'preguntas-frecuentes', title: 'Preguntas Frecuentes' },
];

export const communityPages = [
  { slug: 'bienestar-institucional', title: 'Bienestar Institucional' },
  { slug: 'biblioteca', title: 'Biblioteca' },
  { slug: 'q10', title: 'Q10', text: 'Accede a la plataforma Q10.', externalUrl: 'https://q10.com' },
  { slug: 'microsoft-teams', title: 'Microsoft Teams', text: 'Accede a Microsoft Teams.', externalUrl: 'https://teams.microsoft.com' },
  { slug: 'egresados', title: 'Egresados' },
];

export const publicationPages = [
  { slug: 'noticias', title: 'Noticias' },
  { slug: 'eventos', title: 'Eventos' },
  { slug: 'convocatorias', title: 'Convocatorias' },
  { slug: 'actividades-academicas', title: 'Actividades académicas' },
];

// Agregar publicaciones verificadas como { id, category, title, excerpt, date }.
export const publications = [];

const children = (pages, base) => pages.map((page) => ({
  label: page.title,
  to: page.to || `${base}/${page.slug}`,
}));

export const navigation = [
  { label: 'Inicio', to: '/' },
  { label: 'Institución', to: '/institucion', children: children(institutionPages, '/institucion') },
  { label: 'Programas', to: '/programas', children: [
    { label: 'Todos los Programas', to: '/programas' },
    ...programs.map((program) => ({ label: program.title, to: `/programas/${program.slug}` })),
  ] },
  { label: 'Centro de Idiomas', to: '/centro-idiomas', children: children(languagePages, '/centro-idiomas') },
  { label: 'Admisiones', to: '/admisiones', children: children(admissionPages, '/admisiones') },
  { label: 'Comunidad', to: '/comunidad', children: children(communityPages, '/comunidad') },
  { label: 'Noticias y Eventos', to: '/noticias', children: children(publicationPages, '/actualidad') },
  { label: 'Contacto', to: '/contacto', contact: true },
];
