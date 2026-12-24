<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X } from 'lucide-vue-next'

defineProps({
  brand: String,
  lang: String,
  labels: Object,
})

const emit = defineEmits(['toggle-lang'])
const mobileOpen = ref(false)
const scrolled = ref(false)

const navItems = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'portfolio', href: '#portfolio' },
  { id: 'contact', href: '#contact' },
]

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-[#050510]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-blue-950/20'
        : 'bg-transparent border-b border-transparent',
    ]"
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
      <!-- Gradient Brand -->
      <a
        href="#home"
        class="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent"
      >
        {{ brand }}
      </a>

      <!-- Desktop Links -->
      <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          class="relative py-1 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-400 after:to-cyan-300 hover:after:w-full after:transition-all"
        >
          {{ labels[item.id] }}
        </a>
      </nav>

      <!-- Language Toggle & Mobile Menu -->
      <div class="flex items-center gap-2.5">
        <div
          class="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-xs font-mono backdrop-blur-md"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            @click="lang !== 'id' && emit('toggle-lang', 'id')"
            :class="[
              'px-2.5 py-1 rounded-full transition-all cursor-pointer',
              lang === 'id'
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white',
            ]"
          >
            ID
          </button>
          <button
            type="button"
            @click="lang !== 'en' && emit('toggle-lang', 'en')"
            :class="[
              'px-2.5 py-1 rounded-full transition-all cursor-pointer',
              lang === 'en'
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white',
            ]"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Toggle menu"
        >
          <X v-if="mobileOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <div
      v-if="mobileOpen"
      class="md:hidden bg-[#07071a]/95 backdrop-blur-xl border-b border-white/10 px-5 py-4 space-y-2 text-sm"
    >
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="item.href"
        @click="mobileOpen = false"
        class="block px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
      >
        {{ labels[item.id] }}
      </a>
    </div>
  </header>
</template>
