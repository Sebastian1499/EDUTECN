export const site = {
  name: 'EDUTECN',
  tagline: 'Calidad educativa que enciende sueños e ilumina vidas',
  phone: '3244670773',
  phoneNumbers: ['3244670773', '3123043439', '3228861106', '3107717891'],
  email: '',
  address: 'Carrera 79B # 41 A – 76 Sur, Bogotá, Colombia',
  mapUrl: 'https://maps.app.goo.gl/wCWwhjrMUbTDSw1z5',
  officeHours: 'Lunes a viernes de 6:00 a. m. a 5:00 p. m. y sábados de 8:00 a. m. a 1:00 p. m.',
  whatsappUrl: 'https://wa.me/573244670773',
  preinscriptionUrl: 'https://EDUTECN.q10.com/Preinscripcion',
  q10Url: 'https://site2.q10.com/login?ReturnUrl=%2F&aplentId=dad57ea0-ef85-45d2-9e56-ab4e9f4e20ab',
  appointmentUrl: '',
};

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594632743235&mibextid=ZbWKwL' },
  { label: 'Instagram', href: 'https://www.instagram.com/edutecnempresarial?utm_source=qr&stkn=d3RkaWF6a2U3bjNj' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@edutecn.oficial' },
];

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
  { label: 'Q10', href: site.q10Url, icon: 'q10' },
  { label: 'Biblioteca Virtual', to: '/comunidad/biblioteca', icon: 'biblioteca' },
];

