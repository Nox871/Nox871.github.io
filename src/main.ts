import '@fontsource-variable/inter'
import '@fontsource/instrument-serif'
import '@fontsource/instrument-serif/400-italic.css'
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { i18n } from './i18n'
import { stories } from './data/stories'
import HomePage from './pages/HomePage.vue'
import StoryPage from './pages/StoryPage.vue'
import './styles/tokens.css'
import './styles/base.css'

export const createApp = ViteSSG(
  App,
  {
    base: import.meta.env.BASE_URL,
    // One static route per story, so each page is prerendered and can be shared by its link.
    routes: [
      { path: '/', component: HomePage },
      ...Object.keys(stories).map((id) => ({ path: `/proyectos/${id}`, component: StoryPage, props: { id } })),
    ],
    scrollBehavior(to, _from, saved) {
      if (saved) return { ...saved, behavior: 'instant' }
      if (to.hash) return { el: to.hash, top: 80, behavior: 'instant' }
      return { top: 0, behavior: 'instant' }
    },
  },
  ({ app }) => {
    app.use(i18n)
  },
)
