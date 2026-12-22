<script setup>
import { ShieldCheck, Sparkles, Terminal } from 'lucide-vue-next'
</script>

<template>
  <main class="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6">
    <div class="max-w-lg w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 space-y-5 shadow-2xl">
      <div class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-400">
        <Sparkles class="w-3.5 h-3.5" />
        <span>Vue 3 + Vite + Tailwind CSS v4 Ready</span>
      </div>

      <div class="space-y-2">
        <h1 class="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <ShieldCheck class="w-6 h-6 text-emerald-400" />
          Zulfian Portfolio
        </h1>
        <p class="text-sm text-zinc-400 leading-relaxed">
          Fondasi project Vue 3 sudah siap dari nol. Kirim link referensi, screenshot, atau gaya desain yang Anda inginkan untuk mulai membangun komponen-komponennya.
        </p>
      </div>

      <div class="rounded-xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs text-zinc-400 space-y-1">
        <div class="flex items-center gap-2 text-emerald-400">
          <Terminal class="w-3.5 h-3.5" />
          <span>src/</span>
        </div>
        <p class="pl-5">├── App.vue</p>
        <p class="pl-5">├── main.js</p>
        <p class="pl-5">├── style.css</p>
        <p class="pl-5">├── components/</p>
        <p class="pl-5">└── data/</p>
      </div>
    </div>
  </main>
</template>