export const stats = [
  { value: '4', label: 'Programas técnicos laborales', icon: 'admisiones', color: 'bg-blue-100 text-blue-600' },
  { value: '2', label: 'Semestres de formación', icon: 'biblioteca', color: 'bg-blue-100 text-blue-600' },
  { value: '695 h', label: 'Formación integral en inglés', icon: 'globe', color: 'bg-blue-100 text-blue-600' },
  { value: '4', label: 'Niveles de inglés', icon: 'inteligencia', color: 'bg-blue-100 text-blue-600' },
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
    slug: 'seguridad-ocupacional',
    category: 'Seguridad',
    homeImage: `${import.meta.env.BASE_URL}images/electricidad.jpg`,
    title: 'Técnico Laboral en Auxiliar de Seguridad Ocupacional',
    description: 'Apoya la identificación de riesgos y el cuidado de las personas en los lugares de trabajo.',
    icon: 'seguridad',
    color: 'bg-blue-100 text-blue-600',
    image: `${import.meta.env.BASE_URL}images/electricidad.jpg`,
    duration: '2 semestres',
    modality: 'Virtual',
    schedule: 'Clases virtuales en vivo por Zoom y horarios flexibles',
    platform: 'Q10',
    resolution: 'Resolución No. 08-063 del 19 de mayo de 2026',
    objectives: 'Formar técnicos capaces de apoyar la identificación de riesgos, la implementación de medidas preventivas, la gestión de emergencias y el cumplimiento de la normatividad vigente.',
    curriculum: [
      ['Identificación y control de riesgos laborales', 'Primeros auxilios', 'Prácticas seguras y plan de emergencias', 'Habilidades para el trabajo y cultura emprendedora', 'Herramientas digitales e IA I', 'Inglés'],
      ['Sistemas de gestión en SST y calidad', 'Gestión ambiental y manejo de residuos', 'Seguimiento y mejora del SG-SST', 'Indicadores y plan de gestión ambiental', 'Emprendimiento y matemática aplicada', 'Herramientas digitales e IA II'],
    ],
    profile: 'El egresado puede apoyar el área de gestión del talento humano y las actividades de prevención, seguridad y salud en el trabajo.',
    occupations: ['Profesionales de la salud y la higiene laboral y ambiental', 'Inspectores de sanidad, seguridad y salud ocupacional', 'Técnicos en prevención, gestión y control ambiental', 'Asistentes en saneamiento ambiental'],
    competencies: [
      'Identifica y evalúa riesgos laborales y apoya el control de factores de riesgo.',
      'Participa en acciones preventivas, programas de seguridad y protocolos de emergencia.',
      'Aplica principios de responsabilidad, trabajo en equipo y prevención en el entorno laboral.',
    ],
    requirements: 'Documento de identidad, certificado de grado noveno y constancia de afiliación a la EPS.',
    certificate: 'El nombre exacto del certificado otorgado está pendiente de validar en el acto administrativo aplicable.',
  },
  {
    slug: 'analisis-desarrollo-software',
    category: 'Tecnología',
    homeImage: `${import.meta.env.BASE_URL}images/sistemas.jpg`,
    programsHomeImage: `${import.meta.env.BASE_URL}images/programa-sistemas.jfif`,
    title: 'Técnico Laboral en Análisis y Desarrollo de Software',
    description: 'Analiza necesidades y desarrolla soluciones digitales con herramientas actuales.',
    icon: 'sistemas',
    color: 'bg-blue-100 text-blue-600',
    image: `${import.meta.env.BASE_URL}images/programa-sistemas.jfif`,
    duration: '2 semestres',
    modality: 'Virtual',
    schedule: 'Clases virtuales en vivo por Zoom y horarios flexibles',
    platform: 'Q10',
    resolution: 'Resolución No. 08-063 del 19 de mayo de 2026',
    objectives: 'Formar técnicos con competencias para diseñar, desarrollar, implementar y mantener aplicaciones informáticas mediante lógica de programación, buenas prácticas y herramientas actuales.',
    curriculum: [
      ['Lógica y fundamentos de programación', 'Programación en Python', 'Programación en Java y orientada a objetos', 'Habilidades para el trabajo y cultura emprendedora', 'Herramientas digitales e IA I', 'Inglés'],
      ['Entornos de desarrollo y control de versiones', 'Operación técnica de entornos', 'Bases de datos, servidores y contenedores', 'Desarrollo de aplicaciones web, móvil y escritorio', 'Emprendimiento y matemática aplicada', 'Herramientas digitales e IA II'],
    ],
    profile: 'El egresado analiza requerimientos, diseña, desarrolla, implementa y mantiene soluciones de software con pensamiento analítico y responsabilidad profesional.',
    occupations: ['Auxiliar de desarrollo de software', 'Auxiliar de análisis de sistemas', 'Asistente de desarrollo web y multimedia', 'Auxiliar de pruebas de software', 'Auxiliar de bases de datos', 'Asistente de soporte a usuarios de tecnologías de la información'],
    competencies: [
      'Reconoce y utiliza entornos de programación y control de versiones.',
      'Codifica aplicaciones con Python, Java, HTML, CSS y JavaScript.',
      'Ejecuta pruebas, depura aplicaciones e implementa bases de datos relacionales en SQL.',
      'Documenta procesos de codificación y aplica principios de ética, trabajo en equipo y aprendizaje continuo.',
    ],
    requirements: 'Documento de identidad, certificado de grado noveno y constancia de afiliación a la EPS.',
    certificate: 'El nombre exacto del certificado otorgado está pendiente de validar en el acto administrativo aplicable.',
  },
  {
    slug: 'cuidado-mascotas-clinica-veterinaria',
    category: 'Mascotas',
    homeImage: `${import.meta.env.BASE_URL}images/enfermeria.jpg`,
    title: 'Técnico Laboral en Auxiliar de Cuidado de Mascotas y Clínica Veterinaria',
    description: 'Apoya el bienestar de las mascotas y los servicios básicos de clínica veterinaria.',
    icon: 'salud',
    color: 'bg-blue-100 text-blue-600',
    image: `${import.meta.env.BASE_URL}images/enfermeria.jpg`,
    duration: '2 semestres',
    modality: 'Virtual',
    schedule: 'Clases virtuales en vivo por Zoom y horarios flexibles',
    platform: 'Q10',
    resolution: 'Resolución No. 08-063 del 19 de mayo de 2026',
    objectives: 'Formar técnicos con competencias en cuidado integral de mascotas y apoyo en servicios de clínica veterinaria, bajo supervisión profesional.',
    curriculum: [
      ['Administración y documentación de la clínica veterinaria', 'Bioseguridad, infraestructura y equipos veterinarios', 'Anatomía y constantes fisiológicas', 'Habilidades para el trabajo y cultura emprendedora', 'Herramientas digitales e IA I', 'Inglés'],
      ['Atención primaria veterinaria', 'Apoyo a procedimientos médicos veterinarios', 'Manejo y bienestar animal', 'Orientación al propietario y tenencia responsable', 'Emprendimiento y matemática aplicada', 'Herramientas digitales e IA II'],
    ],
    profile: 'El egresado brinda apoyo integral al cuidado y bienestar de las mascotas y participa en la atención básica, bioseguridad y gestión de una clínica veterinaria.',
    occupations: ['Auxiliar de clínica veterinaria', 'Asistente de consultorio veterinario', 'Auxiliar de cuidado de mascotas', 'Auxiliar de estética y peluquería canina y felina', 'Cuidador en guarderías y hoteles para mascotas', 'Auxiliar de tiendas especializadas en mascotas'],
    competencies: [
      'Apoya procedimientos básicos de atención animal bajo supervisión profesional.',
      'Aplica bioseguridad, manejo humanizado, limpieza y prevención de enfermedades.',
      'Administra historias clínicas, citas, inventarios y orientación responsable a tutores.',
      'Actúa con sensibilidad, responsabilidad, trabajo en equipo y ética profesional.',
    ],
    requirements: 'Documento de identidad, certificado de grado noveno y constancia de afiliación a la EPS.',
    certificate: 'El nombre exacto del certificado otorgado está pendiente de validar en el acto administrativo aplicable.',
  },
  {
    slug: 'procesos-administrativos',
    category: 'Administración',
    homeImage: `${import.meta.env.BASE_URL}images/administracion.jpg`,
    title: 'Técnico Laboral en Procesos Administrativos',
    description: 'Apoya la gestión documental y los procesos administrativos de las organizaciones.',
    icon: 'practicas',
    color: 'bg-blue-100 text-blue-600',
    image: `${import.meta.env.BASE_URL}images/administracion.jpg`,
    duration: '2 semestres',
    modality: 'Virtual',
    schedule: 'Clases virtuales en vivo por Zoom y horarios flexibles',
    platform: 'Q10',
    resolution: 'Resolución No. 08-063 del 19 de mayo de 2026',
    objectives: 'Formar técnicos que apoyen la gestión administrativa mediante procesos documentales, comerciales y de servicio al cliente con herramientas tecnológicas y principios de eficiencia.',
    curriculum: [
      ['Contabilidad básica', 'Gestión documental y trámites públicos', 'Liquidación de nómina', 'Habilidades para el trabajo y cultura emprendedora', 'Herramientas digitales e IA I', 'Inglés'],
      ['Servicio y atención al cliente', 'Ofimática para la oficina', 'Gestión de PQRS y mejora del servicio', 'Bases de datos y automatización de procesos', 'Emprendimiento y matemática aplicada', 'Herramientas digitales e IA II'],
    ],
    profile: 'El egresado apoya la gestión documental, la atención al cliente, los procesos contables básicos y el manejo de herramientas ofimáticas en organizaciones públicas y privadas.',
    occupations: ['Auxiliar administrativo', 'Auxiliar de oficina', 'Auxiliar de archivo y gestión documental', 'Recepcionista', 'Auxiliar de servicio al cliente', 'Auxiliar contable', 'Auxiliar de talento humano', 'Auxiliar de logística e inventarios'],
    competencies: [
      'Organiza, registra, clasifica y controla información administrativa.',
      'Gestiona correspondencia, archivos, atención al cliente y herramientas ofimáticas.',
      'Apoya procesos contables básicos, nómina, inventarios y bases de datos.',
      'Actúa con responsabilidad, orientación al servicio, ética y trabajo en equipo.',
    ],
    requirements: 'Documento de identidad, certificado de grado noveno y constancia de afiliación a la EPS.',
    certificate: 'El nombre exacto del certificado otorgado está pendiente de validar en el acto administrativo aplicable.',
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
