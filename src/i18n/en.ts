import type { Messages } from './es'

// Interface strings in English. The content of the projects lives in src/data.
export const en: Messages = {
  meta: {
    title: 'Andrés Díaz | Portfolio',
    description:
      'Portfolio of Andrés Pascual Díaz Riera, a Systems and Computer Engineering student. Web applications, data and video games.',
  },
  nav: {
    top: 'Back to top',
    home: 'Home',
    about: 'About',
    timeline: 'Timeline',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    skip: 'Skip to content',
    menu: 'Main navigation',
  },
  toggles: {
    language: 'Language',
    theme: 'Theme',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  descent: {
    name: 'Andrés Díaz',
    role: 'Systems Engineering student · UTP, Lima',
    hint: 'Scroll to descend',
    rail: 'Descent progress',
    beats: [
      { label: "At university", figure: "Top 10%", title: "of my faculty at UTP, with two Academic Excellence Scholarships." },
      { label: "Exchange 2026", figure: "Colombia", title: "A scholarship took me to Bucaramanga for a semester. There I built Convenia, an app that compares supermarket prices." },
      { label: "Video games", figure: "Threadbare", title: "I told the story of my dog in a video game, and it is now in the official repository." },
      { label: "Pixel art", figure: "21 pages", title: "of guide to drawing in the Threadbare style, the one I wish I had had when starting." },
      { label: "Experience", figure: "Since 2020", title: "I was already working with data, before starting university. Santillana came later, then CRC Perú Cruceros, where reports came to take 40% less time, and Solera as a Full-Stack Developer." },
    ],
  },
  greeting: {
    default: 'Hello, visitor',
    pool: ['Hello, visitor', 'Welcome aboard', 'You landed at a good time', 'Good to see you here', 'Hi, traveler'],
    morning: 'Good morning, visitor',
    afternoon: 'Good afternoon, visitor',
    evening: 'Good evening, visitor',
  },
  hero: {
    intro:
      "I'm Andrés Díaz, a Systems and Computer Engineering student at UTP. I build web applications, automate reports with SQL and Excel, and develop video games with Godot. I am looking for a remote position in software development, data or systems.",
    cvTitle: 'Download resume',
    cvSubtitle: 'PDF in English',
  },
  about: {
    title: 'About me',
    rotate: [
      'I build web applications.',
      'I automate reports with SQL and Excel.',
      'I make video games with Godot.',
    ],
  },
  timeline: {
    title: 'From 2020 to today.',
    kinds: {
      education: 'Studies',
      work: 'Experience',
      community: 'Community',
      project: 'Project',
    },
  },
  projects: {
    title: 'Projects',
    lead: 'What I have built.',
    index: 'Jump to a project',
    stack: 'Technologies',
    links: 'Project links',
    demo: 'App mini demo',
    pause: 'Pause demo',
    play: 'Resume demo',
  },
  skills: {
    title: 'What I use to build web, mobile, data and games.',
  },
  story: {
    zoom: 'Enlarge image',
    close: 'Close',
    previous: 'Previous',
    next_image: 'Next',
    guide: 'Read the guide (PDF)',
    guideAlt: 'Pages of the pixel art guide',
    threads: 'Recover the threads',
    thread: 'Pick up thread',
    index: 'Chapters',
    inGame: 'line from the game',
    kept: 'Stayed in',
    dropped: 'Left out',
    pending: 'My answer is missing',
    draft: 'Draft: answers missing',
    noShots: 'Screenshots pending',
    cta: 'The story behind it',
    title: 'The story behind it',
    back: 'Back to the portfolio',
    next: 'Next project',
    more: 'Keep reading',
    play: 'Play in the browser',
  },
  contact: {
    title: 'Contact',
    lead: 'If anything you saw interests you, write to me.',
    email: 'Email',
    phone: 'Phone',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    rights: 'Built with Vue 3, Vite and TypeScript.',
  },
}
