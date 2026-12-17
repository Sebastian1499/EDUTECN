import { programs } from './siteData';

export const institutionPages = [
  { slug: 'quienes-somos', title: 'Quiénes Somos', text: 'T. EDUCACIÓN TÉCNICA EDUTECN es una institución de Educación para el Trabajo y el Desarrollo Humano ubicada en Bogotá. Trabajamos por la formación integral de personas competentes, responsables y comprometidas con su desarrollo personal, profesional y con el progreso de su comunidad. Integramos conocimiento, práctica y valores para convertir las capacidades de cada estudiante en oportunidades.' },
  { slug: 'mision', title: 'Misión', text: 'En EDUTECN tenemos como misión ofrecer programas de formación en educación para el trabajo y el desarrollo humano orientados al desarrollo de competencias laborales, técnicas y sociales que permitan a los estudiantes integrarse de manera efectiva al sector productivo. Promovemos una formación integral basada en valores, responsabilidad social, pensamiento crítico y desarrollo del talento humano.' },
  { slug: 'vision', title: 'Visión', text: 'Para el año 2030 proyectamos a EDUTECN como una institución reconocida en Bogotá y especialmente en la localidad de Kennedy por la calidad de sus procesos formativos, su pertinencia con las necesidades del sector productivo y su compromiso con la formación de talento humano competente, ético y emprendedor.' },
  { slug: 'historia', title: 'Historia', text: 'La información sobre la historia institucional y los acontecimientos relevantes está pendiente de incorporar en el portal.' },
  { slug: 'politica-de-calidad', title: 'Política de Calidad', text: 'EDUTECN orienta su gestión hacia la universalidad, integridad, equidad, idoneidad, responsabilidad, coherencia, transparencia, pertinencia, eficacia y eficiencia. Estos criterios se complementan para fortalecer la calidad educativa, la pertinencia de los programas y su articulación con las necesidades del entorno.' },
  { slug: 'normatividad', title: 'Normatividad', text: 'EDUTECN cuenta con Resoluciones 08-062 del 19 de mayo de 2026, 08-063 del 19 de mayo de 2026, 08-151 del 5 de octubre de 2026 y 08-196 del 26 de octubre de 2026. La publicación completa de reglamentos y documentos vigentes se gestionará según su autorización.' },
  { slug: 'convenios', title: 'Convenios', text: 'La relación de convenios vigentes está en proceso de validación y actualización.' },
];

export const languagePages = [
  { slug: 'cursos-ingles', title: 'Cursos de Inglés' },
  { slug: 'toefl', title: 'Certificaciones TOEFL' },
];

export const admissionPages = [
  { slug: 'proceso-de-inscripcion', title: 'Proceso de Inscripción', to: '/inscripciones' },
  { slug: 'requisitos', title: 'Requisitos', text: 'Los documentos generales son el documento de identidad, el certificado de grado noveno y la constancia de afiliación a la EPS. No se indicaron requisitos adicionales por programa.' },
  { slug: 'costos-y-formas-de-pago', title: 'Costos y Formas de Pago', text: 'Los costos vigentes y las formas de pago deben consultarse directamente con EDUTECN.' },
  { slug: 'calendario-academico', title: 'Calendario Académico', text: 'Los técnicos laborales tienen una duración de dos semestres y las clases iniciarán el 4 de febrero de 2027. La programación completa está pendiente de publicación.' },
  { slug: 'preguntas-frecuentes', title: 'Preguntas Frecuentes', text: 'Las respuestas frecuentes deben validarse con el área de admisiones antes de publicarlas. Comunícate con EDUTECN para recibir orientación personalizada.' },
];

export const communityPages = [
  { slug: 'bienestar-institucional', title: 'Bienestar Institucional' },
  { slug: 'biblioteca', title: 'Biblioteca' },
  { slug: 'q10', title: 'Q10', text: 'Accede a tu espacio académico en Q10. Las clases por Zoom están integradas en la plataforma y los usuarios pueden crear tickets desde su cuenta.', externalUrl: 'https://site2.q10.com/login?ReturnUrl=%2F&aplentId=dad57ea0-ef85-45d2-9e56-ab4e9f4e20ab' },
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
