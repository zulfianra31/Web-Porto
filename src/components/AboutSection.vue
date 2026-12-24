<script setup>
import { Sparkles, FileText, Code2, Award, Globe, ArrowUpRight } from 'lucide-vue-next'
import CyclopsRevealAvatar from './CyclopsRevealAvatar.vue'

const props = defineProps({
  profile: Object,
  t: Object,
  lang: String,
})

const emit = defineEmits(['select-tab', 'notify'])

const statIcons = [Code2, Award, Globe]

function jumpToTab(tab) {
  emit('select-tab', tab)
  const el = document.getElementById('portfolio')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function handleCv(e) {
  if (props.profile.cvUrl === '#') {
    e.preventDefault()
    emit(
      'notify',
      props.lang === 'id'
        ? 'Link CV belum diisi — tambahkan nanti di src/data/portfolio.js'
        : 'CV link not set yet — add it later in src/data/portfolio.js',
    )
  }
}
</script>

<template>
  <section id="about" class="py-20 sm:py-24 space-y-12">
    <!-- Centered Header -->
    <div class="text-center space-y-2.5">
      <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
        {{ t.title }}
      </h2>
      <p class="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400">
        <Sparkles class="w-4 h-4 text-sky-400" />
        <span>{{ t.subtitle }}</span>
        <Sparkles class="w-4 h-4 text-sky-400" />
      </p>
    </div>

    <!-- Main About Split -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <!-- Narrative -->
      <div class="lg:col-span-7 space-y-5 order-2 lg:order-1">
        <h3 class="text-2xl sm:text-3xl font-bold text-white leading-snug">
          <span class="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent block text-lg sm:text-xl font-semibold mb-1">
            {{ t.hello }}
          </span>
          {{ profile.fullName }}
        </h3>

        <p class="text-sm sm:text-base text-slate-300/90 leading-relaxed">
          {{ t.p1 }}
        </p>

        <p class="text-sm sm:text-base text-slate-400 leading-relaxed">
          {{ t.p2 }}
        </p>

        <!-- Quote box -->
        <blockquote class="p-4 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] text-xs sm:text-sm italic text-slate-300">
          {{ t.quote }}
        </blockquote>

        <!-- Buttons -->
        <div class="flex flex-wrap items-center gap-3.5 pt-2">
          <a
            :href="profile.cvUrl"
            @click="handleCv"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all"
          >
            <FileText class="w-4 h-4" />
            <span>{{ t.btnCv }}</span>
          </a>

          <a
            href="#portfolio"
            @click="emit('select-tab', 'projects')"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-blue-400/30 bg-white/[0.03] text-sky-300 text-sm font-semibold hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all"
          >
            <Code2 class="w-4 h-4" />
            <span>{{ t.btnProjects }}</span>
          </a>
        </div>
      </div>

      <!-- Interactive Cyclops Reveal Portrait (Gambar 6) -->
      <div class="lg:col-span-5 flex justify-center order-1 lg:order-2">
        <CyclopsRevealAvatar :profile="profile" :lang="lang" />
      </div>
    </div>

    <!-- 3 Glass Stat Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
      <button
        v-for="(stat, idx) in t.stats"
        :key="stat.label"
        type="button"
        @click="jumpToTab(stat.tab)"
        class="group text-left p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-blue-400/35 backdrop-blur-xl transition-all hover:-translate-y-1 cursor-pointer"
      >
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
            <component :is="statIcons[idx]" class="w-5 h-5" />
          </div>
          <span class="text-3xl font-extrabold text-white">{{ stat.value }}</span>
        </div>

        <div class="flex items-end justify-between gap-2">
          <div>
            <div class="text-sm font-semibold uppercase tracking-wide text-slate-200">
              {{ stat.label }}
            </div>
            <div class="text-xs text-slate-400 mt-1">{{ stat.desc }}</div>
          </div>
          <ArrowUpRight class="w-4 h-4 text-slate-500 group-hover:text-sky-300 shrink-0 transition-colors" />
        </div>
      </button>
    </div>
  </section>
</template>
