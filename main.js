/**
 * main.js - Core Logic & Dynamic Rendering from data.js
 * Portfolio of Zulfian - Cyber Security & Web Developer
 */

document.addEventListener("DOMContentLoaded", () => {
  // Render all dynamic sections from data.js
  renderProfile();
  renderCyberSpecializations();
  renderMetrics();
  renderSkills();
  renderProjects("all");
  renderTimeline();
  renderArticles();

  // Setup UI event listeners
  setupLiveClock();
  setupFilterButtons();
  setupMobileMenu();
  setupTerminalWidget();

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* ====================================================================
 * 1. RENDER FUNCTIONS
 * ==================================================================== */

// Profile & Hero
function renderProfile() {
  const p = portfolioData.profile;
  const nameEl = document.getElementById("heroName");
  const handleEl = document.getElementById("navHandle");
  const taglineEl = document.getElementById("heroTagline");
  const bioEl = document.getElementById("heroBio");
  const statusTextEl = document.getElementById("heroStatusText");
  const emailEl = document.getElementById("directEmailText");

  if (nameEl) nameEl.textContent = p.name;
  if (handleEl) handleEl.textContent = p.name.toLowerCase() + ".sec";
  if (taglineEl) taglineEl.textContent = p.tagline;
  if (bioEl) bioEl.textContent = p.shortBio;
  if (statusTextEl) statusTextEl.textContent = p.status.text;
  if (emailEl) emailEl.textContent = p.socials.email;

  // Social Links
  const githubLink = document.getElementById("linkGithub");
  const linkedinLink = document.getElementById("linkLinkedin");
  const tryhackmeLink = document.getElementById("linkTryhackme");

  if (githubLink) githubLink.href = p.socials.github;
  if (linkedinLink) linkedinLink.href = p.socials.linkedin;
  if (tryhackmeLink) tryhackmeLink.href = p.socials.tryhackme;
}

// Cyber Security Focus Areas (Bento Cards)
function renderCyberSpecializations() {
  const container = document.getElementById("cyberSpecializationsContainer");
  if (!container) return;

  container.innerHTML = portfolioData.cyberSpecializations.map(spec => `
    <div class="p-5 rounded-2xl bg-dark-card border border-dark-border hover:border-zinc-700/80 transition-all flex flex-col justify-between group">
      <div>
        <div class="flex items-center justify-between mb-3">
          <div class="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-400 group-hover:scale-105 transition-transform">
            <i data-lucide="${spec.icon}" class="w-4 h-4"></i>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${
            spec.badge === 'Rekomendasi' 
              ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' 
              : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
          }">
            ${spec.badge}
          </span>
        </div>
        <h4 class="text-sm font-semibold text-zinc-200 mb-1 group-hover:text-brand-400 transition-colors">
          ${spec.title}
        </h4>
        <p class="text-xs text-zinc-400 leading-relaxed">
          ${spec.desc}
        </p>
      </div>
      <div class="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span>Status</span>
        <span class="text-zinc-300">${spec.status}</span>
      </div>
    </div>
  `).join("");
}

// Metrics
function renderMetrics() {
  const container = document.getElementById("metricsContainer");
  if (!container) return;

  container.innerHTML = portfolioData.metrics.map(m => `
    <div>
      <div class="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">${m.value}</div>
      <div class="text-xs text-zinc-400">${m.label}</div>
    </div>
  `).join("");
}

// Tech Stack & Skills
function renderSkills() {
  const cyberEl = document.getElementById("skillsCyber");
  const frontendEl = document.getElementById("skillsFrontend");
  const backendEl = document.getElementById("skillsBackend");
  const toolsEl = document.getElementById("skillsTools");

  if (cyberEl) {
    cyberEl.innerHTML = portfolioData.skills.cyberSecurity.map(s => 
      `<span class="tech-badge" title="${s.level}"><span class="text-brand-400 font-mono mr-1">#</span>${s.name}</span>`
    ).join("");
  }

  if (frontendEl) {
    frontendEl.innerHTML = portfolioData.skills.frontend.map(s => 
      `<span class="tech-badge" title="${s.level}"><span class="text-emerald-400 font-mono mr-1">#</span>${s.name}</span>`
    ).join("");
  }

  if (backendEl) {
    backendEl.innerHTML = portfolioData.skills.backendAndScripting.map(s => 
      `<span class="tech-badge" title="${s.level}"><span class="text-purple-400 font-mono mr-1">#</span>${s.name}</span>`
    ).join("");
  }

  if (toolsEl) {
    toolsEl.innerHTML = portfolioData.skills.toolsAndDevOps.map(s => 
      `<span class="tech-badge" title="${s.level}"><span class="text-blue-400 font-mono mr-1">#</span>${s.name}</span>`
    ).join("");
  }
}

// Projects
function renderProjects(filterCategory = "all") {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered = filterCategory === "all" 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === filterCategory);

  grid.innerHTML = filtered.map(p => {
    // Generate preview header
    let previewHtml = "";
    if (p.previewType === "terminal") {
      previewHtml = `
        <div class="w-full h-40 rounded-xl bg-zinc-950 border border-zinc-800/80 p-3 font-mono text-[11px] flex flex-col justify-between relative overflow-hidden group-hover:border-zinc-700">
          <div class="flex items-center justify-between border-b border-zinc-800 pb-1.5 text-[10px] text-zinc-400">
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-red-500/80"></span><span class="w-2 h-2 rounded-full bg-yellow-500/80"></span><span class="w-2 h-2 rounded-full bg-green-500/80"></span> ${p.id}.sh</span>
            <span class="text-brand-400">${p.categoryLabel}</span>
          </div>
          <div class="space-y-1 text-zinc-300">
            <p><span class="text-brand-400">❯</span> scan --target ${p.id} --audit</p>
            <p class="text-zinc-400">[*] Analyzing vulnerabilities & headers...</p>
            <p class="text-emerald-400 font-semibold">[✓] Scan complete: 0 critical flags</p>
          </div>
          <div class="text-[9px] text-zinc-400">Exit code: 0 (OK)</div>
        </div>
      `;
    } else {
      previewHtml = `
        <div class="w-full h-40 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-800/80 flex items-center justify-center p-3 relative overflow-hidden group-hover:border-zinc-700">
          <div class="absolute inset-0 bg-[radial-gradient(#22c55e10_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div class="w-full max-w-[260px] bg-dark-card border border-zinc-700/60 rounded-lg p-2.5 shadow-xl space-y-1.5 z-10 transform group-hover:scale-105 transition-transform">
            <div class="flex items-center justify-between border-b border-zinc-800 pb-1 text-[10px] font-mono text-zinc-300">
              <span>🛡️ ${p.title.split('—')[0]}</span>
              <span class="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 rounded">LIVE</span>
            </div>
            <div class="flex gap-2">
              <div class="h-8 flex-1 bg-zinc-900 rounded p-1 flex flex-col justify-between">
                <span class="text-[7px] text-zinc-400">AUTH RATE</span>
                <span class="text-[10px] font-mono font-bold text-white">99.8%</span>
              </div>
              <div class="h-8 flex-1 bg-zinc-900 rounded p-1 flex flex-col justify-between">
                <span class="text-[7px] text-zinc-400">RESPONSE</span>
                <span class="text-[10px] font-mono font-bold text-emerald-400">14ms</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="project-card group rounded-2xl bg-dark-card border border-dark-border overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1">
        <div class="p-5 sm:p-6 space-y-4">
          ${previewHtml}

          <div class="flex items-center justify-between">
            <h3 class="text-base sm:text-lg font-bold text-white group-hover:text-brand-400 transition-colors">
              ${p.title}
            </h3>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
              ${p.status}
            </span>
          </div>

          <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2">
            ${p.shortDesc}
          </p>

          <div class="flex flex-wrap gap-1.5 pt-1">
            ${p.tags.map(t => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">${t}</span>`).join("")}
          </div>
        </div>

        <div class="px-5 sm:px-6 py-3 bg-zinc-900/40 border-t border-dark-border flex items-center justify-between text-xs font-mono">
          <button onclick="openProjectModal('${p.id}')" class="text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors">
            <i data-lucide="info" class="w-3.5 h-3.5 text-brand-400"></i> Detail Info
          </button>
          <div class="flex items-center gap-3">
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors">
              <i data-lucide="github" class="w-3.5 h-3.5"></i> Repo
            </a>
            <a href="${p.demoUrl}" onclick="handleDemoClick(event, '${p.demoUrl}')" class="text-brand-400 hover:underline flex items-center gap-1">
              <span>Demo</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Timeline
function renderTimeline() {
  const container = document.getElementById("timelineContainer");
  if (!container) return;

  container.innerHTML = portfolioData.timeline.map((item, index) => `
    <div class="relative pl-7 sm:pl-8 group">
      <span class="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${index === 0 ? 'bg-brand-500' : 'bg-zinc-600'} ring-4 ring-dark-bg"></span>
      <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h3 class="text-base font-bold text-white group-hover:text-brand-400 transition-colors">
          ${item.role}
        </h3>
        <span class="text-xs font-mono text-zinc-400">${item.period}</span>
      </div>
      <div class="text-xs font-mono text-brand-400/90 mb-1.5">${item.institution}</div>
      <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
        ${item.description}
      </p>
    </div>
  `).join("");
}

// Articles
function renderArticles() {
  const container = document.getElementById("articlesContainer");
  if (!container) return;

  container.innerHTML = portfolioData.articles.map(art => `
    <article onclick="openArticleModal(${art.id})" class="cursor-pointer group p-5 rounded-2xl bg-dark-card border border-dark-border hover:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:bg-dark-subtle">
      <div class="space-y-1.5">
        <div class="flex items-center gap-3 text-xs font-mono text-zinc-400">
          <span>${art.date}</span>
          <span>•</span>
          <span>${art.readTime}</span>
          <span class="hidden sm:inline">•</span>
          <span class="text-brand-400 font-mono hidden sm:inline">${art.tags.join(" ")}</span>
        </div>
        <h3 class="text-base font-bold text-zinc-100 group-hover:text-brand-400 transition-colors">
          ${art.title}
        </h3>
        <p class="text-xs text-zinc-400 line-clamp-1 max-w-2xl">
          ${art.summary}
        </p>
      </div>
      <div class="shrink-0 text-zinc-400 group-hover:text-brand-400 transition-colors">
        <i data-lucide="arrow-right" class="w-5 h-5 transform group-hover:translate-x-1 transition-transform"></i>
      </div>
    </article>
  `).join("");
}

/* ====================================================================
 * 2. UI INTERACTIONS & UTILITIES
 * ==================================================================== */

// Live Clock for Jakarta (WIB / GMT+7)
function setupLiveClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;

  const update = () => {
    const now = new Date();
    // Convert to Jakarta time
    const options = {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    };
    clockEl.textContent = new Intl.DateTimeFormat("en-GB", options).format(now) + " WIB";
  };

  update();
  setInterval(update, 1000);
}

// Category Filter Tabs
function setupFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-category");
      renderProjects(category);
    });
  });
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  // Close menu on link click
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
    });
  });
}

