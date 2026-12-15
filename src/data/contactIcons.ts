import { siGithub } from 'simple-icons'

export interface ContactIcon {
  path: string
  /** Brand logos are solid shapes; the others are drawn as lines. */
  filled?: boolean
}

/** Icons on a 24 x 24 grid for the contact links. */
export const contactIcons = {
  mail: { path: 'M3.5 6.5h17v11h-17v-11Zm0 .5L12 13l8.5-6' },
  phone: { path: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z' },
  linkedin: {
    path: 'M4 2.5h16A1.500 1.500 0 0 1 21.500 4v16a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 20V4A1.500 1.500 0 0 1 4 2.500Zm1.600 7V18.500h2.800V9.500H5.600ZM7 5.400a1.650 1.650 0 1 0 0 3.300 1.650 1.650 0 0 0 0-3.300Zm3.500 4.100v9h2.800v-4.600c0-1.200.600-2 1.700-2s1.500.8 1.500 2v4.600h2.800v-5.200c0-2.600-1.400-4-3.500-4-1.200 0-2.100.6-2.600 1.400V9.500h-2.700Z',
    filled: true,
  },
  github: { path: siGithub.path, filled: true },
} satisfies Record<string, ContactIcon>
