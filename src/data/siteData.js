// Contenido de ejemplo (placeholder) para el sitio de EDUTECN.
// Reemplazar con la información real de la institución antes de publicar.

export const site = {
  name: 'EDUTECN',
  tagline: 'Calidad educativa que enciende sueños e ilumina vidas',
  phone: '(601) 000 0000',
  email: 'contacto@edutecn.edu.co',
  address: 'Calle 00 # 00 - 00, Bogotá D.C., Colombia',
  // Configurar los enlaces oficiales cuando estén disponibles.
  whatsappUrl: '',
  appointmentUrl: '',
};

export const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Institución', to: '/institucion' },
  { label: 'Programas', to: '/programas' },
  { label: 'Admisiones', to: '/admisiones' },
  { label: 'Comunidad', to: '/comunidad' },
  { label: 'Noticias y Eventos', to: '/noticias' },
  { label: 'Contacto', to: '/contacto' },
];

// Botones de acceso rápido a plataformas externas (solo redirigen, sin SSO).
export const quickAccess = [
  { label: 'Microsoft Teams', href: 'https://teams.microsoft.com', icon: 'teams' },
  { label: 'Q10', href: 'https://q10.com', icon: 'q10' },
  { label: 'Biblioteca Virtual', to: '/comunidad/biblioteca', icon: 'biblioteca' },
];

export const stats = [
  { value: '+12', label: 'Programas técnicos laborales', icon: 'admisiones', color: 'bg-blue-100 text-blue-600' },
  { value: '+80%', label: 'Formación práctica', icon: 'biblioteca', color: 'bg-blue-100 text-blue-600' },
  { value: '100%', label: 'Acompañamiento estudiantil', icon: 'contacto', color: 'bg-blue-100 text-blue-600' },
  { value: 'Global', label: 'Formación orientada al mundo laboral', icon: 'globe', color: 'bg-blue-100 text-blue-600' },
];

export const features = [
  {
    title: 'Programas',
    description: 'Prepárate con programas técnicos laborales de alta calidad.',
    to: '/programas',
    icon: 'admisiones',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Inscripciones',
    description: 'Conéctate con nuestra plataforma de inscripciones.',
    to: '/inscripciones',
    icon: 'calendario',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Calendario académico',
    description: 'Conoce las fechas y horarios de nuestro calendario.',
    to: '/admisiones/calendario-academico',
    icon: 'calendario',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Pagos',
    description: 'Conoce nuestras formas de pago disponibles.',
    to: '/admisiones/costos-y-formas-de-pago',
    icon: 'pagos',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Atención al estudiante',
    description: 'Estamos para ayudarte. ¡Contáctanos!',
    to: '/contacto',
    icon: 'contacto',
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Bienestar',
    description: 'Tu bienestar también es parte de tu formación.',
    to: '/comunidad/bienestar-institucional',
    icon: 'bienestar',
    color: 'bg-red-100 text-red-600',
  },
];

export const programs = [
  {
    slug: 'auxiliar-enfermeria',
    category: 'Salud',
    homeImage: `${import.meta.env.BASE_URL}images/enfermeria.jpg`,
    programsHomeImage: `${import.meta.env.BASE_URL}images/programa-enfermeria.jfif`,
    title: 'Técnico en Auxiliar de Enfermería',
    description: 'Cuida, acompaña y haz la diferencia en la vida de los demás.',
    icon: 'salud',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'electricidad-industrial',
    category: 'Industria',
    homeImage: `${import.meta.env.BASE_URL}images/electricidad.jpg`,
    title: 'Técnico en Electricidad Industrial',
    description: 'Aprende, practica y desarrolla tu talento técnico.',
    icon: 'electricidad',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'sistemas',
    category: 'Tecnología',
    homeImage: `${import.meta.env.BASE_URL}images/sistemas.jpg`,
    programsHomeImage: `${import.meta.env.BASE_URL}images/programa-sistemas.jfif`,
    title: 'Técnico en Sistemas',
    description: 'Conviértete en el profesional que el mundo digital necesita.',
    icon: 'sistemas',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'auxiliar-contable-financiero',
    category: 'Contabilidad',
    homeImage: `${import.meta.env.BASE_URL}images/contabilidad.jpg`,
    title: 'Técnico en Auxiliar Contable y Financiero',
    description: 'Domina las herramientas contables que exigen las empresas hoy.',
    icon: 'pagos',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'auxiliar-administrativo',
    category: 'Administración',
    homeImage: `${import.meta.env.BASE_URL}images/administracion.jpg`,
    title: 'Técnico en Auxiliar Administrativo',
    description: 'Fortalece tus habilidades de gestión y organización empresarial.',
    icon: 'practicas',
    color: 'bg-red-100 text-red-600',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'talento-humano',
    category: 'Talento humano',
    homeImage: `${import.meta.env.BASE_URL}images/talento-humano.jpg`,
    title: 'Técnico en Talento Humano',
    description: 'Aprende a gestionar el activo más importante de toda organización.',
    icon: 'docentes',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&auto=format&fit=crop',
  },
];

export const badges = [
  { label: 'Formación certificada', icon: 'certificado' },
  { label: 'Docentes expertos', icon: 'docentes' },
  { label: 'Prácticas empresariales', icon: 'practicas' },
  { label: 'Más oportunidades laborales', icon: 'oportunidades' },
];

export const blogPlaceholder = [
  {
    id: 1,
    title: 'Inician las inscripciones para el próximo periodo académico',
    excerpt: 'Conoce las fechas, requisitos y proceso de inscripción a nuestros programas técnicos.',
    date: '2026-09-01',
  },
  {
    id: 2,
    title: 'EDUTECN firma nuevos convenios empresariales para prácticas',
    excerpt: 'Ampliamos las oportunidades de práctica laboral para nuestros estudiantes.',
    date: '2026-08-15',
  },
  {
    id: 3,
    title: 'Nuevos convenios con plataformas educativas digitales',
    excerpt: 'Ampliamos el acceso a recursos virtuales para fortalecer el aprendizaje.',
    date: '2026-07-30',
  },
];
