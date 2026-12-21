import type { Localized } from './types'

export type TimelineKind = 'education' | 'work' | 'community' | 'project'

export interface TimelineEntry {
  id: string
  kind: TimelineKind
  /** Year shown large on the left. */
  year: string
  period: Localized
  title: Localized
  place: string
  detail: Localized
}

/** Newest first. Every entry comes from my CV (dates, places and numbers included). */
export const timeline: TimelineEntry[] = [
  {
    id: 'gamelab7',
    kind: 'community',
    year: '2026',
    period: { es: 'Octubre 2026 – actualidad', en: 'October 2026 – present' },
    title: { es: 'Mentor en formación', en: 'Mentor in training' },
    place: 'GameLab 7.0',
    detail: {
      es: 'Me preparo para acompañar a nuevos participantes a partir de lo que aprendí construyendo para Threadbare.',
      en: 'I am getting ready to guide new participants, based on what I learned building for Threadbare.',
    },
  },
  {
    id: 'upb',
    kind: 'education',
    year: '2026',
    period: { es: 'Julio – noviembre 2026', en: 'July – November 2026' },
    title: { es: 'Intercambio con la Beca Alianza del Pacífico', en: 'Exchange on the Pacific Alliance Scholarship' },
    place: 'Universidad Pontificia Bolivariana · Bucaramanga, Colombia',
    detail: {
      es: 'Cursé Hacking Ético, Aseguramiento de Infraestructura de Redes y Desarrollo de Videojuegos, entre otros cursos.',
      en: 'I took Ethical Hacking, Network Infrastructure Assurance and Video Game Development, among other courses.',
    },
  },
  {
    id: 'cgm',
    kind: 'community',
    year: '2026',
    period: { es: 'Agosto – septiembre 2026', en: 'August – September 2026' },
    title: { es: 'Guía de pixel art de 21 páginas', en: 'A 21-page pixel art guide' },
    place: 'Collaborative Game Making 4.0',
    detail: {
      es: 'Escribí una guía para dibujar con el estilo de Threadbare y la compartí con la comunidad.',
      en: 'I wrote a guide to drawing in the Threadbare style and shared it with the community.',
    },
  },
  {
    id: 'hilo',
    kind: 'project',
    year: '2026',
    period: { es: 'Mayo 2026 – actualidad', en: 'May 2026 – present' },
    title: { es: 'El hilo que no tejí', en: 'El hilo que no tejí' },
    place: 'Threadbare · Endless Access',
    detail: {
      es: 'Empezó en GameLab 6.0. Luego la remastericé con mecánicas y assets nuevos, y hoy está en el repositorio oficial (pull request n.º 3011).',
      en: 'It started at GameLab 6.0. Then I remastered it with new mechanics and assets, and it is now in the official repository (pull request #3011).',
    },
  },
  {
    id: 'merit',
    kind: 'education',
    year: '2025',
    period: { es: 'Agosto 2025 y marzo 2026', en: 'August 2025 and March 2026' },
    title: { es: 'Dos veces Beca de Excelencia Académica', en: 'Two-time Academic Excellence Scholarship' },
    place: 'Universidad Tecnológica del Perú',
    detail: {
      es: 'Décimo Superior de la facultad. En el ciclo 2025-II fui el puesto 6 de 361 alumnos del campus.',
      en: 'Top tenth of the faculty. In the 2025-II term I ranked 6th among 361 students on campus.',
    },
  },
  {
    id: 'solera',
    kind: 'work',
    year: '2024',
    period: { es: 'Julio 2024 – junio 2026', en: 'July 2024 – June 2026' },
    title: { es: 'Desarrollador Full-Stack', en: 'Full-Stack Developer' },
    place: 'Solera · Lima, híbrido',
    detail: {
      es: 'Interfaces con Angular y Vue.js, APIs REST en Python con Django, Flask y FastAPI, y bases de datos PostgreSQL.',
      en: 'Interfaces with Angular and Vue.js, REST APIs in Python with Django, Flask and FastAPI, and PostgreSQL databases.',
    },
  },
  {
    id: 'crc',
    kind: 'work',
    year: '2024',
    period: { es: 'Febrero – junio 2024', en: 'February – June 2024' },
    title: { es: 'Administrador de base de datos', en: 'Database administrator' },
    place: 'CRC Perú Cruceros',
    detail: {
      es: 'Automaticé reportes con SQL y Excel, y el informe para gerencia pasó a tomar 40 % menos de tiempo. Resolví el 100 % de las incidencias de nivel 1 y 2.',
      en: 'I automated reports with SQL and Excel, and the report for management took 40% less time. I resolved 100% of level 1 and 2 incidents.',
    },
  },
  {
    id: 'santillana',
    kind: 'work',
    year: '2023',
    period: { es: 'Enero – junio 2023', en: 'January – June 2023' },
    title: { es: 'Digitador de inteligencia de negocios', en: 'Business intelligence data entry' },
    place: 'Santillana Perú',
    detail: {
      es: 'Depuré datos de CRM y reportes de Power BI, y con macros de Excel reduje 28 % el tiempo de procesamiento.',
      en: 'I cleaned CRM data and Power BI reports, and cut processing time by 28% with Excel macros.',
    },
  },
  {
    id: 'utp',
    kind: 'education',
    year: '2022',
    period: { es: 'Septiembre 2022', en: 'September 2022' },
    title: { es: 'Empiezo Ingeniería de Sistemas e Informática', en: 'I start Systems and Computer Engineering' },
    place: 'Universidad Tecnológica del Perú · Lima',
    detail: {
      es: 'Desde ahí: aplicaciones web con Java y Python, bases de datos y mucho Excel.',
      en: 'Since then: web applications with Java and Python, databases and a lot of Excel.',
    },
  },
  {
    id: 'sodimac',
    kind: 'work',
    year: '2020',
    period: { es: 'Febrero – octubre 2020', en: 'February – October 2020' },
    title: { es: 'Digitador', en: 'Data entry clerk' },
    place: 'Sodimac',
    detail: {
      es: 'Validé facturas en bases de datos internas y coordiné fletes con seguimiento en Excel, cumpliendo el 95 % de los plazos.',
      en: 'I validated invoices in internal databases and coordinated freight with Excel tracking, meeting 95% of deadlines.',
    },
  },
]
