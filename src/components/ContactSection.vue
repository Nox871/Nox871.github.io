<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { profile } from '../data/profile'
import ContactIcon from './ContactIcon.vue'

const { t } = useI18n()
const base = import.meta.env.BASE_URL

const items = [
  { key: 'contact.phone', label: profile.phone, href: profile.phoneHref, icon: 'phone' as const },
  { key: 'contact.linkedin', label: 'andres-pascual-diaz-riera', href: profile.linkedin, icon: 'linkedin' as const, external: true },
  { key: 'contact.github', label: 'Nox871', href: profile.github, icon: 'github' as const, external: true },
]
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="container">
      <p class="eyebrow reveal">{{ t('nav.contact') }}</p>
      <h2 id="contact-title" class="section__title reveal">{{ t('contact.lead') }}</h2>
      <a class="mail reveal" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      <ul class="list reveal">
        <li v-for="item in items" :key="item.key">
          <span class="label">{{ t(item.key) }}</span>
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
          >
            <ContactIcon :name="item.icon" width="20" height="20" />
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>

    <!-- The whole painting, uncut. Its edges fade into the page. -->
    <div class="landscape" aria-hidden="true">
      <img class="landscape__img landscape__img--light" :src="`${base}assets/img/mountains-light.webp`" alt="" width="1800" height="767" loading="lazy" decoding="async" />
      <img class="landscape__img landscape__img--dark" :src="`${base}assets/img/mountains-dark.webp`" alt="" width="1800" height="863" loading="lazy" decoding="async" />
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-bottom: 14rem;
}

.mail {
  display: inline-block;
  /* Not the display face: its "1" reads as an "l". */
  font-size: clamp(1.5rem, 5vw, 3.75rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: var(--text);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.12em;
  overflow-wrap: anywhere;
  transition: color var(--motion-base) var(--ease-out);
}

.mail:hover {
  color: var(--accent);
}

.list {
  display: grid;
  gap: var(--space-5) var(--space-7);
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  margin: var(--space-7) 0 0;
  padding: var(--space-5) 0 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.list li {
  display: grid;
  gap: var(--space-1);
}

.label {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.list a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  color: var(--text);
  font-size: 1.125rem;
  font-weight: 500;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
}

.list a:hover {
  color: var(--accent);
}

/* The painting rises behind the contact details and fades into the page above. */
.landscape {
  position: absolute;
  z-index: -1;
  inset: auto 0 0;
  height: 68%;
  -webkit-mask-image: linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.35) 35%, #000 72%);
  mask-image: linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.35) 35%, #000 72%);
}

.landscape__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 62%;
}

/* Keeps the text readable where it crosses the mountains. */
.contact > .container {
  text-shadow: 0 0 12px var(--surface), 0 0 4px var(--surface);
}

/* One screen with the footer (93px) on desktop. */
@media (min-width: 60rem) {
  .contact {
    min-height: calc(100vh - 93px);
    padding-block: calc(68px + var(--space-6)) var(--space-6);
  }

  .section__title {
    max-width: none;
    font-size: clamp(2rem, 3.4vw, 3.2rem);
  }

  .list {
    margin-top: var(--space-5);
  }
}

.landscape__img--dark {
  display: none;
}
</style>

<!-- Not scoped on purpose: these rules depend on the theme set on the <html> element. -->
<style>
:root[data-theme='dark'] .landscape__img--light {
  display: none;
}

:root[data-theme='dark'] .landscape__img--dark {
  display: block;
}
</style>
