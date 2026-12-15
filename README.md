# Portafolio de Andrés Díaz

Sitio personal con mis proyectos, en español e inglés y con modo claro y oscuro.
Se publica en <https://nox871.github.io/>.

## Stack y por qué

| Pieza | Para qué |
|---|---|
| **Vue 3** (`<script setup>`) | Interfaz hecha con componentes pequeños y reutilizables. |
| **Vite** | Servidor de desarrollo y empaquetado rápidos. |
| **TypeScript** | Tipos para los datos (por ejemplo, un proyecto siempre tiene textos en español e inglés). |
| **vue-i18n** | Textos de la interfaz en español e inglés, con selector. |
| **vite-ssg** | Genera el HTML ya con el contenido, para que cargue rápido y los buscadores lo lean. |
| **CSS con variables** | Los dos temas cambian solo los valores de `src/styles/tokens.css`. |
| **GitHub Actions + Pages** | Cada cambio en `main` compila y publica el sitio. |

## Cómo está organizado

```
src/
  components/    Secciones y piezas de la interfaz (HeroScene, ProjectIndex, ...)
  composables/   Lógica reutilizable: idioma, tema, saludo según la hora, progreso del scroll
  data/          Contenido: proyectos, perfil y habilidades, con textos ES y EN
  i18n/          Textos de la interfaz en cada idioma
  styles/        Variables de diseño (colores, espacios) y estilos base
  pages/         Página principal
public/
  assets/img/    Planetas, nube y montañas ya optimizados para la web
  cv/            CV en PDF
design-source/   Mis ilustraciones originales (planeta claro, planeta oscuro y nube)
tools/           Scripts que preparan las imágenes del sitio
```

## Cómo editar el contenido

- **Agregar un proyecto o un enlace:** `src/data/projects.ts`. Cada proyecto tiene su texto en español e inglés.
  Solo se muestran los enlaces que están en la lista `links`.
- **Cambiar mis datos de contacto:** `src/data/profile.ts`.
- **Cambiar un texto de la interfaz:** `src/i18n/es.ts` y `src/i18n/en.ts`.
- **Cambiar los colores:** `src/styles/tokens.css` (un bloque para el modo claro y otro para el oscuro).

## Comandos

```bash
npm install      # instala las dependencias
npm run dev      # servidor local con recarga automática
npm run build    # revisa los tipos y genera el sitio en dist/
npm run preview  # sirve dist/ para probarlo como se verá publicado
```

## Escena del cielo

La animación de bajada usa una variable CSS (`--p`, de 0 a 1) que `useScrollProgress` actualiza al hacer scroll.
El CSS mueve las nubes y agranda el planeta a partir de ese número, así que el trabajo de JavaScript por cada
movimiento es mínimo. Si el visitante prefiere menos movimiento (`prefers-reduced-motion`) o JavaScript no carga,
se muestra directamente la escena final.

## Imágenes

Los planetas y la nube son ilustraciones mías (carpeta `design-source/`). Los scripts de `tools/` las dejan listas
para la web (necesitan `numpy` y `Pillow`):

```bash
python tools/make_planet_assets.py design-source public/assets/img   # planetas y nube
```

El planeta gira sobre su eje porque la pintura se rota dentro de un círculo mientras la luz (las sombras de encima)
se queda quieta. Las nubes orbitan alrededor del planeta con CSS: cada una pasa por delante o por detrás según la
mitad de su órbita en la que esté.

---

## English summary

Personal portfolio built with Vue 3, Vite and TypeScript, prerendered with vite-ssg and deployed to
GitHub Pages with GitHub Actions. It is bilingual (Spanish and English, with `vue-i18n`), supports light and
dark themes through CSS variables, respects `prefers-reduced-motion`, and keeps all content in typed data files
under `src/data`. The planets and the cloud are the author's own illustrations; so are the mountains (design-source/).

## Añadir un proyecto

1. Agrega un objeto a la lista de `src/data/projects.ts` (nombre, frase corta, descripción, tecnologías y enlaces).
   En `main` van las dos o tres tecnologías que se ven en la tarjeta; `stack` es la lista completa.
   Los proyectos salen en una lista con una imagen grande, en el orden de projects.ts.
2. Capturas (opcional): guárdalas en `public/assets/projects/` (1440×900, .webp) y menciónalas en `images`.
3. Historia (opcional): agrega una entrada con el mismo `id` en `src/data/stories.ts`. La página y su enlace se crean solos.
4. Logo de una tecnología nueva: regístralo en `src/data/icons.ts`. Sin logo, se muestra solo el nombre.
5. Comprueba con `npm run build`.
