<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import {
  Sparkles,
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Shield,
} from 'lucide-vue-next'
import LanyardCard from './LanyardCard.vue'

const props = defineProps({
  profile: Object,
  t: Object,
})

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  shield: Shield,
}

// Smooth typing animation for roles
const typedText = ref('')
let roleIndex = 0
let charIndex = 0
let isDeleting = false
let timeoutId = null

function tick() {
  const roles = props.t.roles
  const current = roles[roleIndex % roles.length]

  if (!isDeleting) {
    charIndex++
    typedText.value = current.slice(0, charIndex)
    if (charIndex === current.length) {
      isDeleting = true
      timeoutId = setTimeout(tick, 1800)
      return
    }
    timeoutId = setTimeout(tick, 65)
  } else {
    charIndex--
    typedText.value = current.slice(0, charIndex)
    if (charIndex === 0) {
      isDeleting = false
      roleIndex = (roleIndex + 1) % roles.length
      timeoutId = setTimeout(tick, 350)
      return
    }
    timeoutId = setTimeout(tick, 35)
  }
}

watch(
  () => props.t.roles,
  () => {
    if (timeoutId) clearTimeout(timeoutId)
    roleIndex = 0
    charIndex = 0
    isDeleting = false
    typedText.value = ''
    tick()
  },
)

onMounted(() => tick())
onUnmounted(() => {
  if (timeoutId) clearTimeout(timeoutId)
})
</script>

<template>
  <section id="home" class="min-h-[92vh] flex items-center pt-20 pb-14">
    <div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: Polished Intro, Tech Pills, CTA & Socials -->
      <div class="lg:col-span-7 space-y-7">
        <!-- Glowing Badge -->
        <div
          class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 text-xs font-medium text-sky-300 backdrop-blur-md"
        >
          <Sparkles class="w-3.5 h-3.5 text-cyan-300" />
          <span>{{ t.badge }}</span>
        </div>

        <!-- Two-line Gradient Headline & Typing Subtitle -->
        <div class="space-y-3">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
            <span class="bg-gradient-to-r from-white via-blue-100 to-sky-200 bg-clip-text text-transparent block">
              {{ profile.firstName }}
            </span>
            <span class="bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent block">
              {{ profile.lastName }}
            </span>
          </h1>

          <!-- Typing Role Subtitle -->
          <div class="h-8 flex items-center text-lg sm:text-xl font-medium text-slate-200">
            <span>{{ typedText }}</span>
            <span class="ml-0.5 inline-block w-[2px] h-5 bg-cyan-400 animate-blink"></span>
          </div>
        </div>

        <!-- Concise Bio -->
        <p class="text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg">
          {{ t.bio }}
        </p>

        <!-- Refined Tech Pills -->
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-for="tech in profile.quickStack"
            :key="tech"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0b1024]/80 border border-white/10 text-slate-300 hover:border-blue-400/45 hover:text-white hover:-translate-y-0.5 transition-all"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-sky-400/80"></span>
            {{ tech }}
          </span>
        </div>

        <!-- Balanced CTA Row + Social Links -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#portfolio"
            class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition-all"
          >
            <span>{{ t.ctaProjects }}</span>
            <ArrowUpRight class="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-slate-200 text-sm font-semibold hover:bg-white/[0.09] hover:border-blue-400/40 hover:-translate-y-0.5 transition-all backdrop-blur-md"
          >
            <Mail class="w-4 h-4 text-sky-400" />
            <span>{{ t.ctaContact }}</span>
          </a>

          <div class="hidden sm:block h-6 w-px bg-white/10 mx-1"></div>

          <!-- Social Icon Group -->
          <div class="flex items-center gap-2">
            <a
              v-for="soc in profile.socials"
              :key="soc.name"
              :href="soc.url"
              target="_blank"
              rel="noopener noreferrer"
              :title="soc.name"
              class="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-slate-400 hover:text-sky-300 hover:border-blue-400/45 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all"
            >
              <component :is="iconMap[soc.icon]" class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <!-- Right: Interactive Hanging Lanyard ID Card -->
      <div class="lg:col-span-5 flex justify-center lg:justify-end">
        <LanyardCard :profile="profile" :t="t" />
      </div>
    </div>
  </section>
</template>
