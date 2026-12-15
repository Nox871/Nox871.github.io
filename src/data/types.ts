import type { Locale } from '../i18n'

/** A text that exists in every supported language. */
export type Localized = Record<Locale, string>

export interface ProjectLink {
  label: Localized
  url: string
  /** Listed on the story page only, to keep the card short. */
  storyOnly?: boolean
}

export interface ProjectImage {
  /** Path inside public/, for example assets/projects/convenia-inicio.webp */
  src: string
  alt: Localized
  /** Short name and one sentence for the demo step that shows this screen. */
  title: Localized
  text: Localized
}

export interface Project {
  id: string
  /** Screenshots of the real project. A project without them just does not show a gallery. */
  images?: ProjectImage[]
  /** The picture shown large for the project, when the first screenshot is not the best one. */
  cover?: string
  name: string
  tagline: Localized
  description: Localized
  highlights: Localized[]
  stack: string[]
  /* The few shown on the card; the story page lists the whole stack. */
  main: string[]
  /** Only links that really exist. A project without links just does not show them. */
  links: ProjectLink[]
}
