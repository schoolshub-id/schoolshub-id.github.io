/**
 * SchoolsHub — Fresh Modern Tech Startup Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileDrawer();
  initRoleSwitcher();
  initAITutorSimulator();
  initAttendanceSimulator();
  initFAQAccordion();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   1. Floating Navbar Scroll Effect
-------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-pill');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   2. Mobile Drawer Navigation
-------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-links a');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => drawer.classList.add('active');
  const closeDrawer = () => drawer.classList.remove('active');

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* --------------------------------------------------------------------------
   3. Interactive 7 Roles Ecosystem Explorer
-------------------------------------------------------------------------- */
const rolesData = {
  siswa: {
    tag: 'STUDENT EXPERIENCE',
    title: 'Pengalaman Belajar Interaktif untuk Siswa 🎓',
    description: 'Akses materi interaktif berformat Markdown, video penjelasan, kerjakan quiz pilihan ganda auto-grade, kirim tugas praktikum, pantau XP & leaderboard gamifikasi, dan kembangkan portofolio karya digital.',
    features: [
      'LMS Terstruktur per BAB dengan status progress real-time',
      'Quiz interaktif dengan auto-score & limitasi percobaan',
      'Gamifikasi XP, Badges, Daily Missions & Avatar Shop',
      'Rapor digital transparan langsung dari dashboard'
    ],
    previewTitle: 'Dashboard Siswa: Ahmad Fauzi',
    previewBadge: 'Level 12 (1.450 XP)',
    previewContent: `
      <div style="background: rgba(37,99,235,0.06); border: 1px solid rgba(37,99,235,0.2); border-radius: 16px; padding: 1.25rem; margin-bottom: 1rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem; font-weight:700; font-size:0.88rem;">
          <span>📖 Pemrograman Web BAB 4 — Modern CSS Grid</span>
          <span style="color:#2563EB;">85% Selesai</span>
        </div>
        <div style="height:8px; background:#E2E8F0; border-radius:4px; overflow:hidden;">
          <div style="height:100%; width:85%; background:linear-gradient(90deg,#2563EB,#06B6D4);"></div>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B; margin-bottom:0.25rem;">📝 Tugas Hari Ini</div>
          <div style="font-weight:800; font-size:0.9rem; color:#0B1020;">Praktikum Grid Layout</div>
        </div>
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B; margin-bottom:0.25rem;">🔥 Streak Belajar</div>
          <div style="font-weight:800; font-size:0.9rem; color:#D97706;">7 Hari Berturut-turut!</div>
        </div>
      </div>
    `
  },
  guru: {
    tag: 'TEACHER COCKPIT',
    title: 'Manajemen Kelas & Koreksi Otomatis untuk Guru 👨‍🏫',
    description: 'Bebaskan guru dari beban administrasi manual. Kelola kelas paralel, publish materi, koreksi essay dan laporan praktikum terpusat, rekap absensi otomatis, dan export nilai rapor ke Excel dalam 1 klik.',
    features: [
      'Editor materi per BAB terintegrasi & assignment tugas',
      'Koreksi praktikum & essay dengan sistem rubric dan feedback',
      'Presensi tatap muka pertemuan otomatis terakumulasi',
      'Export nilai kurikulum dan rapor ke format Excel'
    ],
    previewTitle: 'Dashboard Guru: Ibu Siti Rahma, S.Kom',
    previewBadge: 'Wali Kelas XII RPL 1',
    previewContent: `
      <div style="background: rgba(16,185,129,0.06); border: 1px solid rgba(16,185,129,0.2); border-radius: 16px; padding: 1.25rem; margin-bottom: 1rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem; font-weight:700; font-size:0.88rem;">
          <span>📊 Rekap Penilaian Essay BAB 3</span>
          <span style="color:#10B981;">32/34 Terkoreksi</span>
        </div>
        <div style="height:8px; background:#E2E8F0; border-radius:4px; overflow:hidden;">
          <div style="height:100%; width:94%; background:linear-gradient(90deg,#10B981,#06B6D4);"></div>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B; margin-bottom:0.25rem;">⏱️ Presensi Hari Ini</div>
          <div style="font-weight:800; font-size:0.9rem; color:#0B1020;">100% Hadir (34 Siswa)</div>
        </div>
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B; margin-bottom:0.25rem;">📥 Export Rapor</div>
          <div style="font-weight:800; font-size:0.9rem; color:#2563EB;">Excel Siap Diunduh</div>
        </div>
      </div>
    `
  },
  admin: {
    tag: 'SCHOOL CONTROL CENTER',
    title: 'Pusat Kendali Administrasi Sekolah Modern ⚙️',
    description: 'Kelola seluruh infrastruktur data sekolah: import siswa batch via Excel, generator Kartu ID RFID barcode, konfigurasi WhatsApp Gateway Fonnte, manajemen hak akses, dan monitoring keamanan sistem.',
    features: [
      'Import / Export data siswa & guru batch dengan validasi format',
      'Generator ID Card & cetak kartu RFID siswa otomatis',
      'Konfigurasi WhatsApp Gateway (Fonnte) & Firebase Cloud Messaging',
      'Full database backup & log aktivitas keamanan'
    ],
    previewTitle: 'Admin Central: SMK Digital Nusantara',
    previewBadge: 'Status: System Online',
    previewContent: `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1rem;">
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B;">Total Siswa Terdaftar</div>
          <div style="font-weight:900; font-size:1.2rem; color:#2563EB;">1,240 Siswa</div>
        </div>
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B;">Perangkat RFID Aktif</div>
          <div style="font-weight:900; font-size:1.2rem; color:#10B981;">6 Mesin ESP32</div>
        </div>
      </div>
      <div style="background: rgba(37,99,235,0.06); border: 1px solid rgba(37,99,235,0.2); border-radius: 14px; padding: 0.95rem;">
        <div style="font-size:0.8rem; font-weight:700; color:#0B1020; margin-bottom:0.25rem;">📡 WhatsApp Fonnte Service</div>
        <div style="font-size:0.75rem; color:#64748B;">Connected • 1,215 Notifikasi Berhasil Terkirim Hari Ini</div>
      </div>
    `
  },
  kurikulum: {
    tag: 'CURRICULUM ENGINE',
    title: 'Struktur Akademik Fleksibel & Terpadu 📚',
    description: 'Dirancang untuk mendukung Kurikulum Merdeka maupun Nasional. Atur struktur jurusan, alokasi mata pelajaran, kalender akademik interaktif, dan generate jadwal pelajaran otomatis tanpa bentrok.',
    features: [
      'Manajemen mata pelajaran, jurusan, dan kompetensi keahlian',
      'Batch scheduler jadwal pelajaran per kelas',
      'Kalender akademik terintegrasi kegiatan & ujian sekolah',
      'Standardisasi materi pembelajaran antar paralel kelas'
    ],
    previewTitle: 'Kurikulum Merdeka & Vokasi',
    previewBadge: 'Tahun Ajaran 2026/2027',
    previewContent: `
      <div style="background:#fff; border:1px solid #E2E8F0; border-radius:14px; padding:1rem; margin-bottom:0.85rem;">
        <div style="font-size:0.8rem; font-weight:800; color:#0B1020; margin-bottom:0.35rem;">🗓️ Jadwal Pelajaran Aktif</div>
        <div style="font-size:0.75rem; color:#64748B;">18 Rombel • 42 Mata Pelajaran • 0 Jadwal Bentrok</div>
      </div>
      <div style="background: rgba(139,92,246,0.08); border:1px solid rgba(139,92,246,0.2); border-radius:14px; padding:0.95rem;">
        <div style="font-size:0.8rem; font-weight:800; color:#8B5CF6;">🚀 Kurikulum Siap Sinkronisasi</div>
        <div style="font-size:0.75rem; color:#64748B;">Modul Pembelajaran 30 BAB Terdistribusi Otomatis ke Guru</div>
      </div>
    `
  },
  kepsek: {
    tag: 'EXECUTIVE DASHBOARD',
    title: 'Executive Insights untuk Kepala Sekolah 🏫',
    description: 'Pantau kesehatan akademik dan kedisiplinan sekolah melalui visualisasi data real-time. Dapatkan laporan kehadiran harian, performa pengajaran guru, dan progres kurikulum secara komprehensif.',
    features: [
      'Dashboard statistik kehadiran harian siswa & guru secara live',
      'Monitoring pemenuhan target capaian materi ajar',
      'Verifikasi pendaftaran akun guru dan staff',
      'Laporan performa berkala siap cetak / PDF'
    ],
    previewTitle: 'Executive Insight: Dashboard Kepala Sekolah',
    previewBadge: 'Live Performance',
    previewContent: `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1rem;">
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B;">Tingkat Kehadiran Sekolah</div>
          <div style="font-weight:900; font-size:1.2rem; color:#10B981;">98.4%</div>
        </div>
        <div style="background:#fff; border:1px solid #E2E8F0; padding:0.85rem; border-radius:12px;">
          <div style="font-size:0.75rem; color:#64748B;">Capaian Kurikulum</div>
          <div style="font-weight:900; font-size:1.2rem; color:#2563EB;">92% On Track</div>
        </div>
      </div>
      <div style="background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:0.85rem; font-size:0.78rem; color:#64748B;">
        <span style="font-weight:700; color:#0B1020;">💡 Rekomendasi AI:</span> Kedisiplinan kehadiran kelas XII meningkat 12% sejak integrasi notifikasi WA Orang Tua.
      </div>
    `
  },
  yayasan: {
    tag: 'AUDIT & GOVERNANCE',
    title: 'Transparansi & Tata Kelola untuk Yayasan / Pengawas 🏛️',
    description: 'Akses tingkat tinggi dengan hak baca (read-only) untuk transparansi menyeluruh. Pantau pertumbuhan sekolah, statistik kehadiran multi-unit, dan rekapitulasi data akademik tanpa risiko perubahan data.',
    features: [
      'Akses transparansi multi-sekolah di bawah satu naungan yayasan',
      'Laporan kehadiran komparatif antar periode',
      'Export rekapitulasi untuk evaluasi standar akreditasi',
      'Audit log transparan & zero-tamper data'
    ],
    previewTitle: 'Portal Pengawas & Dewan Pembina',
    previewBadge: 'Read-Only Audit Mode',
    previewContent: `
      <div style="background:#fff; border:1px solid #E2E8F0; border-radius:14px; padding:1rem; margin-bottom:0.85rem;">
        <div style="font-size:0.8rem; font-weight:800; color:#0B1020; margin-bottom:0.35rem;">📈 Laporan Kepatuhan & Akademik</div>
        <div style="font-size:0.75rem; color:#64748B;">Semua data absensi dan rapor tersimpan secara real-time dan terverifikasi digital.</div>
      </div>
      <div style="background:rgba(239,68,68,0.06); border:1px solid rgba(239,68,68,0.2); border-radius:14px; padding:0.85rem; font-size:0.75rem; color:#DC2626; font-weight:600;">
        🔒 Keamanan Terjamin: Hak akses terenkripsi tanpa izin edit transaksi.
      </div>
    `
  },
  ortu: {
    tag: 'PARENT PEACE OF MIND',
    title: 'Ketenangan Hati Orang Tua via Notifikasi WhatsApp 👨‍👩‍👧',
    description: 'Orang tua tidak perlu lagi khawatir anak tidak sampai di sekolah. Setiap kali siswa tap kartu RFID atau absen GPS, pesan notifikasi instan langsung masuk ke WhatsApp orang tua secara otomatis.',
    features: [
      'Notifikasi WhatsApp otomatis saat anak tap masuk & pulang',
      'Pantau absensi harian dan rekap kehadiran per semester',
      'Update pengumuman resmi sekolah langsung ke nomor HP ortu',
      'Transparansi catatan capaian belajar dan nilai rapor anak'
    ],
    previewTitle: 'Notifikasi WhatsApp Masuk ke HP Orang Tua',
    previewBadge: 'Direct via WhatsApp API',
    previewContent: `
      <div style="background:#DCF8C6; border-radius:14px; padding:1.15rem; font-size:0.82rem; color:#111827; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
        <div style="font-weight:800; color:#059669; margin-bottom:0.4rem; display:flex; align-items:center; gap:0.4rem;">
          <span>🔔 [SchoolsHub] Notifikasi Kehadiran Siswa</span>
        </div>
        <p style="margin-bottom:0.35rem; line-height:1.45;">Yth. Bpk/Ibu Orang Tua dari <strong>Ahmad Fauzi</strong>,</p>
        <p style="margin-bottom:0.35rem; line-height:1.45;">Anak Anda telah <strong>TAP MASUK</strong> di Gerbang Utama SMK Digital pada pukul <strong>07:12:05 WIB</strong> (Tepat Waktu ✅).</p>
        <div style="font-size:0.7rem; color:#64748B; text-align:right; margin-top:0.4rem;">07:12 • Diteruskan via Fonnte Gateway</div>
      </div>
    `
  }
};

