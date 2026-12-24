<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { MapPin, GraduationCap, Sparkles } from 'lucide-vue-next'

defineProps({
  profile: Object,
  t: Object,
})

const cardEl = ref(null)
const photoBroken = ref(false)

// Physics constants (compact & silky)
const REST_Y = 74
const SVG_W = 320
const ANCHOR_X = SVG_W / 2

// Smooth 60fps physics state
const posX = ref(0)
const posY = ref(-190) // Starts high above so it drops in nicely on load
const angle = ref(-12)
const tiltX = ref(0)
const tiltY = ref(0)
const glareX = ref(50)
const glareY = ref(50)
const isHovering = ref(false)
const isDragging = ref(false)

let targetX = 0
let targetY = 0
let velX = 1.8
let velY = 0
let velAngle = 0
let dragStartPointerX = 0
let dragStartPointerY = 0
let dragStartPosX = 0
let dragStartPosY = 0
let rafId = null

function stepPhysics() {
  if (isDragging.value) {
    // Ultra-smooth lerp toward pointer target while dragging
    const prevX = posX.value
    const prevY = posY.value
    posX.value += (targetX - posX.value) * 0.35
    posY.value += (targetY - posY.value) * 0.35
    velX = (posX.value - prevX) * 0.85
    velY = (posY.value - prevY) * 0.85

    const desiredAngle = Math.max(-22, Math.min(22, -posX.value * 0.16))
    angle.value += (desiredAngle - angle.value) * 0.25
  } else {
    // Damped spring back to rest (0, 0)
    velX = (velX + (0 - posX.value) * 0.08) * 0.86
    velY = (velY + (0 - posY.value) * 0.095) * 0.83
    posX.value += velX
    posY.value += velY

    // Coupled pendulum swing
    const desiredAngle = -posX.value * 0.15 - velX * 0.55
    velAngle = (velAngle + (desiredAngle - angle.value) * 0.11) * 0.86
    angle.value += velAngle

    // Smoothly return 3D tilt when not hovering
    if (!isHovering.value) {
      tiltX.value *= 0.88
      tiltY.value *= 0.88
    }
  }

  rafId = requestAnimationFrame(stepPhysics)
}

function handleWindowMove(e) {
  if (!isDragging.value) return
  const dx = e.clientX - dragStartPointerX
  const dy = e.clientY - dragStartPointerY
  targetX = Math.max(-135, Math.min(135, dragStartPosX + dx))
  targetY = Math.max(-45, Math.min(105, dragStartPosY + dy))
}

function handleWindowUp() {
  if (!isDragging.value) return
  isDragging.value = false
  window.removeEventListener('pointermove', handleWindowMove)
  window.removeEventListener('pointerup', handleWindowUp)
}

function onPointerDown(e) {
  e.preventDefault()
  isDragging.value = true
  dragStartPointerX = e.clientX
  dragStartPointerY = e.clientY
  dragStartPosX = posX.value
  dragStartPosY = posY.value
  targetX = posX.value
  targetY = posY.value
  window.addEventListener('pointermove', handleWindowMove, { passive: true })
  window.addEventListener('pointerup', handleWindowUp)
}

function onCardMove(e) {
  if (!cardEl.value) return
  const rect = cardEl.value.getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width
  const ny = (e.clientY - rect.top) / rect.height
  glareX.value = Math.round(nx * 100)
  glareY.value = Math.round(ny * 100)

  if (!isDragging.value) {
    tiltY.value = (nx - 0.5) * 14
    tiltX.value = (0.5 - ny) * 10
  }
}

onMounted(() => {
  setTimeout(() => {
    velY = 3.5
    rafId = requestAnimationFrame(stepPhysics)
  }, 100)
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', handleWindowMove)
  window.removeEventListener('pointerup', handleWindowUp)
})

