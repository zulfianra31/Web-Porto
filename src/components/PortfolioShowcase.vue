<script setup>
import { ref, computed } from 'vue'
import {
  Code2,
  Award,
  Boxes,
  ExternalLink,
  ArrowRight,
  Github,
  X,
  Check,
  ShieldCheck,
} from 'lucide-vue-next'

const props = defineProps({
  activeTab: String,
  lang: String,
  t: Object,
  projects: Array,
  certificates: Array,
  techStack: Array,
})

const emit = defineEmits(['update:activeTab', 'notify'])

const selectedProject = ref(null)
const selectedCert = ref(null)
const brokenCertImages = ref({})

function markCertImageBroken(id) {
  brokenCertImages.value = { ...brokenCertImages.value, [id]: true }
}

const tabs = ['projects', 'certificates', 'techstack']

const activeTabIndex = computed(() => {
  const idx = tabs.indexOf(props.activeTab)
  return idx === -1 ? 0 : idx
})

const sliderStyle = computed(() => ({
  transform: `translateX(${activeTabIndex.value * 100}%)`,
}))

// Pre-computed micro-bit tiles (6x3 = 18 digital pixels) that converge & dissolve into the card
const bitTiles = Array.from({ length: 18 }, (_, i) => {
  const col = i % 6
  const row = Math.floor(i / 6)
  const bx = (col - 2.5) * 18 + ((i * 7) % 11 - 5)
  const by = (row - 1) * 18 + ((i * 13) % 11 - 5)
  const delay = ((i * 37) % 240)
  return { id: i, bx: `${bx}px`, by: `${by}px`, delay: `${delay}ms` }
})

function handlePlaceholderLink(e, url) {
  if (url === '#') {
    e.preventDefault()
    emit(
      'notify',
      props.lang === 'id'
        ? 'Link masih contoh — Anda bisa menggantinya di src/data/portfolio.js'
        : 'Link is a placeholder — update it in src/data/portfolio.js',
    )
  }
}
</script>

