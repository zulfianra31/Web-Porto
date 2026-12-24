<script setup>
import { ref, computed } from 'vue'
import { MapPin, GraduationCap, Sparkles } from 'lucide-vue-next'

defineProps({
  profile: Object,
  t: Object,
})

const cardEl = ref(null)
const rotateX = ref(0)
const rotateY = ref(0)
const swingZ = ref(0)
const glareX = ref(50)
const glareY = ref(50)
const isHovering = ref(false)
const isDragging = ref(false)
let dragStartX = 0

function onPointerMove(e) {
  if (!cardEl.value) return
  const rect = cardEl.value.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width
  const y = (e.clientY - rect.top) / rect.height

  glareX.value = Math.round(x * 100)
  glareY.value = Math.round(y * 100)

  if (isDragging.value) {
    const dx = e.clientX - dragStartX
    swingZ.value = Math.max(-18, Math.min(18, dx * 0.14))
    rotateY.value = Math.max(-22, Math.min(22, dx * 0.18))
    rotateX.value = 4
  } else {
    rotateY.value = (x - 0.5) * 18
    rotateX.value = (0.5 - y) * 14
    swingZ.value = (x - 0.5) * -5
  }
}

function onPointerEnter() {
  isHovering.value = true
}

function onPointerDown(e) {
  isDragging.value = true
  dragStartX = e.clientX
  e.currentTarget.setPointerCapture?.(e.pointerId)
}

function onPointerUp() {
  isDragging.value = false
  swingZ.value = 0
}

function onPointerLeave() {
  isHovering.value = false
  isDragging.value = false
  rotateX.value = 0
  rotateY.value = 0
  swingZ.value = 0
  glareX.value = 50
  glareY.value = 50
}

const cardStyle = computed(() => ({
  transform: `perspective(1000px) rotateZ(${swingZ.value}deg) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg)`,
  transition: isDragging.value
    ? 'transform 0.06s linear'
    : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
  transformOrigin: 'top center',
}))

const glareStyle = computed(() => ({
  background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, rgba(125, 211, 252, 0.22), transparent 60%)`,
  opacity: isHovering.value ? 1 : 0,
}))
</script>

<template>
  <div class="relative flex flex-col items-center select-none pt-2 pb-4">
    <!-- Hanging Strap / Lanyard Ribbon -->
    <div class="relative z-10 flex flex-col items-center pointer-events-none">
      <!-- Woven Strap -->
      <div
        class="w-11 h-24 sm:h-28 bg-gradient-to-b from-blue-950 via-[#0f172a] to-blue-900/90 border-x border-blue-400/25 relative overflow-hidden shadow-lg"
      >
        <div
          class="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(56,189,248,0.35)_4px,rgba(56,189,248,0.35)_5px)]"
        ></div>
        <div
          class="absolute inset-0 flex items-center justify-center [writing-mode:vertical-rl] text-[9px] font-mono tracking-[0.28em] text-sky-300/75 uppercase"
        >
          ZULFIAN • ID
        </div>
      </div>

      <!-- Metallic Buckle & Clasp -->
      <div class="w-12 h-3.5 rounded-sm bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 border border-slate-200/40 shadow-md -mt-0.5"></div>
      <div class="w-5 h-5 rounded-b-lg border-2 border-slate-400 bg-transparent -mt-1"></div>
      <div class="w-2.5 h-3 bg-slate-300 rounded-full -mt-2 shadow"></div>
    </div>

    <!-- Swinging 3D ID Card -->
    <div
      ref="cardEl"
      :style="cardStyle"
      @pointermove="onPointerMove"
      @pointerenter="onPointerEnter"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointerleave="onPointerLeave"
      class="relative -mt-1.5 w-[285px] sm:w-[305px] rounded-[24px] p-[1.5px] bg-gradient-to-b from-blue-400/50 via-white/15 to-cyan-400/40 shadow-2xl shadow-blue-950/60 cursor-grab active:cursor-grabbing"
    >
      <!-- Inner Card Body -->
      <div class="relative rounded-[22.5px] bg-[#090d1f] overflow-hidden p-5 space-y-4">
        <!-- Dynamic Holographic Glare -->
        <div
          :style="glareStyle"
          class="pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
        ></div>

        <!-- Card Slot Punch -->
        <div class="flex justify-center">
          <div class="w-12 h-2.5 rounded-full bg-[#050510] border border-white/15 shadow-inner"></div>
        </div>

        <!-- Top Badge Row -->
        <div class="flex items-center justify-between text-[10px] font-mono">
          <span class="text-sky-400 tracking-widest uppercase">PASS // 2026</span>
          <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            ACTIVE
          </span>
        </div>

        <!-- Photo Frame -->
        <div class="relative mx-auto w-full aspect-[4/3.6] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-blue-950/80 via-[#0b1126] to-cyan-950/60 flex items-center justify-center">
          <img
            v-if="profile.photoUrl"
            :src="profile.photoUrl"
            :alt="profile.fullName"
            class="w-full h-full object-cover"
            draggable="false"
          />
          <div v-else class="flex flex-col items-center justify-center text-center p-4">
            <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 p-[2px] shadow-lg shadow-blue-500/20">
              <div class="w-full h-full rounded-full bg-[#070b1a] flex items-center justify-center text-2xl font-extrabold text-white tracking-wider">
                {{ profile.initials }}
              </div>
            </div>
            <span class="text-[10px] font-mono text-slate-400 mt-3">
              public/photo.jpg
            </span>
          </div>

          <!-- Subtle bottom vignette -->
          <div class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090d1f]/80 to-transparent"></div>
        </div>

        <!-- Name & Details -->
        <div class="space-y-1 text-center">
          <h2 class="text-base font-bold text-white tracking-tight leading-snug">
            {{ profile.fullName }}
          </h2>
          <p class="text-xs font-medium text-sky-300">
            Vue Developer &amp; Security Learner
          </p>
        </div>

        <!-- Compact Meta Strip -->
        <div class="grid grid-cols-2 gap-2 text-[11px]">
          <div class="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300">
            <GraduationCap class="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span class="truncate">{{ t.cardEducationValue }}</span>
          </div>
          <div class="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300">
            <MapPin class="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span class="truncate">Bandung</span>
          </div>
        </div>

        <!-- Footer Barcode Decoration -->
        <div class="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>ID: ZRA-BDG-01</span>
          <div class="flex items-center gap-[2px] opacity-60">
            <span class="w-[2px] h-3.5 bg-slate-300"></span>
            <span class="w-[1px] h-3.5 bg-slate-400"></span>
            <span class="w-[3px] h-3.5 bg-slate-300"></span>
            <span class="w-[1px] h-3.5 bg-slate-400"></span>
            <span class="w-[2px] h-3.5 bg-slate-300"></span>
            <span class="w-[1px] h-3.5 bg-slate-400"></span>
            <span class="w-[2px] h-3.5 bg-slate-300"></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Subtle interaction hint -->
    <p class="mt-3 inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
      <Sparkles class="w-3 h-3 text-sky-400" />
      <span>Hover / geser kartu lanyard</span>
    </p>
  </div>
</template>