// Exact SVG path from inside the black-hole portal (ANCHOR_X, 14) to exact card clip point (ANCHOR_X + posX, REST_Y + posY)
const PORTAL_Y = 14
const clipX = computed(() => ANCHOR_X + posX.value)
const clipY = computed(() => Math.max(28, REST_Y + posY.value))

const strapPath = computed(() => {
  const cx = ANCHOR_X + posX.value * 0.42
  const cy = PORTAL_Y + (clipY.value - PORTAL_Y) * 0.56
  return `M ${ANCHOR_X} ${PORTAL_Y} Q ${cx} ${cy} ${clipX.value} ${clipY.value}`
})

const cardTransformStyle = computed(() => ({
  transform: `translate3d(${posX.value}px, ${clipY.value}px, 0) perspective(900px) rotateZ(${angle.value}deg) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
  transformOrigin: 'top center',
}))

const glareStyle = computed(() => ({
  background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, rgba(125, 211, 252, 0.22), transparent 62%)`,
  opacity: isHovering.value || isDragging.value ? 1 : 0,
}))
</script>

<template>
  <div class="relative flex flex-col items-center select-none">
    <!-- Physics Stage -->
    <div class="relative w-[320px] h-[410px] flex justify-center overflow-visible">
      <!-- Glowing Black-Hole / Portal Slot at Top Anchor -->
      <div class="pointer-events-none absolute -top-1 z-0 flex items-center justify-center">
        <!-- Outer accretion aura -->
        <div class="w-32 h-10 rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-400/40 to-blue-600/35 blur-md animate-pulse"></div>
        <!-- Glowing event horizon ring -->
        <div class="absolute w-24 h-7 rounded-full border border-cyan-400/50 bg-black shadow-[0_0_20px_rgba(56,189,248,0.45),inset_0_0_12px_rgba(0,0,0,1)]"></div>
        <!-- Deep pitch-black void center -->
        <div class="absolute w-20 h-4.5 rounded-full bg-black shadow-[inset_0_2px_8px_rgba(0,0,0,1)]"></div>
      </div>

      <!-- Front lip of the black hole (gives 3D depth so strap emerges from inside the portal) -->
      <div class="pointer-events-none absolute top-[1px] z-20 w-24 h-3.5 rounded-t-full border-t border-cyan-300/60 bg-gradient-to-b from-[#050510] via-black/90 to-transparent"></div>

      <!-- Exact Connected SVG Lanyard Strap emerging from inside the Black Hole -->
      <svg
        :width="SVG_W"
        height="410"
        class="pointer-events-none absolute top-0 left-0 overflow-visible z-10"
      >
        <defs>
          <linearGradient id="strapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#020617" />
            <stop offset="22%" stop-color="#172554" />
            <stop offset="65%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#1e3a8a" />
          </linearGradient>
          <clipPath id="portalClip">
            <rect x="-100" y="13" width="520" height="450" />
          </clipPath>
        </defs>
        <g clip-path="url(#portalClip)">
          <!-- Outer border of strap -->
          <path
            :d="strapPath"
            fill="none"
            stroke="rgba(96, 165, 250, 0.35)"
            stroke-width="26"
            stroke-linecap="butt"
          />
          <!-- Main woven strap body -->
          <path
            :d="strapPath"
            fill="none"
            stroke="url(#strapGrad)"
            stroke-width="23"
            stroke-linecap="butt"
          />
          <!-- Center subtle stripe -->
          <path
            :d="strapPath"
            fill="none"
            stroke="rgba(56, 189, 248, 0.25)"
            stroke-width="2"
            stroke-dasharray="5 6"
            stroke-linecap="butt"
          />
        </g>
      </svg>

      <!-- Compact Swinging & Draggable 3D ID Card -->
      <div
        ref="cardEl"
        :style="cardTransformStyle"
        @pointerdown="onPointerDown"
        @pointermove="onCardMove"
        @pointerenter="isHovering = true"
        @pointerleave="isHovering = false"
        class="absolute top-0 z-20 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none will-change-transform"
      >
        <!-- Metallic Clasp seated directly at (0,0) of card transform -->
        <div class="flex flex-col items-center pointer-events-none -mt-2 -mb-1 z-30">
          <div class="w-9 h-3 rounded-sm bg-gradient-to-b from-slate-200 via-slate-400 to-slate-600 border border-white/30 shadow"></div>
          <div class="w-4 h-4 rounded-b-md border-2 border-slate-300 bg-transparent -mt-0.5"></div>
          <div class="w-2 h-2.5 bg-slate-200 rounded-full -mt-1.5 shadow"></div>
        </div>

        <!-- Compact Card Frame -->
        <div class="relative w-[225px] sm:w-[238px] rounded-[20px] p-[1.5px] bg-gradient-to-b from-blue-400/50 via-white/15 to-cyan-400/40 shadow-2xl shadow-blue-950/70">
          <div class="relative rounded-[18.5px] bg-[#0b1126] overflow-hidden p-3.5 space-y-3">
            <!-- Holographic Glare -->
            <div
              :style="glareStyle"
              class="pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
            ></div>

            <!-- Punch Slot -->
            <div class="flex justify-center">
              <div class="w-10 h-2 rounded-full bg-[#050510] border border-white/15"></div>
            </div>

            <!-- Top Row -->
            <div class="flex items-center justify-between text-[9px] font-mono">
              <span class="text-sky-400 tracking-widest uppercase">PASS // 2026</span>
              <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                ACTIVE
              </span>
            </div>

            <!-- Portrait Photo -->
            <div class="relative mx-auto w-full aspect-[4/4.1] rounded-xl overflow-hidden border border-white/10 bg-[#0b1126] flex items-center justify-center">
              <img
                v-if="profile.lanyardPhotoUrl && !photoBroken"
                :src="profile.lanyardPhotoUrl"
                :alt="profile.fullName"
                @error="photoBroken = true"
                class="w-full h-full object-cover object-top"
                draggable="false"
              />
              <div v-else class="flex flex-col items-center justify-center text-center p-3">
                <div class="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 p-[2px]">
                  <div class="w-full h-full rounded-full bg-[#070b1a] flex items-center justify-center text-xl font-extrabold text-white">
                    {{ profile.initials }}
                  </div>
                </div>
              </div>
              <div class="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0b1126]/85 to-transparent"></div>
            </div>

            <!-- Name & Role -->
            <div class="space-y-0.5 text-center">
              <h2 class="text-sm font-bold text-white tracking-tight leading-snug">
                {{ profile.fullName }}
              </h2>
              <p class="text-[11px] font-medium text-sky-300">
                Web &amp; Network Enthusiast
              </p>
            </div>

            <!-- Compact Meta -->
            <div class="grid grid-cols-2 gap-1.5 text-[10px]">
              <div class="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300">
                <GraduationCap class="w-3 h-3 text-blue-400 shrink-0" />
                <span class="truncate">{{ t.cardEducationValue }}</span>
              </div>
              <div class="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300">
                <MapPin class="w-3 h-3 text-cyan-400 shrink-0" />
                <span class="truncate">Bandung</span>
              </div>
            </div>

            <!-- Mini Barcode -->
            <div class="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>ZRA-BDG-01</span>
              <div class="flex items-center gap-[1.5px] opacity-60">
                <span class="w-[2px] h-3 bg-slate-300"></span>
                <span class="w-[1px] h-3 bg-slate-400"></span>
                <span class="w-[2.5px] h-3 bg-slate-300"></span>
                <span class="w-[1px] h-3 bg-slate-400"></span>
                <span class="w-[2px] h-3 bg-slate-300"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Subtle hint -->
    <p class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
      <Sparkles class="w-3 h-3 text-sky-400" />
      <span>Tarik &amp; lepas kartu lanyard</span>
    </p>
  </div>
</template>
