import type { Project } from './types'

/**
 * Projects shown in the portfolio. To add a link, add an item to `links`.
 * Every project here was verified against my CV and my GitHub account.
 */
export const projects: Project[] = [
  {
    id: 'convenia',
    name: 'Convenia',
    tagline: {
      es: 'Comparador de precios de supermercado',
      en: 'Supermarket price comparison app',
    },
    description: {
      es: 'Una app que junta los precios de cinco supermercados colombianos, guarda cómo cambian y dice dónde conviene comprar un producto o la lista entera.',
      en: 'An app that gathers prices from five Colombian supermarkets, keeps track of how they change and tells you where it pays to buy a product or a whole list.',
    },
    highlights: [
      {
        es: 'Compara D1, Éxito, Carulla, Jumbo y Olímpica y, según tu presupuesto, te dice dónde comprar toda la lista.',
        en: 'It compares D1, Éxito, Carulla, Jumbo and Olímpica and, given your budget, tells you where to buy the whole list.',
      },
      {
        es: 'Guarda el historial de cada producto, no solo el precio de hoy.',
        en: 'It keeps each product’s history, not just today’s price.',
      },
      {
        es: 'Lo hice yo solo: los scrapers, la base de datos, la API y la app.',
        en: 'I did all of it on my own: the scrapers, the database, the API and the app.',
      },
    ],
    stack: ['Flutter', 'Dart', 'Python', 'FastAPI', 'PostgreSQL'],
    main: ['Flutter', 'FastAPI', 'PostgreSQL'],
    links: [
      {
        label: { es: 'Código', en: 'Code' },
        url: 'https://github.com/Nox871/convenia',
      },
    ],
    cover: 'assets/projects/convenia-portada.webp',
    images: [
      {
        src: 'assets/projects/convenia-inicio.webp',
        title: { es: 'Busca un producto', en: 'Search for a product' },
        text: {
          es: 'Escribes lo que necesitas o eliges una categoría de compra, como lácteos, despensa o aseo.',
          en: 'You type what you need or pick a shopping category, such as dairy, pantry or cleaning.',
        },
        alt: {
          es: 'Pantalla de inicio de Convenia con un buscador de productos y categorías de compra.',
          en: 'Convenia home screen with a product search and shopping categories.',
        },
      },
      {
        src: 'assets/projects/convenia-lista.webp',
        title: { es: 'Arma tu lista', en: 'Build your list' },
        text: {
          es: 'La app dice en qué supermercado te conviene comprar toda la lista y cuánto te sobra de tu presupuesto.',
          en: 'The app tells you which supermarket is best for the whole list and how much of your budget is left.',
        },
        alt: {
          es: 'Una lista de compra con el supermercado recomendado, el total y el presupuesto.',
          en: 'A shopping list showing the recommended supermarket, the total and the budget.',
        },
      },
      {
        src: 'assets/projects/convenia-historial.webp',
        title: { es: 'Mira el historial', en: 'See the price history' },
        text: {
          es: 'Cada producto guarda su evolución de precio, en 30 días, 90 días o todo el registro.',
          en: 'Every product keeps its price evolution, over 30 days, 90 days or the whole record.',
        },
        alt: {
          es: 'Gráfico de la evolución del precio de un producto durante 30 días.',
          en: 'Chart of a product’s price over 30 days.',
        },
      },
    ],
  },
  {
    id: 'hilo',
    name: 'El hilo que no tejí',
    tagline: {
      es: 'Videojuego narrativo para Threadbare',
      en: 'Narrative video game for Threadbare',
    },
    description: {
      es: 'Una misión de siete escenas para Threadbare, con su historia, sus niveles, animaciones, recursos y código. Hoy está en el repositorio oficial del juego.',
      en: 'A seven-scene quest for Threadbare, with its story, levels, animations, assets and code. It is now in the game’s official repository.',
    },
    highlights: [
      {
        es: 'La aceptaron en el repositorio oficial (pull request n.º 3011).',
        en: 'It was accepted into the official repository (pull request #3011).',
      },
      {
        es: 'Después la remastericé, con mecánicas y assets nuevos.',
        en: 'Later I remastered it, with new mechanics and assets.',
      },
    ],
    stack: ['Godot 4', 'GDScript', 'Git / GitHub', 'LibreSprite'],
    main: ['Godot 4', 'LibreSprite'],
    links: [
      {
        label: { es: 'Pull request', en: 'Pull request' },
        url: 'https://github.com/endlessm/threadbare/pull/3011',
      },
      {
        label: { es: 'Jugar', en: 'Play' },
        url: 'https://nox871.github.io/threadbare-contrib/#quests/story_quests/el_hilo_que_no_teji/0_intro/el_hilo_que_no_teji_intro',
      },
    ],
  },
  {
    id: 'silabus',
    name: 'Silabus',
    tagline: {
      es: 'Tu semestre, semana a semana',
      en: 'Your semester, week by week',
    },
    description: {
      es: 'Subes el sílabo en PDF y te arma el semestre: los temas, las evaluaciones y la carga de cada semana. Lo lee un parser que escribí yo, sin IA.',
      en: 'You upload the syllabus PDF and it lays out the semester: the topics, the assessments and the workload of each week. A parser I wrote reads it, with no AI.',
    },
    highlights: [
      {
        es: 'El parser lo escribí yo y no usa IA: saca del PDF las evaluaciones, el cronograma y los temas.',
        en: 'I wrote the parser and it uses no AI: it pulls the assessments, schedule and topics out of the PDF.',
      },
      {
        es: 'Se puede usar con o sin cuenta. Con cuenta, la sesión va en una cookie HttpOnly y los datos en SQLite, con migraciones.',
        en: 'It can be used with or without an account. With one, the session lives in an HttpOnly cookie and the data in SQLite, with migrations.',
      },
      {
        es: 'Tiene pruebas automáticas, en el backend y en el frontend.',
        en: 'It has automated tests, in both the backend and the frontend.',
      },
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'TypeScript', 'Express', 'SQLite'],
    main: ['React', 'Node.js', 'SQLite'],
    links: [],
    images: [
      {
        src: 'assets/projects/silabus-semana.webp',
        title: { es: 'La semana', en: 'The week' },
        text: { es: 'Silabus muestra los cursos de la semana 6 con sus evaluaciones y su peso.', en: 'Silabus showing the week 6 courses with their assessments and weight.' },
        alt: { es: 'Silabus muestra los cursos de la semana 6 con sus evaluaciones y su peso.', en: 'Silabus showing the week 6 courses with their assessments and weight.' },
      },
      {
        src: 'assets/projects/silabus-ciclo.webp',
        title: { es: 'Todo el ciclo', en: 'The whole term' },
        text: { es: 'Vista del ciclo completo, semana por semana, con las evaluaciones de cada curso.', en: 'Full term view, week by week, with each course’s assessments.' },
        alt: { es: 'Vista del ciclo completo, semana por semana, con las evaluaciones de cada curso.', en: 'Full term view, week by week, with each course’s assessments.' },
      },
      {
        src: 'assets/projects/silabus-subir.webp',
        title: { es: 'Subir sílabos', en: 'Upload syllabi' },
        text: { es: 'Pantalla para subir los sílabos en PDF.', en: 'Screen to upload the syllabus PDFs.' },
        alt: { es: 'Pantalla para subir los sílabos en PDF.', en: 'Screen to upload the syllabus PDFs.' },
      },
    ],
  },
  {
    id: 'mentora',
    name: 'Mentora Bookshop',
    tagline: {
      es: 'Facturación para una librería',
      en: 'Invoicing for a bookstore',
    },
    description: {
      es: 'Una librería en línea donde el administrador gestiona el catálogo y los pedidos y los usuarios compran. Cuando toca facturar, un servicio aparte arma la factura electrónica para SUNAT; el envío lo dejé simulado.',
      en: 'An online bookshop where the admin manages the catalogue and the orders and users buy. When it is time to invoice, a separate service builds the electronic invoice for SUNAT; I left the submission simulated.',
    },
    highlights: [
      {
        es: 'La API está en Flask, con JWT y PostgreSQL, y el frontend en Vue 3.',
        en: 'The API is in Flask, with JWT and PostgreSQL, and the frontend in Vue 3.',
      },
      {
        es: 'El servicio de facturación está en PHP y se levanta con Docker.',
        en: 'The invoicing service is in PHP and runs with Docker.',
      },
    ],
    stack: ['Vue 3', 'TypeScript', 'Flask', 'PostgreSQL', 'JWT', 'PHP', 'Docker'],
    main: ['Vue 3', 'Flask', 'PHP'],
    links: [
      {
        label: { es: 'Backend', en: 'Backend' },
        url: 'https://github.com/Nox871/mentora-backend',
      },
      {
        label: { es: 'Frontend', en: 'Frontend' },
        url: 'https://github.com/Nox871/mentora-frontend',
      },
      {
        label: { es: 'Facturación', en: 'Invoicing' },
        url: 'https://github.com/Nox871/facturacion-sunat-service',
        storyOnly: true,
      },
    ],
    images: [
      {
        src: 'assets/projects/mentora-inicio.webp',
        title: { es: 'Portada', en: 'Home' },
        text: { es: 'Portada de Mentora Bookshop con el acceso al catálogo.', en: 'Mentora Bookshop home page with the link to the catalogue.' },
        alt: { es: 'Portada de Mentora Bookshop con el acceso al catálogo.', en: 'Mentora Bookshop home page with the link to the catalogue.' },
      },
      {
        src: 'assets/projects/mentora-catalogo.webp',
        title: { es: 'Catálogo', en: 'Catalogue' },
        text: { es: 'Catálogo con filtros por categoría y precio, con productos de ejemplo.', en: 'Catalogue with category and price filters, showing example products.' },
        alt: { es: 'Catálogo con filtros por categoría y precio, con productos de ejemplo.', en: 'Catalogue with category and price filters, showing example products.' },
      },
      {
        src: 'assets/projects/mentora-reportes.webp',
        title: { es: 'Reportes', en: 'Reports' },
        text: { es: 'Panel de administración con las ventas por mes, con datos de ejemplo.', en: 'Admin dashboard with monthly sales, using example data.' },
        alt: { es: 'Panel de administración con las ventas por mes, con datos de ejemplo.', en: 'Admin dashboard with monthly sales, using example data.' },
      },
    ],
  },
  {
    id: 'vidasana',
    name: 'VidaSana',
    tagline: {
      es: 'Citas médicas con Spring Boot y Angular',
      en: 'Medical appointments with Spring Boot and Angular',
    },
    description: {
      es: 'Un proyecto académico para reservar y gestionar citas médicas, con una API REST en Java y un frontend aparte en Angular.',
      en: 'A university project to book and manage medical appointments, with a REST API in Java and a separate Angular frontend.',
    },
    highlights: [
      {
        es: 'Cada rol tiene su panel: paciente, médico y administrador.',
        en: 'Each role has its own dashboard: patient, doctor and administrator.',
      },
      {
        es: 'Sesión con JWT, recuperación de contraseña por correo y pruebas de los controladores.',
        en: 'JWT sessions, password recovery by email and controller tests.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'Angular Material', 'MySQL', 'JWT'],
    main: ['Java', 'Spring Boot', 'Angular'],
    links: [],
  },
  {
    id: 'medisol',
    name: 'MediSol',
    tagline: {
      es: 'Gestión de citas médicas',
      en: 'Medical appointment management',
    },
    description: {
      es: 'Un sistema web para reservar y controlar las citas de una clínica universitaria. La idea era reemplazar los registros en papel.',
      en: 'A web system to book and manage the appointments of a university clinic. The idea was to replace paper records.',
    },
    highlights: [
      {
        es: 'Está hecho por capas, con Spring Boot y Spring Security.',
        en: 'It is built in layers, with Spring Boot and Spring Security.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Thymeleaf', 'MySQL'],
    main: ['Java', 'Spring Boot', 'MySQL'],
    links: [
      {
        label: { es: 'Código', en: 'Code' },
        url: 'https://github.com/Nox871/medisol_web',
      },
    ],
    images: [
      {
        src: 'assets/projects/medisol-inicio.webp',
        title: { es: 'Portada', en: 'Landing page' },
        text: { es: 'Portada de la clínica con acceso a la reserva de citas.', en: 'Clinic landing page with access to appointment booking.' },
        alt: { es: 'Portada de la clínica con acceso a la reserva de citas.', en: 'Clinic landing page with access to appointment booking.' },
      },
      {
        src: 'assets/projects/medisol-reserva.webp',
        title: { es: 'Reserva', en: 'Booking' },
        text: { es: 'El paciente elige especialidad, doctor, día y hora.', en: 'The patient picks specialty, doctor, day and time.' },
        alt: { es: 'El paciente elige especialidad, doctor, día y hora.', en: 'The patient picks specialty, doctor, day and time.' },
      },
      {
        src: 'assets/projects/medisol-agenda.webp',
        title: { es: 'Agenda', en: 'Schedule' },
        text: { es: 'Agenda del doctor con las citas del día, con datos de ejemplo.', en: 'The doctor’s schedule for the day, using example data.' },
        alt: { es: 'Agenda del doctor con las citas del día, con datos de ejemplo.', en: 'The doctor’s schedule for the day, using example data.' },
      },
    ],
  },
]
