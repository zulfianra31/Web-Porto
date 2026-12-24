<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  profile: Object,
  lang: String,
})

const boxEl = ref(null)
const mouseX = ref(50)
const mouseY = ref(50)
const isHovering = ref(false)
const photoBroken = ref(false)
const cyclopsBroken = ref(false)

function onPointerMove(e) {
  if (!boxEl.value) return
  const rect = boxEl.value.getBoundingClientRect()
  mouseX.value = Math.round(((e.clientX - rect.left) / rect.width) * 100)
  mouseY.value = Math.round(((e.clientY - rect.top) / rect.height) * 100)
}

function onPointerEnter() {
  isHovering.value = true
}

function onPointerLeave() {
  isHovering.value = false
}

// Spotlight reveal mask following the cursor (like Spider-Man / Cyclops reveal!)
const revealClipStyle = computed(() => ({
  clipPath: isHovering.value
    ? `circle(56% at ${mouseX.value}% ${mouseY.value}%)`
    : `circle(0% at ${mouseX.value}% ${mouseY.value}%)`,
  transition: isHovering.value
    ? 'clip-path 0.22s ease-out'
    : 'clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
}))
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div
      ref="boxEl"
      @pointermove="onPointerMove"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      class="relative group cursor-crosshair select-none"
    >
      <!-- Outer Glow shifts from Blue/Cyan to Cyclops Ruby-Red on Hover -->
      <div
        :class="[
          'absolute -inset-3 rounded-full blur-2xl transition-all duration-500',
          isHovering
            ? 'bg-gradient-to-tr from-red-600 via-rose-500 to-amber-400 opacity-55 scale-105'
            : 'bg-gradient-to-tr from-blue-500 via-sky-400 to-cyan-300 opacity-30',
        ]"
      ></div>

      <!-- Circular Frame Border -->
      <div
        :class="[
          'relative w-60 h-60 sm:w-72 sm:h-72 rounded-full p-[3px] shadow-2xl transition-all duration-500',
          isHovering
            ? 'bg-gradient-to-tr from-red-500 via-rose-500 to-amber-400'
            : 'bg-gradient-to-tr from-blue-500 via-sky-400 to-cyan-300',
        ]"
      >
        <div class="relative w-full h-full rounded-full overflow-hidden bg-[#07071a]">
          <!-- BASE LAYER: Normal Photo / Default Portrait -->
          <div class="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0b1126] to-[#050510]">
              <img
                v-if="profile.photoUrl && !photoBroken"
                :src="profile.photoUrl"
                :alt="profile.fullName"
                @error="photoBroken = true"
                class="w-full h-full object-cover object-top"
                draggable="false"
              />
            <div v-else class="flex flex-col items-center justify-center text-center p-4">
              <span class="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent tracking-wider">
                {{ profile.initials }}
              </span>
              <span class="text-xs font-mono text-slate-400 mt-2">
                {{ profile.location }}
              </span>
            </div>
          </div>

          <!-- REVEAL LAYER: Cyclops (X-Men) Layer revealed under cursor! -->
          <div
            :style="revealClipStyle"
            class="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#1a0508] via-[#120309] to-[#050510]"
          >
            <img
              v-if="profile.cyclopsPhotoUrl && !cyclopsBroken"
              :src="profile.cyclopsPhotoUrl"
              alt="Cyclops Mode"
              @error="cyclopsBroken = true"
              class="w-full h-full object-cover object-top"
              draggable="false"
            />

            <!-- Built-in Cyclops Ruby-Quartz Visor Illustration (until custom photo is added) -->
            <div v-else class="relative w-full h-full flex flex-col items-center justify-center p-5">
              <!-- Crimson optic beam aura -->
              <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-16 bg-red-600/35 blur-2xl"></div>

              <!-- Stylized Cyclops Visor SVG -->
              <svg viewBox="0 0 220 120" class="w-44 sm:w-48 drop-shadow-[0_0_18px_rgba(239,68,68,0.85)] relative z-10">
                <defs>
                  <linearGradient id="visorMetal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#facc15" />
                    <stop offset="50%" stop-color="#eab308" />
                    <stop offset="100%" stop-color="#a16207" />
                  </linearGradient>
                  <linearGradient id="rubyBeam" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#991b1b" />
                    <stop offset="30%" stop-color="#ef4444" />
                    <stop offset="50%" stop-color="#fecaca" />
                    <stop offset="70%" stop-color="#ef4444" />
                    <stop offset="100%" stop-color="#991b1b" />
                  </linearGradient>
                </defs>
                <!-- Visor Frame -->
                <path
                  d="M18 44 Q110 26 202 44 L194 78 Q110 92 26 78 Z"
                  fill="url(#visorMetal)"
                  stroke="#fef08a"
                  stroke-width="2"
                />
                <!-- Ruby Quartz Slit -->
                <path
                  d="M32 54 Q110 44 188 54 L184 68 Q110 76 36 68 Z"
                  fill="url(#rubyBeam)"
                />
                <!-- Side Bolts -->
                <circle cx="28" cy="60" r="4" fill="#713f12" />
                <circle cx="192" cy="60" r="4" fill="#713f12" />
              </svg>

              <span class="relative z-10 text-xs font-mono font-bold tracking-[0.25em] text-red-400 uppercase mt-2">
                CYCLOPS MODE
              </span>
              <span class="relative z-10 text-[10px] font-mono text-rose-200/70 mt-1">
                X-MEN // OPTIC BLAST
              </span>
            </div>

            <!-- Subtle Red Scanline Overlay -->
            <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(220,38,38,0.28)_100%)]"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hover hint below avatar -->
    <p class="text-[11px] font-mono text-slate-500 text-center">
      <span v-if="isHovering" class="text-red-400 transition-colors">
        ⚡ Cyclops Optic Visor Active
      </span>
      <span v-else>
        {{ lang === 'id' ? 'Arahkan kursor ke foto untuk Cyclops mode' : 'Hover over portrait for Cyclops mode' }}
      </span>
    </p>
  </div>
</template>
