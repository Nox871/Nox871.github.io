// Interface strings in Spanish. The content of the projects lives in src/data.
export const es = {
  meta: {
    title: 'Andrés Díaz | Portafolio',
    description:
      'Portafolio de Andrés Pascual Díaz Riera, estudiante de Ingeniería de Sistemas e Informática. Aplicaciones web, datos y videojuegos.',
  },
  nav: {
    top: 'Volver arriba',
    home: 'Inicio',
    about: 'Sobre mí',
    timeline: 'Trayectoria',
    projects: 'Proyectos',
    skills: 'Habilidades',
    contact: 'Contacto',
    skip: 'Saltar al contenido',
    menu: 'Navegación principal',
  },
  toggles: {
    language: 'Idioma',
    theme: 'Tema',
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
  },
  descent: {
    name: 'Andrés Díaz',
    role: 'Estudiante de Ingeniería de Sistemas · UTP, Lima',
    hint: 'Desliza para descender',
    rail: 'Progreso del descenso',
    beats: [
      { label: "En la universidad", figure: "Top 10 %", title: "de mi facultad en la UTP, con dos Becas de Excelencia Académica." },
      { label: "Intercambio 2026", figure: "Colombia", title: "Una beca me llevó un semestre a Bucaramanga. Allí creé Convenia, una app que compara precios de supermercado." },
      { label: "Videojuegos", figure: "Threadbare", title: "Conté la historia de mi perro en un videojuego, y hoy está en el repositorio oficial." },
      { label: "Pixel art", figure: "21 páginas", title: "de guía para dibujar al estilo de Threadbare, la que me habría gustado tener al empezar." },
      { label: "Experiencia", figure: "Desde 2020", title: "ya trabajaba con datos, antes de entrar a la universidad. Después vinieron Santillana, CRC Perú Cruceros, donde los reportes pasaron a tomar un 40 % menos de tiempo, y Solera como desarrollador Full-Stack." },
    ],
  },
  greeting: {
    default: 'Hola, visitante',
    pool: ['Hola, visitante', 'Bienvenido a bordo', 'Aterrizaste a buena hora', 'Qué bueno verte por aquí', 'Hola, viajero'],
    morning: 'Buenos días, visitante',
    afternoon: 'Buenas tardes, visitante',
    evening: 'Buenas noches, visitante',
  },
  hero: {
    intro:
      'Soy Andrés Díaz, estudiante de Ingeniería de Sistemas e Informática en la UTP. Construyo aplicaciones web, automatizo reportes con SQL y Excel y desarrollo videojuegos con Godot. Busco un puesto remoto en desarrollo de software, datos o sistemas.',
    cvTitle: 'Descargar CV',
    cvSubtitle: 'PDF en español',
  },
  about: {
    title: 'Sobre mí',
    rotate: [
      'Construyo aplicaciones web.',
      'Automatizo reportes con SQL y Excel.',
      'Desarrollo videojuegos con Godot.',
    ],
  },
  timeline: {
    title: 'De 2020 a hoy.',
    kinds: {
      education: 'Estudios',
      work: 'Experiencia',
      community: 'Comunidad',
      project: 'Proyecto',
    },
  },
  projects: {
    title: 'Proyectos',
    lead: 'Lo que he construido.',
    index: 'Ir a un proyecto',
    stack: 'Tecnologías',
    links: 'Enlaces del proyecto',
    demo: 'Mini demo de la app',
    pause: 'Pausar demo',
    play: 'Reanudar demo',
  },
  skills: {
    title: 'Con esto construyo web, móvil, datos y videojuegos.',
  },
  story: {
    zoom: 'Ampliar imagen',
    close: 'Cerrar',
    previous: 'Anterior',
    next_image: 'Siguiente',
    guide: 'Ver la guía (PDF)',
    guideAlt: 'Páginas de la guía de pixel art',
    threads: 'Recupera los hilos',
    thread: 'Recoger hilo',
    index: 'Capítulos',
    inGame: 'diálogo del juego',
    kept: 'Se quedó',
    dropped: 'Quedó fuera',
    pending: 'Falta mi versión',
    draft: 'Borrador: faltan respuestas',
    noShots: 'Capturas pendientes',
    cta: 'La historia detrás',
    title: 'La historia detrás',
    back: 'Volver al portafolio',
    next: 'Siguiente proyecto',
    more: 'Seguir leyendo',
    play: 'Jugar en el navegador',
  },
  contact: {
    title: 'Contacto',
    lead: 'Si algo de lo que viste te interesa, escríbeme.',
    email: 'Correo',
    phone: 'Teléfono',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    rights: 'Hecho con Vue 3, Vite y TypeScript.',
  },
}

export type Messages = typeof es
