<script setup>
import { ArrowUp } from 'lucide-vue-next'

defineProps({
  fullName: String,
  location: String,
  t: Object,
})
</script>

<template>
  <footer class="relative z-10 border-t border-white/10 py-8">
    <div class="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <div>© {{ new Date().getFullYear() }} {{ fullName }} — {{ location }}. {{ t.rights }}</div>
      <a
        href="#home"
        class="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300 transition-colors"
      >
        <span>{{ t.backToTop }}</span>
        <ArrowUp class="w-3.5 h-3.5" />
      </a>
    </div>
  </footer>
</template>
