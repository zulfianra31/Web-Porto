/**
 * ====================================================================
 * DATA KONFIGURASI PORTOFOLIO ZULFIAN
 * ====================================================================
 * File ini adalah tempat Anda mengisi dan mengganti semua data diri,
 * keahlian, proyek, dan artikel. Sangat mudah: cukup ganti teks di
 * dalam tanda kutip ("...") sesuai dengan data Anda nantinya!
 */

const portfolioData = {
  // --- IDENTITAS & PROFILE ---
  profile: {
    name: "Zulfian",
    handle: "zulfian.sec",
    tagline: "Cyber Security Enthusiast & Web Developer",
    status: {
      available: true,
      text: "Available for Security Audits & Web Projects",
    },
    shortBio: "Tertarik mendalami Cyber Security (Penetration Testing, Application Security & Defensive Security) dipadukan dengan keahlian pengembangan web modern menggunakan Vue, Vite, dan Tailwind CSS.",
    location: "Indonesia (GMT+7)",
    avatar: "assets/avatar.svg", // Nanti bisa ganti dengan foto Anda
    resumeUrl: "#", // Nanti bisa ganti dengan link Google Drive / file PDF Anda
    socials: {
      github: "https://github.com/zulfianra31",
      linkedin: "https://linkedin.com",
      tryhackme: "https://tryhackme.com", // Penting untuk reputasi Cyber Security!
      hackthebox: "https://hackthebox.com",
      email: "zulfian@example.com",
    }
  },

  // --- REKOMENDASI & BIDANG MINAT CYBER SECURITY ---
  // Ini membantu Anda memilih & menampilkan fokus bidang di portofolio
  cyberSpecializations: [
    {
      title: "Application Security (AppSec)",
      badge: "Rekomendasi",
      desc: "Sangat cocok karena Anda punya dasar Web (Vue/JS). Fokus mencari & mencegah celah keamanan website seperti OWASP Top 10 (SQL Injection, XSS, CSRF, Broken Auth).",
      icon: "shield-check",
      status: "Primary Focus"
    },
    {
      title: "Penetration Testing (Red Team)",
      badge: "Offensive",
      desc: "Melakukan simulasi serangan etis ke sistem, server, atau jaringan untuk menemukan celah sebelum dieksploitasi oleh peretas jahat.",
      icon: "zap",
      status: "Learning & CTF"
    },
    {
      title: "SOC Analyst & Blue Team",
      badge: "Defensive",
      desc: "Memantau lalu lintas jaringan (SIEM), mendeteksi anomali/serangan siber secara real-time, dan melakukan respon insiden keamanan.",
      icon: "radar",
      status: "Exploration"
    },
    {
      title: "Network & Cloud Security",
      badge: "Infrastructure",
      desc: "Mengamankan konfigurasi firewall, VPN, arsitektur server Linux/Cloud (AWS/GCP), dan isolasi container (Docker).",
      icon: "server",
      status: "Foundation"
    }
  ],

  // --- RINGKASAN METRIK & STATISTIK ---
  metrics: [
    { label: "Completed Projects & Labs", value: "12+" },
    { label: "CTF Challenges Solved", value: "45+" },
    { label: "Security Vulnerabilities Analyzed", value: "20+" },
    { label: "Security & Code Integrity", value: "100%" },
  ],

  // --- KEAHLIAN / TECH STACK & TOOLS ---
  skills: {
    cyberSecurity: [
      { name: "OWASP Top 10", level: "Intermediate" },
      { name: "Burp Suite", level: "Hands-on" },
      { name: "Nmap & Port Scanning", level: "Intermediate" },
      { name: "Wireshark (Packet Analysis)", level: "Basic" },
      { name: "Metasploit Basics", level: "Exploring" },
      { name: "Linux / Kali Linux", level: "Daily Driver" },
      { name: "Web Recon & OSINT", level: "Hands-on" }
    ],
    frontend: [
      { name: "Vue.js (Vue 3)", level: "Favorite" },
      { name: "Vite", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "HTML5 & Modern CSS", level: "Advanced" },
      { name: "Pinia / Vuex", level: "Intermediate" }
    ],
    backendAndScripting: [
      { name: "Python (Security Scripting)", level: "Intermediate" },
      { name: "Bash / Shell Scripting", level: "Intermediate" },
      { name: "Node.js & Express", level: "Intermediate" },
      { name: "RESTful API Security", level: "Intermediate" },
      { name: "SQL & Secure Querying", level: "Intermediate" }
    ],
    toolsAndDevOps: [
      { name: "Git & GitHub", level: "Daily" },
      { name: "Docker", level: "Containerization" },
      { name: "VS Code / Neovim", level: "Editor" },
      { name: "Postman", level: "API Testing" },
      { name: "Vercel / Netlify", level: "Deployment" }
    ]
  },

  // --- PROYEK UNGGULAN (DUMMY REALISTIS) ---
  projects: [
    {
      id: "vuln-scanner",
      category: "cyber", // cyber | web | tools
      categoryLabel: "Cyber Security Tool",
      title: "VulnGuard — Web Header & SSL Security Auditor",
      status: "Open Source",
      shortDesc: "Tool berbasis Python & CLI untuk menganalisis konfigurasi security headers (CSP, HSTS, X-Frame-Options), serta memvalidasi sertifikat SSL/TLS dari domain target.",
      fullDesc: "VulnGuard dirancang untuk membantu developer dan auditor keamanan memeriksa kesiapan keamanan website dengan cepat. Tool ini memindai response headers HTTP, mendeteksi ketiadaan Content Security Policy, memeriksa masa berlaku SSL, dan menghasilkan laporan rekomendasi perbaikan sesuai standar OWASP.",
      tags: ["Python", "Security Headers", "CLI", "OWASP", "SSL/TLS"],
      previewType: "terminal", // terminal | visual
      demoUrl: "#",
      githubUrl: "https://github.com",
      highlights: [
        "Deteksi otomatis header yang rentan (CORS wildcard, missing HSTS)",
        "Laporan ekspor dalam format JSON dan Markdown",
        "Kecepatan pemindaian sub-detik untuk multi-domain"
      ]
    },
    {
      id: "vue-sec-dashboard",
      category: "web",
      categoryLabel: "Fullstack / Vue",
      title: "SentinelVue — Security Monitoring Dashboard",
      status: "Production Demo",
      shortDesc: "Dashboard interaktif dibangun dengan Vue 3, Vite, dan Tailwind CSS untuk memantau log autentikasi, percobaan brute-force, dan status endpoint server.",
      fullDesc: "SentinelVue menyajikan data analitik keamanan dalam tampilan dark-mode yang elegan. Dilengkapi dengan grafik serangan, alert banner jika terdeteksi IP mencurigakan, simulasi rate limiting, dan filter log keamanan real-time.",
      tags: ["Vue 3", "Vite", "Tailwind CSS", "Pinia", "Chart.js"],
      previewType: "visual",
      demoUrl: "#",
      githubUrl: "https://github.com",
      highlights: [
        "Arsitektur komponen modular dengan Vue 3 Composition API",
        "Visualisasi metrik autentikasi dan anomali traffic",
        "Desain responsif dengan tema developer dark-mode"
      ]
    },
    {
      id: "ctf-writeups",
      category: "cyber",
      categoryLabel: "CTF & Research",
      title: "CyberLabs — CTF Writeups & Exploit Analysis",
      status: "Continuous",
      shortDesc: "Koleksi catatan analisis teknis penyelesaian tantangan CTF (Capture The Flag) dari platform TryHackMe dan HackTheBox seputar Web Exploitation.",
      fullDesc: "Dokumentasi metodologi pemecahan mesin dan room lab keamanan siber. Mencakup pembedahan eksploitasi SQLi, LFI/RFI, Insecure Direct Object Reference (IDOR), Privilege Escalation Linux, dan bypass autentikasi sederhana.",
      tags: ["CTF", "TryHackMe", "Web Exploitation", "Linux", "PrivEsc"],
      previewType: "terminal",
      demoUrl: "#",
      githubUrl: "https://github.com",
      highlights: [
        "Dokumentasi step-by-step metodologi penetrasi yang aman & etis",
        "Proof-of-Concept (PoC) scripts dalam Python & Bash",
        "Fokus pemahaman mendalam akar celah keamanan (root cause)"
      ]
    },
    {
      id: "auth-guard-jwt",
      category: "tools",
      categoryLabel: "Secure App / API",
      title: "SecureAuth — Zero-Trust Authentication Boilerplate",
      status: "Active Repo",
      shortDesc: "Starter template sistem autentikasi aman dengan perlindungan brute-force, refresh token rotation, HttpOnly cookies, dan sanitasi input anti-XSS.",
      fullDesc: "Seringkali celah keamanan website berasal dari salah implementasi session dan token. SecureAuth menyediakan arsitektur login yang aman siap pakai untuk aplikasi modern dengan Vue/React frontend dan Node.js backend.",
      tags: ["Vue", "Node.js", "JWT Security", "Rate-Limiter", "CORS"],
      previewType: "visual",
      demoUrl: "#",
      githubUrl: "https://github.com",
      highlights: [
        "Penyimpanan token aman dalam HttpOnly SameSite cookie",
        "Rate limiter berbasis IP untuk mencegah serangan password spray",
        "Validasi input ketat mencegah payload berbahaya masuk ke database"
      ]
    }
  ],

  // --- RIWAYAT PENGALAMAN & PERJALANAN (TIMELINE) ---
  timeline: [
    {
      period: "2024 — Sekarang",
      role: "Cyber Security & Web Development Enthusiast",
      institution: "Self-Directed Learning & Practical Labs",
      description: "Fokus mendalami keamanan aplikasi web (Web App Penetration Testing), memecahkan lab di TryHackMe / PortSwigger Web Security Academy, serta mengembangkan aplikasi modern berbasis Vue 3 dan Tailwind CSS."
    },
    {
      period: "2023 — 2024",
      role: "Frontend & Web Explorer",
      institution: "Personal Projects & Study",
      description: "Mempelajari dasar-dasar web development, ekosistem JavaScript modern (Vue, Vite, Tailwind CSS), integrasi API RESTful, serta dasar-dasar jaringan komputer dan sistem operasi Linux."
    },
    {
      period: "Pendidikan",
      role: "Siswa / Mahasiswa Bidang Komputer & Teknologi",
      institution: "Formal Education",
      description: "Mendalami algoritma pemrograman, dasar basis data, sistem operasi, serta konsep dasar keamanan informasi dan etika digital."
    }
  ],

  // --- ARTIKEL & CATATAN TEKNIS (BLOG) ---
  articles: [
    {
      id: 1,
      title: "Memahami OWASP Top 10: Mengapa SQL Injection & Broken Auth Masih Sering Terjadi?",
      date: "Nov 2026",
      readTime: "5 min read",
      tags: ["#CyberSecurity", "#AppSec", "#OWASP"],
      summary: "Pembedahan celah paling umum pada aplikasi web dan bagaimana developer dapat mengamankannya sejak tahap penulisan kode.",
      content: `### Mengapa Keamanan Web Sangat Krusial?

Dalam dunia cyber security, **Application Security (AppSec)** adalah salah satu cabang paling menarik dan sangat dibutuhkan. Banyak pengembang web fokus membuat fitur berjalan cepat, namun melewatkan sanitasi input dan validasi otorisasi.

#### 1. SQL Injection (SQLi)
Terjadi ketika input pengguna disisipkan langsung ke dalam query database tanpa *parameterized query* atau *prepared statements*.

\`\`\`sql
-- Contoh query rentan:
SELECT * FROM users WHERE username = 'admin' AND password = '' OR '1'='1';
\`\`\`

**Solusi Pencegahan:**
Gunakan ORM modern atau parameterized queries:
\`\`\`javascript
// Aman menggunakan prepared statement
db.query('SELECT * FROM users WHERE username = ?', [userInput]);
\`\`\`

#### 2. Broken Authentication
Kelemahan pada penanganan sesi login, seperti token JWT yang tidak di-rotate, tidak ada proteksi brute-force, atau session ID yang terbuka di URL.

**Pesan Kunci:**
Keamanan bukan fitur yang ditambahkan di akhir, melainkan prinsip yang harus dipikirkan sejak arsitektur awal dirancang (*Security by Design*).`
    },
    {
      id: 2,
      title: "Kenapa Saya Memilih Vue 3 & Vite untuk Membangun Antarmuka Modern yang Cepat",
      date: "Okt 2026",
      readTime: "4 min read",
      tags: ["#VueJS", "#Vite", "#Frontend"],
      summary: "Pengalaman membangun UI interaktif dengan Vue 3 Composition API, kecepatan dev server Vite, dan styling fleksibel dari Tailwind CSS.",
      content: `### Mengapa Vue 3 Begitu Menyenangkan?

Bagi banyak developer, kesederhanaan dan struktur yang jelas adalah hal utama saat membangun frontend. Inilah alasan utama mengapa saya sangat menyukai **Vue 3**:

1. **Composition API & \`<script setup>\`**: Menulis logika reaktif menjadi sangat bersih, modular, dan mudah di-reusable.
2. **Kecepatan Instan dengan Vite**: Hot Module Replacement (HMR) yang super cepat berkat esbuild, membuat pengalaman development terasa mulus tanpa lag.
3. **Harmoni dengan Tailwind CSS**: Kombinasi utilitas Tailwind dengan scoped styles Vue menghasilkan desain yang presisi dan mudah dipelihara.

\`\`\`vue
<script setup>
import { ref } from 'vue'

const isProtected = ref(true)
const status = ref('Audit System Ready')
</script>

<template>
  <div class="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
    <span class="text-emerald-400 font-mono">{{ status }}</span>
  </div>
</template>
\`\`\`

Dengan arsitektur ini, kita bisa membuat dashboard keamanan siber maupun aplikasi web bisnis dengan performa optimal.`
    },
    {
      id: 3,
      title: "Panduan Memulai Jalur Karir Cyber Security untuk Pemula: Red Team vs Blue Team",
      date: "Sep 2026",
      readTime: "6 min read",
      tags: ["#Career", "#CyberSecurity", "#Beginner"],
      summary: "Menentukan arah spesialisasi di dunia keamanan siber, mulai dari lab latihan, sertifikasi yang diakui, hingga portfolio yang dicari recruiter.",
      content: `### Merasa Bingung Memilih Bidang Cyber Security?

Banyak orang yang tertarik dengan cyber security merasa overwhelmed karena bidang ini sangat luas. Mari kita bedah dua kubu utama dan satu alternatif yang sangat ideal bagi yang memiliki latar belakang web development:

#### A. Red Team (Offensive / Penetration Tester)
- **Tugas:** Menyerang sistem secara legal untuk menemukan kelemahan sebelum peretas menemukannya.
- **Tools:** Kali Linux, Burp Suite, Nmap, Metasploit, Python scripting.
- **Tempat Latihan:** TryHackMe, HackTheBox, VulnHub.

#### B. Blue Team (Defensive / SOC Analyst)
- **Tugas:** Memantau ancaman, menganalisis log, merespons insiden, dan memasang pertahanan (firewall, EDR, SIEM).
- **Tools:** Wireshark, Splunk, Suricata, Wazuh.
- **Tempat Latihan:** LetsDefend, CyberDefenders.

#### C. Application Security (AppSec) — Sangat Direkomendasikan jika Suka Web!
Jika Anda sudah menyukai pembuatan website (seperti Vue/React/Node.js), AppSec adalah jembatan emas:
- Anda tahu cara kerja kode web dan API.
- Anda mencari celah pada kode tersebut (Code Review & DAST/SAST).
- Gaji dan peluang karir di sektor startup & tech enterprise sangat tinggi!`
    }
  ]
};

