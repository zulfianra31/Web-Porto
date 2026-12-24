<template>
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <!-- Subtle dot grid -->
    <div
      class="absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.08)_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
    ></div>

    <!-- Ambient Blue / Cyan Glow Orbs ala ekawahyu-portofolio -->
    <div
      class="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/15 blur-[130px]"
    ></div>
    <div
      class="absolute top-1/3 -right-28 w-[440px] h-[440px] rounded-full bg-cyan-500/12 blur-[140px]"
    ></div>
    <div
      class="absolute -bottom-36 left-1/3 w-[520px] h-[420px] rounded-full bg-sky-600/10 blur-[150px]"
    ></div>
  </div>
</template>