// Copy Email with Toast Feedback
window.copyEmail = function(email) {
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Email ${email} tersalin ke clipboard!`);
    const btnText = document.getElementById("copyBtnText");
    if (btnText) {
      const original = btnText.textContent;
      btnText.textContent = "Tersalin! ✓";
      setTimeout(() => {
        btnText.textContent = original;
      }, 2000);
    }
  }).catch(() => {
    showToast("Silakan hubungi: " + email);
  });
};

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

// Project Details Modal
window.openProjectModal = function(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  const content = document.getElementById("modalContent");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-2">
        <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
          ${project.categoryLabel}
        </span>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
          ${project.status}
        </span>
      </div>

      <h3 class="text-xl font-bold text-white">${project.title}</h3>

      <p class="text-sm text-zinc-300 leading-relaxed">${project.fullDesc}</p>

      <div class="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
        <h4 class="text-xs font-mono font-semibold text-brand-400 uppercase tracking-wider">Key Highlights</h4>
        <ul class="text-xs text-zinc-300 space-y-1.5">
          ${project.highlights.map(h => `<li class="flex items-start gap-2"><span class="text-brand-400 font-mono">▸</span><span>${h}</span></li>`).join("")}
        </ul>
      </div>

      <div>
        <h4 class="text-xs font-mono text-zinc-400 mb-2">Technologies Used</h4>
        <div class="flex flex-wrap gap-1.5">
          ${project.tags.map(t => `<span class="tech-badge">${t}</span>`).join("")}
        </div>
      </div>

      <div class="pt-3 border-t border-zinc-800 flex items-center justify-end gap-3 text-xs font-mono">
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-2 transition-all">
          <i data-lucide="github" class="w-4 h-4"></i> GitHub Repository
        </a>
        <a href="${project.demoUrl}" onclick="handleDemoClick(event, '${project.demoUrl}')" class="px-4 py-2 rounded-xl bg-brand-500 text-zinc-950 font-semibold hover:bg-brand-400 flex items-center gap-1.5 transition-all">
          <span>Live Demo</span>
          <i data-lucide="external-link" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  if (window.lucide) window.lucide.createIcons();
};

window.closeProjectModal = function() {
  const modal = document.getElementById("projectModal");
  if (modal) modal.classList.add("hidden");
};

// Article Modal
window.openArticleModal = function(articleId) {
  const art = portfolioData.articles.find(a => a.id === articleId);
  if (!art) return;

  const modal = document.getElementById("articleModal");
  const content = document.getElementById("articleContent");
  if (!modal || !content) return;

  // Convert markdown bold and code blocks to HTML simply
  let formattedContent = art.content
    .replace(/### (.*?)\n/g, '<h3 class="text-lg font-bold text-white mt-4 mb-2">$1</h3>')
    .replace(/#### (.*?)\n/g, '<h4 class="text-sm font-bold text-brand-400 mt-3 mb-1.5">$1</h4>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-zinc-100">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-zinc-300">$1</em>')
    .replace(/```([\s\S]*?)```/g, '<pre class="p-3.5 bg-zinc-950 border border-zinc-800 rounded-xl font-mono text-xs text-emerald-400 overflow-x-auto my-3"><code>$1</code></pre>')
    .replace(/\n\n/g, '</p><p class="text-sm text-zinc-300 leading-relaxed mb-3">');

  content.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-3 text-xs font-mono text-zinc-400">
        <span>${art.date}</span>
        <span>•</span>
        <span>${art.readTime}</span>
        <span>•</span>
        <span class="text-brand-400 font-mono">${art.tags.join(" ")}</span>
      </div>

      <h2 class="text-xl sm:text-2xl font-extrabold text-white leading-snug">
        ${art.title}
      </h2>

      <div class="pt-2 border-t border-zinc-800/80 text-sm text-zinc-300 leading-relaxed">
        <p class="text-sm text-zinc-300 leading-relaxed mb-3">${formattedContent}</p>
      </div>

      <div class="pt-4 border-t border-zinc-800 flex justify-end">
        <button onclick="closeArticleModal()" class="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:bg-zinc-800">
          Selesai Membaca
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  if (window.lucide) window.lucide.createIcons();
};

window.closeArticleModal = function() {
  const modal = document.getElementById("articleModal");
  if (modal) modal.classList.add("hidden");
};

// CV / Resume Modal
window.openCvModal = function() {
  const modal = document.getElementById("cvModal");
  if (modal) modal.classList.remove("hidden");
  if (window.lucide) window.lucide.createIcons();
};

window.closeCvModal = function() {
  const modal = document.getElementById("cvModal");
  if (modal) modal.classList.add("hidden");
};

window.downloadResume = function() {
  showToast("File resume placeholder diunduh. Anda bisa mengganti file PDF di data.js");
};

window.handleDemoClick = function(event, url) {
  if (url === "#") {
    event.preventDefault();
    showToast("Ini adalah proyek preview dummy. Ganti demoUrl di data.js dengan link asli Anda!");
  }
};

// Contact Form Handler
window.handleContactSubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  const statusEl = document.getElementById("formStatus");
  if (statusEl) {
    statusEl.classList.remove("hidden");
    statusEl.innerHTML = `<span class="text-emerald-400">✓ Pesan berhasil disiapkan! Mengarahkan ke email...</span>`;
  }

  // Open default mail client with pre-filled content
  const mailtoLink = `mailto:${portfolioData.profile.socials.email}?subject=${encodeURIComponent(subject + " - dari " + name)}&body=${encodeURIComponent("Nama: " + name + "\nEmail: " + email + "\n\nPesan:\n" + message)}`;
  window.location.href = mailtoLink;

  showToast("Terima kasih, pesan disiapkan di email client Anda!");
  document.getElementById("contactForm").reset();
};

/* ====================================================================
 * 3. INTERACTIVE TERMINAL EASTER EGG (CYBER SECURITY VIBE)
 * ==================================================================== */
function setupTerminalWidget() {
  const input = document.getElementById("termInput");
  const output = document.getElementById("termOutput");
  if (!input || !output) return;

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const cmd = input.value.trim().toLowerCase();
      input.value = "";
      handleTerminalCommand(cmd, output);
    }
  });
}

function handleTerminalCommand(cmd, outputEl) {
  const line = document.createElement("div");
  line.className = "text-zinc-400 font-mono text-xs";

  let response = "";
  switch(cmd) {
    case "help":
      response = `<span class="text-brand-400">Available commands:</span><br/>
      • <strong class="text-white">whoami</strong> - Tampilkan profile Zulfian<br/>
      • <strong class="text-white">skills</strong> - Tampilkan keahlian cyber & web<br/>
      • <strong class="text-white">scan</strong> - Jalankan simulasi audit keamanan website<br/>
      • <strong class="text-white">clear</strong> - Bersihkan layar terminal`;
      break;
    case "whoami":
      response = `<span class="text-emerald-400">Zulfian</span> - Cyber Security Enthusiast & Web Developer.<br/>
      Focus: Application Security, Penetration Testing & Vue.js.`;
      break;
    case "skills":
      response = `<span class="text-brand-400">Cyber:</span> OWASP Top 10, Burp Suite, Nmap, Wireshark, Linux<br/>
      <span class="text-emerald-400">Frontend:</span> Vue 3, Vite, Tailwind CSS, JavaScript<br/>
      <span class="text-purple-400">Backend:</span> Python, Bash, Node.js, SQL`;
      break;
    case "scan":
      response = `<span class="text-yellow-400">[!] Initiating VulnGuard Web Security Scan...</span><br/>
      [+] Target: localhost (Safe Sandbox)<br/>
      [+] Testing CSP, HSTS, X-Frame-Options... <span class="text-emerald-400">OK</span><br/>
      [+] Testing SQLi & XSS Sanitization... <span class="text-emerald-400">PASSED</span><br/>
      <span class="text-brand-400">[✓] System is hardened and secure.</span>`;
      break;
    case "clear":
      outputEl.innerHTML = "";
      return;
    case "":
      return;
    default:
      response = `<span class="text-red-400">Command not found: '${cmd}'.</span> Ketik <span class="text-brand-400">help</span> untuk daftar perintah.`;
  }

  line.innerHTML = `<span class="text-brand-400">zulfian@sec:~$</span> ${cmd}<br/>${response}`;
  outputEl.appendChild(line);
  outputEl.scrollTop = outputEl.scrollHeight;
}

/* ====================================================================
 * 4. VISUAL DATA EDITOR LOGIC (PRAKTIS UNTUK PEMULA)
 * ==================================================================== */
window.openEditorModal = function() {
  const modal = document.getElementById("editorModal");
  if (!modal) return;

  const p = portfolioData.profile;
  const nameInput = document.getElementById("editName");
  const taglineInput = document.getElementById("editTagline");
  const statusInput = document.getElementById("editStatus");
  const bioInput = document.getElementById("editBio");
  const emailInput = document.getElementById("editEmail");
  const githubInput = document.getElementById("editGithub");
  const linkedinInput = document.getElementById("editLinkedin");
  const tryhackmeInput = document.getElementById("editTryhackme");

  if (nameInput) nameInput.value = p.name || "";
  if (taglineInput) taglineInput.value = p.tagline || "";
  if (statusInput) statusInput.value = p.status?.text || "";
  if (bioInput) bioInput.value = p.shortBio || "";
  if (emailInput) emailInput.value = p.socials?.email || "";
  if (githubInput) githubInput.value = p.socials?.github || "";
  if (linkedinInput) linkedinInput.value = p.socials?.linkedin || "";
  if (tryhackmeInput) tryhackmeInput.value = p.socials?.tryhackme || "";

  modal.classList.remove("hidden");
  if (window.lucide) window.lucide.createIcons();
};

window.closeEditorModal = function() {
  const modal = document.getElementById("editorModal");
  if (modal) modal.classList.add("hidden");
};

window.applyVisualEdits = function() {
  const p = portfolioData.profile;

  const name = document.getElementById("editName")?.value.trim();
  const tagline = document.getElementById("editTagline")?.value.trim();
  const statusText = document.getElementById("editStatus")?.value.trim();
  const bio = document.getElementById("editBio")?.value.trim();
  const email = document.getElementById("editEmail")?.value.trim();
  const github = document.getElementById("editGithub")?.value.trim();
  const linkedin = document.getElementById("editLinkedin")?.value.trim();
  const tryhackme = document.getElementById("editTryhackme")?.value.trim();

  if (name) p.name = name;
  if (tagline) p.tagline = tagline;
  if (statusText) p.status.text = statusText;
  if (bio) p.shortBio = bio;
  if (email) p.socials.email = email;
  if (github) p.socials.github = github;
  if (linkedin) p.socials.linkedin = linkedin;
  if (tryhackme) p.socials.tryhackme = tryhackme;

  // Re-render hero and profile components
  renderProfile();
  if (window.lucide) window.lucide.createIcons();

  closeEditorModal();
  showToast("✓ Profil berhasil diperbarui langsung di halaman!");
};

window.downloadUpdatedDataJs = function() {
  // Update in-memory first
  applyVisualEdits();

  const fileContent = `/**
 * ====================================================================
 * DATA KONFIGURASI PORTOFOLIO ZULFIAN
 * ====================================================================
 * Diperbarui otomatis melalui Visual Editor
 */

const portfolioData = ${JSON.stringify(portfolioData, null, 2)};
`;

  const blob = new Blob([fileContent], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.js";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast("File data.js baru berhasil diunduh!");
};


