<script setup>
import { ref } from 'vue'
import {
  User,
  Mail,
  MessageSquare,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  Shield,
  ArrowUpRight,
  Loader2,
} from 'lucide-vue-next'

const props = defineProps({
  profile: Object,
  t: Object,
  lang: String,
})

const emit = defineEmits(['notify'])

const copied = ref(false)
const sending = ref(false)
const form = ref({
  name: '',
  email: '',
  message: '',
})

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  shield: Shield,
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.profile.email)
    copied.value = true
    emit('notify', `${props.t.copiedBtn} (${props.profile.email})`)
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    emit('notify', props.profile.email)
  }
}

async function submitForm() {
  if (sending.value) return
  sending.value = true

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${props.profile.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
        _subject: `Pesan Portofolio Baru dari ${form.value.name}`,
        _captcha: 'false',
      }),
    })

    if (!res.ok) throw new Error('Request failed')

    emit(
      'notify',
      props.lang === 'id'
        ? '✓ Pesan berhasil terkirim! Terima kasih telah menghubungi.'
        : '✓ Message sent successfully! Thank you for reaching out.',
    )
    form.value = { name: '', email: '', message: '' }
  } catch {
    // Fallback to mailto if offline or blocked
    const mailto = `mailto:${props.profile.email}?subject=${encodeURIComponent(
      `Pesan Portofolio dari ${form.value.name}`,
    )}&body=${encodeURIComponent(
      `Nama: ${form.value.name}\nEmail: ${form.value.email}\n\n${form.value.message}`,
    )}`
    window.location.href = mailto
    emit('notify', props.t.sentNote)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section id="contact" class="py-20 sm:py-24 space-y-12">
    <!-- Centered Header -->
    <div class="text-center space-y-2.5 max-w-2xl mx-auto">
      <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
        {{ t.title }}
      </h2>
      <p class="text-sm text-slate-400">
        {{ t.subtitle }}
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Left: Glass Contact Form (Connected directly to email via FormSubmit) -->
      <div class="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#0a0a1a]/75 backdrop-blur-xl space-y-6">
        <div>
          <h3 class="text-xl font-bold text-white">{{ t.formTitle }}</h3>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">{{ t.formDesc }}</p>
        </div>

        <form @submit.prevent="submitForm" class="space-y-4">
          <div class="relative">
            <User class="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              v-model="form.name"
              type="text"
              required
              :placeholder="t.namePlaceholder"
              class="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400/60 transition-colors"
            />
          </div>

          <div class="relative">
            <Mail class="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              v-model="form.email"
              type="email"
              required
              :placeholder="t.emailPlaceholder"
              class="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400/60 transition-colors"
            />
          </div>

          <div class="relative">
            <MessageSquare class="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <textarea
              v-model="form.message"
              rows="4"
              required
              :placeholder="t.messagePlaceholder"
              class="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400/60 transition-colors resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            :disabled="sending"
            class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-500/35 hover:scale-[1.01] disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Loader2 v-if="sending" class="w-4 h-4 animate-spin" />
            <Send v-else class="w-4 h-4" />
            <span>{{ sending ? (lang === 'id' ? 'Mengirim...' : 'Sending...') : t.sendBtn }}</span>
          </button>
        </form>
      </div>

      <!-- Right: Connect With Me -->
      <div class="lg:col-span-5 p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#0a0a1a]/75 backdrop-blur-xl space-y-5 flex flex-col justify-between">
        <div class="space-y-4">
          <h3 class="text-xl font-bold text-white">{{ t.connectTitle }}</h3>

          <!-- Direct Email Card -->
          <div class="p-4 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] space-y-2.5">
            <div class="text-xs font-mono text-sky-300">{{ t.directEmailLabel }}</div>
            <div class="text-sm font-semibold text-white break-all">{{ profile.email }}</div>
            <button
              type="button"
              @click="copyEmail"
              class="w-full py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-400" />
              <Copy v-else class="w-3.5 h-3.5 text-sky-400" />
              <span>{{ copied ? t.copiedBtn : t.copyBtn }}</span>
            </button>
          </div>

          <!-- Social Link Cards -->
          <div class="space-y-2.5">
            <a
              v-for="soc in profile.socials"
              :key="soc.name"
              :href="soc.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-between p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-blue-400/35 transition-all"
            >
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-sky-300">
                  <component :is="iconMap[soc.icon]" class="w-4 h-4" />
                </div>
                <div>
                  <div class="text-sm font-semibold text-white">{{ soc.name }}</div>
                  <div class="text-xs text-slate-400">{{ soc.handle }}</div>
                </div>
              </div>
              <ArrowUpRight class="w-4 h-4 text-slate-500 group-hover:text-sky-300 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
