import type { Localized } from './types'

export const profile = {
  name: 'Andrés Pascual Díaz Riera',
  email: 'andrespdr17@gmail.com',
  phone: '+51 932 442 542',
  phoneHref: 'tel:+51932442542',
  linkedin: 'https://www.linkedin.com/in/andres-pascual-diaz-riera',
  github: 'https://github.com/Nox871',
  /** One resume per language. */
  cv: {
    es: 'cv/CV_Andres_Pascual_Diaz_Riera_ES.pdf',
    en: 'cv/CV_Andres_Pascual_Diaz_Riera_EN.pdf',
  } as Localized,
}

/** The practical facts. Achievements are not repeated here: the descent already tells them. */
export const aboutFacts: { label: Localized; text: Localized }[] = [
  {
    label: { es: 'Estudios', en: 'Studies' },
    text: { es: 'Ingeniería de Sistemas e Informática en la UTP. El décimo ciclo empieza en marzo de 2027.', en: 'Systems and Computer Engineering at UTP. The tenth term starts in March 2027.' },
  },
  {
    label: { es: 'Ahora', en: 'Now' },
    text: { es: 'Me estoy formando como mentor en GameLab 7.0.', en: 'I am training as a mentor at GameLab 7.0.' },
  },
  {
    label: { es: 'Idiomas', en: 'Languages' },
    text: { es: 'Español nativo e inglés B2, certificado con el EF SET.', en: 'Native Spanish and B2 English, certified with the EF SET.' },
  },
  {
    label: { es: 'Dónde', en: 'Where' },
    text: { es: 'Lima, Perú.', en: 'Lima, Peru.' },
  },
]

export interface SkillGroup {
  title: Localized
  items: string[]
  /** English names, only where they differ from `items`. */
  itemsEn?: string[]
  /** Items without a logo, such as spoken languages. */
  plain?: boolean
}

export const skillGroups: SkillGroup[] = [
  {
    title: { es: 'Lenguajes y frameworks', en: 'Languages and frameworks' },
    items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Flask', 'Dart', 'Flutter', 'JavaScript', 'TypeScript', 'Node.js', 'PHP', 'Vue.js', 'React', 'Angular', 'HTML5', 'CSS3', 'GDScript'],
  },
  {
    title: { es: 'Bases de datos', en: 'Databases' },
    items: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite'],
  },
  {
    title: { es: 'Herramientas', en: 'Tools' },
    items: ['Git / GitHub', 'Docker', 'Power BI', 'Figma', 'Godot', 'LibreSprite', 'Microsoft Office'],
  },
  {
    title: { es: 'Idiomas', en: 'Languages spoken' },
    items: ['Español (nativo)', 'Inglés (B2, EF SET)'],
    itemsEn: ['Spanish (native)', 'English (B2, EF SET)'],
    plain: true,
  },
]
