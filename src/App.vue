<script setup>
import { ref, computed } from 'vue'
import { portfolioData } from './data/portfolio'
import BackgroundEffects from './components/BackgroundEffects.vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import PortfolioShowcase from './components/PortfolioShowcase.vue'
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'

const savedLang = typeof window !== 'undefined' ? localStorage.getItem('porto_lang') : null
const lang = ref(savedLang === 'en' ? 'en' : 'id')
const activeTab = ref('projects')
const toast = ref('')
let toastTimer = null

const t = computed(() => portfolioData.i18n[lang.value])

function setLang(next) {
  lang.value = next
  if (typeof window !== 'undefined') {
    localStorage.setItem('porto_lang', next)
  }
}

function showToast(message) {
  toast.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2800)
}
</script>

<template>
  <div class="relative min-h-screen bg-[#050510] text-slate-100 flex flex-col">
    <BackgroundEffects />

    <Navbar
      :brand="portfolioData.profile.brand"
      :lang="lang"
      :labels="t.nav"
      @toggle-lang="setLang"
    />

    <main class="relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8">
      <HeroSection
        :profile="portfolioData.profile"
        :t="t.hero"
      />

      <AboutSection
        :profile="portfolioData.profile"
        :t="t.about"
        :lang="lang"
        @select-tab="activeTab = $event"
        @notify="showToast"
      />

      <PortfolioShowcase
        v-model:active-tab="activeTab"
        :lang="lang"
        :t="t.showcase"
        :projects="portfolioData.projects"
        :certificates="portfolioData.certificates"
        :tech-stack="portfolioData.techStack"
        @notify="showToast"
      />

      <ContactSection
        :profile="portfolioData.profile"
        :t="t.contact"
        :lang="lang"
        @notify="showToast"
      />
    </main>

    <Footer
      :full-name="portfolioData.profile.fullName"
      :location="portfolioData.profile.location"
      :t="t.footer"
    />

    <!-- Toast Notification -->
    <div
      v-if="toast"
      class="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl border border-blue-400/30 bg-[#0a0a1a]/95 backdrop-blur-md text-xs text-slate-100 shadow-2xl"
    >
      {{ toast }}
    </div>
  </div>
</template>
