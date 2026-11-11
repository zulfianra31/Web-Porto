# 🛡️ PANDUAN PORTOFOLIO ZULFIAN: CYBER SECURITY & WEB DEVELOPER

Selamat! Website portofolio Anda sudah berhasil dibuat dengan gaya desain minimalis modern dan berkelas, terinspirasi langsung dari estetika developer top seperti di **https://www.alfari.my.id/** (dark mode sleek, aksen cyber-green, clean border, terminal interactive, dan bento cards).

---

## 🧭 1. Rekomendasi Bidang Cyber Security untuk Anda

Anda menyebutkan: *"saya pengennya cyber cuman saya bingung mau memilih cyber security bidang apa, framework saya sukanya Vue"*.

Berikut adalah panduan praktis untuk membantu Anda menentukan arah:

### ⭐ Rekomendasi Terbaik: Application Security (AppSec)
* **Mengapa Sangat Cocok?**
  Karena Anda sudah tertarik dan menyukai web development (**Vue, Vite, Tailwind CSS, JavaScript**). 
  AppSec adalah jembatan paling ideal: Anda tahu bagaimana sebuah aplikasi web dibangun, sehingga Anda tahu persis di mana celah keamanan rawan terjadi!
* **Apa yang Dikerjakan?**
  - Menganalisis keamanan website & API dari serangan **OWASP Top 10** (SQL Injection, Cross-Site Scripting / XSS, Broken Authentication, IDOR).
  - Melakukan Secure Code Review (memeriksa kode sebelum diproduksi).
  - Mencegah kebocoran data dan token rahasia.
* **Prospek:** Sangat dicari oleh startup, e-commerce, dan perusahaan teknologi modern dengan gaji yang tinggi.

---

### 🔴 Pilihan 2: Penetration Testing / Ethical Hacking (Red Team)
* **Fokus:** Menyerang sistem atau server secara legal untuk menemukan kelemahan sebelum peretas jahat menemukannya.
* **Aktivitas Seru:** Menyelesaikan lab CTF (*Capture The Flag*) di platform seperti **TryHackMe** atau **HackTheBox**.
* **Tools Utama:** Kali Linux, Burp Suite, Nmap, Metasploit, Python scripting.

---

### 🔵 Pilihan 3: SOC Analyst / Defensive Security (Blue Team)
* **Fokus:** Memantau jaringan dan log sistem 24/7 menggunakan SIEM, mendeteksi serangan yang sedang berlangsung, dan merespons insiden keamanan.
* **Tools Utama:** Wireshark, Splunk, Wazuh, Sysinternals.

> 💡 **Saran:** Tampilkan diri Anda di portofolio ini sebagai **"Cyber Security Enthusiast & Web Developer (fokus Application Security & Web Exploitation)"**. Ini membuat profil Anda sangat unik dan menonjol dibanding pelamar lain!

---

## 📝 2. Format Pengisian Data (Sangat Mudah!)

Semua data yang muncul di website berada dalam satu file: **`data.js`**.
Anda **TIDAK PERLU** mengutak-atik kode HTML yang panjang. Cukup buka `data.js` dengan teks editor (VS Code, Notepad, dll), lalu ubah teks di dalamnya:

### Format Bagian Profile:
```javascript
profile: {
  name: "Zulfian",                         // Nama lengkap / panggilan Anda
  handle: "zulfian.sec",                   // Username / monogram Anda
  tagline: "Cyber Security Enthusiast & Web Developer",
  status: {
    available: true,
    text: "Available for Security Audits & Web Projects", // Status ketersediaan
  },
  shortBio: "Deskripsi singkat tentang diri Anda...",
  location: "Indonesia (GMT+7)",
  socials: {
    github: "https://github.com/username-anda",
    linkedin: "https://linkedin.com/in/username-anda",
    tryhackme: "https://tryhackme.com/p/username-anda",
    email: "emailanda@gmail.com",
  }
}
```

### Format Menambah / Mengubah Proyek:
```javascript
{
  id: "nama-proyek-unik",
  category: "cyber", // Pilih: "cyber" | "web" | "tools"
  categoryLabel: "Cyber Security Tool",
  title: "Judul Proyek Anda",
  status: "Open Source / Production",
  shortDesc: "Deskripsi singkat yang tampil di kartu proyek...",
  fullDesc: "Penjelasan lengkap yang tampil saat tombol Detail Info diklik...",
  tags: ["Vue 3", "Python", "OWASP", "Tailwind"],
  previewType: "terminal", // "terminal" (gaya hacker) atau "visual" (gaya UI dashboard)
  demoUrl: "https://link-demo-anda.com", // Atau "#" jika belum ada
  githubUrl: "https://github.com/username-anda/repo-anda",
  highlights: [
    "Poin keunggulan 1",
    "Poin keunggulan 2"
  ]
}
```

---

## 🚀 3. Cara Melihat & Menguji Website di Laptop Anda

1. Buka folder: `e:\jull all\web porto jull` di File Explorer.
2. Cukup **klik dua kali (double click) file `index.html`**!
3. Website akan langsung terbuka di browser Anda (Chrome / Edge / Firefox) secara instan, lengkap dengan animasi, filter proyek, modal pop-up, dan terminal interaktif!

---

## 🌐 4. Cara Deploy Gratis ke Internet (Vercel / GitHub Pages)

Jika Anda ingin website ini bisa diakses siapa saja di internet (seperti `alfari.my.id`):

### Cara Termudah (Vercel):
1. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub Anda.
2. Buat repositori baru di GitHub dan upload semua file di folder ini (`index.html`, `styles.css`, `data.js`, `main.js`, `assets/`).
3. Di Vercel, klik **"Add New Project"** -> pilih repositori GitHub Anda -> klik **Deploy**.
4. Dalam 30 detik, website portofolio Anda sudah aktif di internet dengan link gratis seperti `https://zulfian-portfolio.vercel.app`!