function initRoleSwitcher() {
  const tabButtons = document.querySelectorAll('.role-tab-btn');
  const tagEl = document.getElementById('roleTag');
  const titleEl = document.getElementById('roleTitle');
  const descEl = document.getElementById('roleDesc');
  const listEl = document.getElementById('roleList');
  const previewTitleEl = document.getElementById('rolePreviewTitle');
  const previewBadgeEl = document.getElementById('rolePreviewBadge');
  const previewContentEl = document.getElementById('rolePreviewContent');

  if (!tabButtons.length || !titleEl) return;

  const renderRole = (roleKey) => {
    const data = rolesData[roleKey];
    if (!data) return;

    if (tagEl) tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;

    listEl.innerHTML = data.features.map(f => `
      <li><i class="fas fa-circle-check"></i> <span>${f}</span></li>
    `).join('');

    if (previewTitleEl) previewTitleEl.textContent = data.previewTitle;
    if (previewBadgeEl) previewBadgeEl.textContent = data.previewBadge;
    if (previewContentEl) previewContentEl.innerHTML = data.previewContent;
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const role = btn.dataset.role;
      renderRole(role);
    });
  });

  // Init default
  renderRole('siswa');
}

/* --------------------------------------------------------------------------
   4. Futuristic AI Tutor Interactive Simulator
-------------------------------------------------------------------------- */
function initAITutorSimulator() {
  const canvas = document.getElementById('aiChatCanvas');
  const input = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiSendBtn');
  const quickBtns = document.querySelectorAll('.quick-prompt-btn');

  if (!canvas || !input || !sendBtn) return;

  const responses = {
    'grid': 'CSS Grid adalah sistem layout 2 dimensi (baris & kolom) yang sangat powerful untuk membuat tata letak web modern seperti Bento Grid. Contoh: <code>display: grid; grid-template-columns: repeat(12, 1fr);</code>.',
    'php': 'Di PHP modern, <code>array_map()</code> dan arrow functions <code>fn($x) => $x * 2</code> membuat kode manipulasi data jauh lebih bersih dibanding foreach konvensional.',
    'rfid': 'Mesin RFID ESP32 membaca UID kartu Mifare, lalu mengirimkan HTTP POST terenkripsi ke endpoint SchoolsHub API. Dalam hitungan detik, webhook memicu WhatsApp via Fonnte.',
    'default': 'Pertanyaan yang sangat bagus! Di platform SchoolsHub, konsep tersebut langsung dihubungkan dengan materi modul BAB praktikum interaktif agar kamu bisa langsung mencoba live kodenya.'
  };

  const appendMessage = (sender, text) => {
    const bubble = document.createElement('div');
    bubble.className = sender === 'user' ? 'bubble-user' : 'bubble-ai';

    if (sender === 'ai') {
      bubble.innerHTML = `
        <div style="font-weight:800; color:#06B6D4; margin-bottom:0.35rem; font-size:0.8rem; display:flex; align-items:center; gap:0.4rem;">
          <span>🤖 AI Tutor (Preview):</span>
        </div>
        <div>${text}</div>
      `;
    } else {
      bubble.textContent = text;
    }

    canvas.appendChild(bubble);
    canvas.scrollTop = canvas.scrollHeight;
  };

  const handleSend = (textToSend) => {
    const q = textToSend || input.value.trim();
    if (!q) return;

    appendMessage('user', q);
    if (!textToSend) input.value = '';

    // Typing delay effect
    setTimeout(() => {
      const lower = q.toLowerCase();
      let reply = responses.default;
      if (lower.includes('grid') || lower.includes('css')) reply = responses.grid;
      else if (lower.includes('php') || lower.includes('array') || lower.includes('fungsi')) reply = responses.php;
      else if (lower.includes('rfid') || lower.includes('absen') || lower.includes('kartu')) reply = responses.rfid;

      appendMessage('ai', reply);
    }, 650);
  };

  sendBtn.addEventListener('click', () => handleSend());
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.dataset.query;
      if (query) handleSend(query);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Attendance Tap Simulator
-------------------------------------------------------------------------- */
function initAttendanceSimulator() {
  const tapBtn = document.getElementById('simulateTapBtn');
  const notifCard = document.getElementById('tapResultCard');

  if (!tapBtn || !notifCard) return;

  tapBtn.addEventListener('click', () => {
    tapBtn.disabled = true;
    tapBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Membaca Kartu RFID...';

    setTimeout(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
      
      notifCard.style.display = 'block';
      notifCard.innerHTML = `
        <div style="background:#DCF8C6; border-radius:14px; padding:1rem; border:1px solid #86efac; animation: fadeIn 0.4s ease;">
          <div style="display:flex; align-items:center; gap:0.5rem; color:#059669; font-weight:800; font-size:0.85rem; margin-bottom:0.25rem;">
            <i class="fas fa-check-circle"></i> Presensi Berhasil Dicatat!
          </div>
          <div style="font-size:0.8rem; color:#1e293b;">
            UID: <strong>04:A2:8B:9F</strong> • Jam: <strong>${timeString}</strong><br>
            <span style="color:#059669;"><i class="fab fa-whatsapp"></i> WhatsApp otomatis terkirim ke No: +62 812-3456-xxxx</span>
          </div>
        </div>
      `;

      tapBtn.disabled = false;
      tapBtn.innerHTML = '<i class="fas fa-id-card me-2"></i>Tap Ulang Kartu RFID';
    }, 800);
  });
}

/* --------------------------------------------------------------------------
   6. FAQ Accordion Logic
-------------------------------------------------------------------------- */
function initFAQAccordion() {
  const faqCards = document.querySelectorAll('.faq-card');

  faqCards.forEach(card => {
    const header = card.querySelector('.faq-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');
      
      // Close other cards
      faqCards.forEach(c => {
        if (c !== card) c.classList.remove('open');
      });

      // Toggle current
      if (isOpen) {
        card.classList.remove('open');
      } else {
        card.classList.add('open');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Smooth Anchor Scroll with Navbar Offset
-------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const navOffset = 90;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
}
