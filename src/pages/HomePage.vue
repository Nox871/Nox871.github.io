<script setup lang="ts">
import AboutSection from '../components/AboutSection.vue'
import AppHeader from '../components/AppHeader.vue'
import ContactSection from '../components/ContactSection.vue'
import HeroScene from '../components/HeroScene.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import SideDock from '../components/SideDock.vue'
import SkillsSection from '../components/SkillsSection.vue'
import TimelineSection from '../components/TimelineSection.vue'
import { useSectionSteps } from '../composables/useSectionSteps'

useSectionSteps()
</script>

<template>
  <AppHeader />
  <SideDock />
  <main id="main">
    <HeroScene />
    <ProjectsSection />
    <AboutSection />
    <TimelineSection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>
