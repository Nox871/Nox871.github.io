<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ContactIcon from './ContactIcon.vue'
import { profile } from '../data/profile'

const { t } = useI18n()
const year = new Date().getFullYear()

const links = [
  { key: 'contact.email', href: `mailto:${profile.email}`, icon: 'mail' as const },
  { key: 'contact.linkedin', href: profile.linkedin, icon: 'linkedin' as const, external: true },
  { key: 'contact.github', href: profile.github, icon: 'github' as const, external: true },
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p>© {{ year }} Andrés Pascual Díaz Riera</p>
      <ul class="footer__links">
        <li v-for="link in links" :key="link.key">
          <a
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :aria-label="t(link.key)"
            :title="t(link.key)"
          >
            <ContactIcon :name="link.icon" width="20" height="20" />
          </a>
        </li>
      </ul>
      <p>{{ t('footer.rights') }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: var(--space-5);
  border-top: 1px solid var(--line);
  color: var(--text-muted);
  font-size: 0.9375rem;
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.footer__links {
  display: flex;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__links a {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--text);
  transition:
    color var(--motion-fast) ease,
    border-color var(--motion-fast) ease;
}

.footer__links a:hover {
  color: var(--accent);
  border-color: var(--accent);
}
</style>