<template>
  <section id="portfolio" class="py-20 sm:py-24 space-y-10">
    <!-- Centered Section Header -->
    <div class="text-center space-y-2.5 max-w-2xl mx-auto">
      <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
        {{ t.title }}
      </h2>
      <p class="text-sm text-slate-400 leading-relaxed">
        {{ t.subtitle }}
      </p>
    </div>

    <!-- Full-Width 3-Column Glass Tab Bar with Smooth Sliding Pill -->
    <div class="relative p-2 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
      <div class="relative grid grid-cols-3">
        <!-- Sliding Active Background Pill -->
        <div
          :style="sliderStyle"
          class="pointer-events-none absolute inset-y-0 left-0 w-1/3 p-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div class="w-full h-full rounded-xl bg-gradient-to-r from-blue-600/35 via-sky-500/25 to-cyan-500/30 border border-blue-400/40 shadow-lg shadow-blue-950/40"></div>
        </div>

        <button
          type="button"
          @click="emit('update:activeTab', 'projects')"
          :class="[
            'relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 py-3.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer',
            activeTab === 'projects' ? 'text-white' : 'text-slate-400 hover:text-slate-200',
          ]"
        >
          <Code2
            :class="[
              'w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300',
              activeTab === 'projects' ? 'text-cyan-300 scale-110' : 'text-sky-400/70',
            ]"
          />
          <span>{{ t.tabs.projects }}</span>
        </button>

        <button
          type="button"
          @click="emit('update:activeTab', 'certificates')"
          :class="[
            'relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 py-3.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer',
            activeTab === 'certificates' ? 'text-white' : 'text-slate-400 hover:text-slate-200',
          ]"
        >
          <Award
            :class="[
              'w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300',
              activeTab === 'certificates' ? 'text-cyan-300 scale-110' : 'text-sky-400/70',
            ]"
          />
          <span>{{ t.tabs.certificates }}</span>
        </button>

        <button
          type="button"
          @click="emit('update:activeTab', 'techstack')"
          :class="[
            'relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 py-3.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer',
            activeTab === 'techstack' ? 'text-white' : 'text-slate-400 hover:text-slate-200',
          ]"
        >
          <Boxes
            :class="[
              'w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300',
              activeTab === 'techstack' ? 'text-cyan-300 scale-110' : 'text-sky-400/70',
            ]"
          />
          <span>{{ t.tabs.techstack }}</span>
        </button>
      </div>
    </div>

    <!-- Smooth Bit-Assemble Tab Content Transition -->
    <Transition name="tab-fade" mode="out-in">
      <!-- TAB 1: PROJECTS -->
      <div v-if="activeTab === 'projects'" key="projects" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="(project, idx) in projects"
          :key="project.id"
          :style="{ animationDelay: `${idx * 90}ms` }"
          class="animate-bit-card group relative rounded-2xl border border-white/10 bg-[#0a0a1a]/75 hover:border-blue-400/45 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-950/50"
        >
          <!-- Digital Bit-Assemble Mosaic Overlay -->
          <div class="pointer-events-none absolute inset-0 z-20 grid grid-cols-6 grid-rows-3 gap-1 p-1">
            <span
              v-for="bit in bitTiles"
              :key="bit.id"
              :style="{
                '--bx': bit.bx,
                '--by': bit.by,
                animationDelay: `calc(${idx * 90}ms + ${bit.delay})`,
              }"
              class="animate-bit-tile bg-gradient-to-br from-blue-400/40 to-cyan-300/35 border border-sky-300/30"
            ></span>
          </div>

          <!-- Subtle top shine line on hover -->
          <div class="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div class="p-5 space-y-4">
            <!-- Visual Preview Banner -->
            <div
              :class="[
                'relative h-44 rounded-xl border border-white/10 bg-gradient-to-br overflow-hidden flex flex-col items-center justify-center p-5 text-center',
                project.gradient,
              ]"
            >
              <div class="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              <span class="relative z-10 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#050510]/75 border border-white/10 text-sky-300 mb-3 group-hover:border-sky-400/40 transition-colors">
                {{ project.category }}
              </span>
              <h3 class="relative z-10 text-lg font-bold text-white group-hover:scale-105 transition-transform duration-300">
                {{ project.title }}
              </h3>
            </div>

            <!-- Content -->
            <div class="space-y-2.5">
              <h4 class="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                {{ project.title }}
              </h4>
              <p class="text-sm text-slate-400 leading-relaxed line-clamp-2">
                {{ project.shortDesc[lang] }}
              </p>
            </div>

            <!-- Tech Tags -->
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in project.tags"
                :key="tag"
                class="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Card Footer -->
          <div class="px-5 py-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
            <a
              :href="project.demoUrl"
              @click="handlePlaceholderLink($event, project.demoUrl)"
              class="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 transition-colors"
            >
              <span>{{ t.demoBtn }}</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              @click="selectedProject = project"
              class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-blue-500/20 border border-white/10 hover:border-blue-400/40 text-slate-200 transition-all cursor-pointer"
            >
              <span>{{ t.detailsBtn }}</span>
              <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </article>
      </div>

      <!-- TAB 2: CERTIFICATES -->
      <div v-else-if="activeTab === 'certificates'" key="certificates" class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          v-for="(cert, idx) in certificates"
          :key="cert.id"
          :style="{ animationDelay: `${idx * 90}ms` }"
          @click="selectedCert = cert"
          class="animate-bit-card group relative cursor-pointer p-5 rounded-2xl border border-white/10 bg-[#0a0a1a]/75 hover:border-blue-400/45 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-950/40 flex flex-col justify-between gap-4 overflow-hidden"
        >
          <!-- Bit-Assemble Overlay -->
          <div class="pointer-events-none absolute inset-0 z-20 grid grid-cols-6 grid-rows-3 gap-1 p-1">
            <span
              v-for="bit in bitTiles"
              :key="bit.id"
              :style="{
                '--bx': bit.bx,
                '--by': bit.by,
                animationDelay: `calc(${idx * 90}ms + ${bit.delay})`,
              }"
              class="animate-bit-tile bg-gradient-to-br from-blue-400/35 to-cyan-300/30 border border-sky-300/25"
            ></span>
          </div>

          <div class="space-y-3">
            <!-- Optional real certificate image preview from public/certificates/ -->
            <div
              v-if="cert.image && !brokenCertImages[cert.id]"
              class="w-full h-36 rounded-xl overflow-hidden border border-white/10 bg-[#050510]"
            >
              <img
                :src="cert.image"
                :alt="cert.title"
                @error="markCertImageBroken(cert.id)"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                <ShieldCheck class="w-5 h-5" />
              </div>
              <span class="text-xs font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                {{ cert.year }}
              </span>
            </div>

            <div>
              <span class="text-[11px] font-mono text-sky-400">{{ cert.issuer }}</span>
              <h3 class="text-base font-bold text-white mt-0.5 group-hover:text-sky-300 transition-colors">
                {{ cert.title }}
              </h3>
            </div>

            <p class="text-xs text-slate-400 leading-relaxed">
              {{ cert.desc[lang] }}
            </p>
          </div>

          <div class="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-medium text-sky-400">
            <span>{{ cert.category }}</span>
            <span class="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              {{ t.verifyBtn }}
              <ExternalLink class="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      <!-- TAB 3: TECH STACK -->
      <div v-else key="techstack" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div
          v-for="(item, idx) in techStack"
          :key="item.name"
          :style="{ animationDelay: `${idx * 45}ms` }"
          class="animate-bit-card group p-5 rounded-2xl border border-white/10 bg-[#0a0a1a]/75 hover:border-blue-400/45 hover:bg-blue-500/[0.08] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center justify-center text-center gap-3"
        >
          <div
            :class="[
              'w-12 h-12 rounded-xl border border-white/10 bg-[#050510] flex items-center justify-center font-mono text-xs font-bold group-hover:scale-110 group-hover:border-blue-400/35 transition-all',
              item.color,
            ]"
          >
            {{ item.badge }}
          </div>
          <div>
            <div class="text-sm font-semibold text-slate-100">{{ item.name }}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ item.category }}</div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- PROJECT DETAIL MODAL -->
    <Transition name="modal-pop">
      <div
        v-if="selectedProject"
        @click.self="selectedProject = null"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      >
        <div class="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0a0a1a] p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-mono text-sky-400">{{ selectedProject.category }}</span>
              <h3 class="text-xl font-bold text-white mt-1">{{ selectedProject.title }}</h3>
            </div>
            <button
              type="button"
              @click="selectedProject = null"
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <p class="text-sm text-slate-300 leading-relaxed">
            {{ selectedProject.fullDesc[lang] }}
          </p>

          <div class="p-4 rounded-xl border border-white/10 bg-white/[0.03] space-y-2.5">
            <h4 class="text-xs font-mono uppercase tracking-wider text-sky-300">
              {{ t.highlightsTitle }}
            </h4>
            <ul class="space-y-2 text-xs text-slate-300">
              <li
                v-for="(h, idx) in selectedProject.highlights[lang]"
                :key="idx"
                class="flex items-start gap-2"
              >
                <Check class="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{{ h }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in selectedProject.tags"
              :key="tag"
              class="text-xs font-mono px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.04] text-slate-300"
            >
              {{ tag }}
            </span>
          </div>

          <div class="pt-3 border-t border-white/10 flex items-center justify-end gap-2.5 text-xs font-semibold">
            <a
              :href="selectedProject.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08] inline-flex items-center gap-1.5"
            >
              <Github class="w-3.5 h-3.5" />
              <span>{{ t.repoBtn }}</span>
            </a>
            <a
              :href="selectedProject.demoUrl"
              @click="handlePlaceholderLink($event, selectedProject.demoUrl)"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:opacity-95 inline-flex items-center gap-1.5"
            >
              <span>{{ t.demoBtn }}</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </Transition>

    <!-- CERTIFICATE MODAL -->
    <Transition name="modal-pop">
      <div
        v-if="selectedCert"
        @click.self="selectedCert = null"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      >
        <div class="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0a0a1a] p-6 space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-mono text-sky-400">{{ selectedCert.issuer }} · {{ selectedCert.year }}</span>
              <h3 class="text-lg font-bold text-white mt-1">{{ selectedCert.title }}</h3>
            </div>
            <button
              type="button"
              @click="selectedCert = null"
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Embedded PDF Preview if pdfUrl exists -->
          <div
            v-if="selectedCert.pdfUrl"
            class="w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-white/10 bg-[#050510]"
          >
            <iframe
              :src="`${selectedCert.pdfUrl}#toolbar=0&navpanes=0`"
              :title="selectedCert.title"
              class="w-full h-full border-0"
            ></iframe>
          </div>

          <div
            v-else-if="selectedCert.image && !brokenCertImages[selectedCert.id]"
            class="w-full rounded-xl overflow-hidden border border-white/10 bg-[#050510]"
          >
            <img
              :src="selectedCert.image"
              :alt="selectedCert.title"
              @error="markCertImageBroken(selectedCert.id)"
              class="w-full max-h-64 object-contain"
            />
          </div>

          <p class="text-sm text-slate-300 leading-relaxed">{{ selectedCert.desc[lang] }}</p>

          <div class="flex justify-end pt-2 text-xs font-semibold">
            <a
              :href="selectedCert.verifyUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click="handlePlaceholderLink($event, selectedCert.verifyUrl)"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white inline-flex items-center gap-1.5"
            >
              <span>{{ t.verifyBtn }}</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>
