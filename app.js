/**
 * ============================================================================
 * SIMETRI v1.0.0 - FRONTEND CLIENT ENGINE (SUPABASE + GITHUB PAGES)
 * Arsitektur : Clean ES5/ES6 IIFE, Event Delegation (Zero inline onclick),
 *              Strict HTML Escaping, Supabase Auth + RLS, Offline Idempotent Sync.
 * ============================================================================
 */
(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. KONFIGURASI SUPABASE (Ganti dengan kredensial proyek Supabase Anda)
  // --------------------------------------------------------------------------
  const DEFAULT_CONFIG = {
    SUPABASE_URL: "https://yolxkldylhxjzvttmaur.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvbHhrbGR5bGh4anp2dHRtYXVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNTQ5MDksImV4cCI6MjExMjczMDkwOX0.f900o9bDz3JpL7QzF_AzODQMTuIcjK9U1eHQSnzJsv0",
    APP_VERSION: "1.0.0",
    ORG_NAME: "Kantor OJK Daerah Istimewa Yogyakarta",
    OFFLINE_QUEUE_KEY: "simetri_v1_offline_queue"
  };

  // Ikon SVG minimalis konsisten (1 set, aria-hidden)
  const ICONS = {
    home: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    rooms: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3"/></svg>',
    scan: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 12h10"/></svg>',
    activity: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
    media: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h3l2-2h4l2 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    dbr: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h6M9 16h6"/></svg>',
    catalog: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    monitor: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19v-4"/></svg>',
    users: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 1.5 4.5 4"/></svg>',
    admin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    profile: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
  };

  const ROLE_LABELS = {
    super_admin: "Super Admin",
    supervisor: "Supervisor",
    petugas: "Petugas Lapangan",
    viewer: "Viewer"
  };

  const ACCESS = {
    super_admin: ["home", "rooms", "scan", "activity", "media", "dbr", "catalog", "monitor", "users", "admin", "profile"],
    supervisor: ["home", "rooms", "scan", "activity", "media", "dbr", "catalog", "monitor", "profile"],
    petugas: ["home", "rooms", "scan", "activity", "media", "catalog", "profile"],
    viewer: ["home", "rooms", "dbr", "catalog", "monitor", "profile"]
  };

  const MENU_ITEMS = [
    ["home", "Beranda", "home"],
    ["rooms", "Ruangan", "rooms"],
    ["scan", "Scan Aset", "scan"],
    ["activity", "Aktivitas", "activity"],
    ["media", "Media Aset", "media"],
    ["dbr", "DBR A4", "dbr"],
    ["catalog", "Katalog", "catalog"],
    ["monitor", "Monitoring", "monitor"],
    ["users", "Pengguna", "users"],
    ["admin", "Administrasi", "admin"],
    ["profile", "Profil", "profile"]
  ];

  const PAGE_META = {
    home: ["Beranda", "Ringkasan verifikasi inventaris"],
    rooms: ["Ruangan", "Daftar ruangan dan aset terdaftar"],
    scan: ["Scan Aset", "Pemindaian kamera lintas perangkat"],
    activity: ["Aktivitas", "Sinkronisasi offline dan pengajuan aset"],
    media: ["Media Aset", "Dokumentasi foto aset privat"],
    dbr: ["DBR Document Center", "Preview dan cetak Daftar Barang Ruangan A4"],
    catalog: ["Katalog Inventaris", "Pengelompokan kategori, merek, dan ekspor"],
    monitor: ["Monitoring", "Peringkat progres pemeriksaan ruangan"],
    users: ["Pengguna", "Persetujuan akun dan hak akses peran"],
    admin: ["Administrasi", "Log audit, diagnostik, dan backup CSV"],
    profile: ["Profil", "Informasi akun dan keamanan sandi"]
  };

  const state = {
    sb: null,
    session: null,
    user: null,
    page: "home",
    summary: null,
    rooms: [],
    activeSession: null,
    roomAssets: {},
    scanFilter: "all",
    recentScans: [],
    issues: [],
    usersList: [],
    auditLogs: [],
    dbrHistory: [],
    dbrActiveRoom: "",
    dbrAssets: [],
    catalogAssets: [],
    roomQuery: "",
    roomStatusFilter: ""
  };

  const scanner = {
    instance: null,
    active: false,
    facingMode: "environment",
    torchOn: false,
    lastCode: "",
    lastAt: 0,
    busy: false
  };

  // --------------------------------------------------------------------------
  // 2. UTILITAS KEAMANAN & DOM
  // --------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function csvCell(val) {
    let s = String(val ?? "").replace(/\r?\n/g, " ").trim();
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function makeUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "sim-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
  }

  function localDateWib(dateInput) {
    const d = dateInput ? new Date(dateInput) : new Date();
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }) + " WIB";
  }

  function initials(name) {
    return String(name || "U")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s.charAt(0).toUpperCase())
      .join("") || "U";
  }

  function setLoading(show, title, text) {
    const el = $("loader");
    if (!el) return;
    el.classList.toggle("hidden", !show);
    if (show) {
      $("loadTitle").textContent = title || "Memproses";
      $("loadText").textContent = text || "Mohon tunggu sebentar.";
    }
  }

  function toast(title, message, tone) {
    const root = $("toasts");
    if (!root) return;
    const item = document.createElement("div");
    item.className = "toast" + (tone ? " " + tone : "");
    item.innerHTML = "<strong>" + esc(title) + "</strong><p>" + esc(message || "") + "</p>";
    root.appendChild(item);
    setTimeout(() => item.remove(), 3800);
  }

  function openModal(title, subtitle, bodyHtml, footerHtml, wide) {
    const root = $("modalRoot");
    if (!root) return;
    root.innerHTML =
      '<div class="modal-overlay" data-action="modal-backdrop" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<div class="modal-box' + (wide ? " wide" : "") + '">' +
          '<div class="sheet-handle" aria-hidden="true"></div>' +
          '<div class="modal-head">' +
            '<div><h2>' + esc(title) + '</h2>' + (subtitle ? '<p>' + esc(subtitle) + '</p>' : '') + '</div>' +
            '<button type="button" class="close-btn" data-action="close-modal" aria-label="Tutup dialog">&times;</button>' +
          '</div>' +
          '<div class="modal-body">' + bodyHtml + '</div>' +
          (footerHtml ? '<div class="modal-foot">' + footerHtml + '</div>' : '') +
        '</div>' +
      '</div>';
  }

  function closeModal() {
    const root = $("modalRoot");
    if (root) root.innerHTML = "";
  }

  function playFeedback(ok) {
    if (navigator.vibrate) {
      navigator.vibrate(ok ? [40, 25, 40] : [140]);
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = ok ? 880 : 240;
      gain.gain.value = 0.06;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.stop(ctx.currentTime + 0.15);
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 3. KONEKSI SUPABASE & INISIALISASI
  // --------------------------------------------------------------------------
  function getSupabaseConfig() {
    return {
      url: DEFAULT_CONFIG.SUPABASE_URL,
      key: DEFAULT_CONFIG.SUPABASE_ANON_KEY
    };
  }

  function initSupabaseClient() {
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.key) {
      state.sb = null;
      return false;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      toast("Library Supabase belum dimuat", "Periksa koneksi internet Anda.", "danger");
      return false;
    }
    state.sb = window.supabase.createClient(cfg.url, cfg.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return true;
  }

  async function boot() {
    registerServiceWorker();
    bindGlobalEvents();
    updateOfflineBadge();

    const ready = initSupabaseClient();
    setTimeout(async () => {
      const splash = $("splash");
      if (splash) {
        splash.classList.add("is-leaving");
        setTimeout(() => splash.classList.add("hidden"), 420);
      }
      if (!ready) {
        showLoginScreen();
        return;
      }

      // Deteksi mode recovery password dari tautan email Supabase
      if (window.location.hash && window.location.hash.includes("type=recovery")) {
        openPasswordRecoveryModal();
      }

      try {
        const { data } = await state.sb.auth.getSession();
        if (data && data.session) {
          state.session = data.session;
          await loadUserProfileAndEnter();
        } else {
          showLoginScreen();
        }
      } catch (err) {
        showLoginScreen();
        toast("Gagal memuat sesi", err.message || "Silakan login ulang.", "warn");
      }
    }, 450);
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    }
  }

  function showLoginScreen() {
    stopScanner();
    $("app").classList.add("hidden");
    $("loginPage").classList.remove("hidden");
  }

  async function loadUserProfileAndEnter() {
    setLoading(true, "Memuat profil", "Memverifikasi status akun dan hak akses.");
    try {
      const uid = state.session.user.id;
      const { data: profil, error } = await state.sb
        .from("pengguna")
        .select("*")
        .eq("id", uid)
        .single();

      if (error || !profil) {
        throw new Error("Data profil tidak ditemukan di tabel pengguna.");
      }
      if (profil.status !== "aktif") {
        await state.sb.auth.signOut();
        state.session = null;
        showLoginScreen();
        openModal(
          "Akun Menunggu Persetujuan",
          "Status akun Anda saat ini: " + profil.status,
          "<p>Hubungi Super Admin OJK DIY untuk mengaktifkan akun <strong>" + esc(profil.email) + "</strong> sebelum masuk ke SIMETRI.</p>",
          '<button type="button" class="btn btn-primary" data-action="close-modal">Mengerti</button>'
        );
        return;
      }

      state.user = profil;
      $("loginPage").classList.add("hidden");
      $("app").classList.remove("hidden");
      $("sideName").textContent = profil.nama;
      $("sideRole").textContent = ROLE_LABELS[profil.peran] || profil.peran;
      $("topAvatar").textContent = initials(profil.nama);

      renderNav();
      route("home");
      await loadInitialData();
      syncOfflineQueue(false);
    } catch (err) {
      showLoginScreen();
      toast("Akses ditolak", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // 4. AUTENTIKASI & PENGATURAN KONEKSI
  // --------------------------------------------------------------------------
  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) {
      toast("Layanan belum terhubung", "Backend Supabase belum dikonfigurasi pada app.js.", "warn");
      return;
    }
    const email = $("loginEmail").value.trim();
    const password = $("loginPassword").value;
    if (!email || !password) {
      toast("Lengkapi form", "Email dan kata sandi wajib diisi.", "warn");
      return;
    }

    setLoading(true, "Memverifikasi kredensial", "Menghubungkan ke Supabase Auth.");
    try {
      const { data, error } = await state.sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      state.session = data.session;
      await loadUserProfileAndEnter();
      toast("Berhasil masuk", "Selamat bekerja, " + (state.user ? state.user.nama : email), "ok");
    } catch (err) {
      toast("Login gagal", err.message || "Periksa kembali email dan kata sandi.", "danger");
    } finally {
      setLoading(false);
    }
  }

  function openRegisterModal() {
    openModal(
      "Pendaftaran Akun SIMETRI",
      "Akun baru akan berstatus menunggu hingga diaktifkan oleh Super Admin.",
      '<form id="registerForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="regNama">Nama Lengkap</label><input id="regNama" class="control" required></div>' +
          '<div class="field"><label for="regEmail">Email Instansi</label><input id="regEmail" class="control" type="email" required></div>' +
          '<div class="field"><label for="regNip">NIP</label><input id="regNip" class="control" required></div>' +
          '<div class="field"><label for="regJabatan">Jabatan</label><input id="regJabatan" class="control" required></div>' +
          '<div class="field"><label for="regPeran">Peran Diajukan</label><select id="regPeran" class="control"><option value="petugas">Petugas Lapangan</option><option value="supervisor">Supervisor</option><option value="viewer">Viewer</option></select></div>' +
          '<div class="field"><label for="regPass">Kata Sandi (min. 8 karakter)</label><input id="regPass" class="control" type="password" minlength="8" required></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim Pendaftaran</button></div>' +
      '</form>'
    );
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) return toast("Layanan belum terhubung", "Backend Supabase belum dikonfigurasi.", "warn");
    const email = $("regEmail").value.trim();
    const password = $("regPass").value;
    if (password.length < 8) {
      toast("Sandi terlalu pendek", "Minimal 8 karakter.", "warn");
      return;
    }
    setLoading(true, "Mendaftarkan akun", "Menyimpan data ke Supabase Auth.");
    try {
      const { error } = await state.sb.auth.signUp({
        email,
        password,
        options: {
          data: {
            nama: $("regNama").value.trim(),
            nip: $("regNip").value.trim(),
            jabatan: $("regJabatan").value.trim(),
            peran: $("regPeran").value
          }
        }
      });
      if (error) throw error;
      closeModal();
      toast("Pendaftaran berhasil", "Periksa email verifikasi dan tunggu aktivasi Super Admin.", "ok");
    } catch (err) {
      toast("Pendaftaran gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openForgotModal() {
    openModal(
      "Pemulihan Kata Sandi",
      "Supabase Auth akan mengirim tautan reset sekali pakai ke email terdaftar.",
      '<form id="forgotForm">' +
        '<div class="field"><label for="forgotEmail">Email Instansi</label><input id="forgotEmail" class="control" type="email" required placeholder="nama@ojk.go.id"></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim Tautan Reset</button></div>' +
      '</form>'
    );
  }

  async function handleForgotSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) return toast("Layanan belum terhubung", "Backend Supabase belum dikonfigurasi.", "warn");
    const email = $("forgotEmail").value.trim();
    setLoading(true, "Mengirim tautan reset", "Memproses permintaan pemulihan akun.");
    try {
      const { error } = await state.sb.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      });
      if (error) throw error;
      closeModal();
      toast("Permintaan diproses", "Jika email terdaftar, tautan reset telah dikirim.", "ok");
    } catch (err) {
      toast("Gagal mengirim reset", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openPasswordRecoveryModal() {
    openModal(
      "Buat Kata Sandi Baru",
      "Masukkan kata sandi baru minimal 8 karakter.",
      '<form id="recoveryForm">' +
        '<div class="field"><label for="recPass1">Kata Sandi Baru</label><input id="recPass1" class="control" type="password" minlength="8" required></div>' +
        '<div class="field"><label for="recPass2">Ulangi Kata Sandi</label><input id="recPass2" class="control" type="password" minlength="8" required></div>' +
        '<div class="modal-foot"><button type="submit" class="btn btn-primary">Simpan Kata Sandi</button></div>' +
      '</form>'
    );
  }

  async function handleRecoverySubmit(e) {
    e.preventDefault();
    const p1 = $("recPass1").value;
    const p2 = $("recPass2").value;
    if (p1 !== p2) return toast("Sandi tidak cocok", "Ulangi kata sandi yang sama.", "warn");
    setLoading(true, "Memperbarui sandi", "Menyimpan perubahan keamanan akun.");
    try {
      const { error } = await state.sb.auth.updateUser({ password: p1 });
      if (error) throw error;
      closeModal();
      window.history.replaceState(null, "", window.location.pathname);
      toast("Kata sandi diperbarui", "Silakan lanjutkan menggunakan sandi baru.", "ok");
    } catch (err) {
      toast("Gagal memperbarui sandi", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    stopScanner();
    if (state.sb) {
      await state.sb.auth.signOut().catch(() => {});
    }
    state.session = null;
    state.user = null;
    state.activeSession = null;
    showLoginScreen();
    toast("Keluar berhasil", "Sesi perangkat telah dihapus.", "ok");
  }

  // --------------------------------------------------------------------------
  // 5. ROUTER & DATA FETCHING
  // --------------------------------------------------------------------------
  function can(page) {
    if (!state.user) return false;
    return (ACCESS[state.user.peran] || []).includes(page);
  }

  function renderNav() {
    const allowed = MENU_ITEMS.filter((m) => can(m[0]));
    $("sideNav").innerHTML = allowed.map((m) =>
      '<button type="button" class="' + (state.page === m[0] ? "active" : "") + '" data-action="route" data-page="' + m[0] + '">' +
        ICONS[m[2]] + '<span>' + esc(m[1]) + '</span>' +
      '</button>'
    ).join("");

    // 5 Tombol Bottom Nav: Beranda, Ruangan, [Aksi Cepat di Tengah], Aktivitas, Profil
    const leftTabs = [
      ["home", "Beranda", "home"],
      ["rooms", "Ruangan", "rooms"]
    ];
    const rightTabs = [
      ["activity", "Aktivitas", "activity"],
      ["profile", "Profil", "profile"]
    ];

    const renderTab = (m) =>
      '<button type="button" class="nav-tab' + (state.page === m[0] ? " active" : "") + '" data-action="route" data-page="' + m[0] + '">' +
        ICONS[m[2]] + '<span>' + esc(m[1]) + '</span>' +
      '</button>';

    const centerFab =
      '<button type="button" class="nav-center-fab" data-action="open-quick-dock" aria-label="Aksi Cepat Scan dan Ceklis">' +
        '<span class="fab-circle">' + ICONS.scan + '</span>' +
        '<span>Scan</span>' +
      '</button>';

    $("bottomNav").innerHTML =
      leftTabs.map(renderTab).join("") +
      centerFab +
      rightTabs.map(renderTab).join("");
  }

  function openQuickDockModal() {
    openModal(
      "Aksi Cepat Lapangan",
      "Pilih tugas inventaris yang ingin dijalankan.",
      '<div class="dock-sheet-grid">' +
        (can("scan")
          ? '<button type="button" class="dock-action-card" data-action="quick-dock-scan">' +
              '<span class="tile-icon">' + ICONS.scan + '</span>' +
              '<div><strong>Scan Barcode</strong><span>Kamera QR &amp; Code-128</span></div>' +
            '</button>'
          : '') +
        '<button type="button" class="dock-action-card" data-action="quick-dock-rooms">' +
          '<span class="tile-icon ok">' + ICONS.rooms + '</span>' +
          '<div><strong>Ceklis Ruangan</strong><span>Pilih ruang untuk opname</span></div>' +
        '</button>' +
        (can("activity")
          ? '<button type="button" class="dock-action-card" data-action="quick-dock-issue">' +
              '<span class="tile-icon warn">' + ICONS.activity + '</span>' +
              '<div><strong>Lapor Kendala</strong><span>Rusak atau mutasi ruang</span></div>' +
            '</button>' +
            '<button type="button" class="dock-action-card" data-action="quick-dock-new-asset">' +
              '<span class="tile-icon info">' + ICONS.catalog + '</span>' +
              '<div><strong>Aset Baru</strong><span>Daftarkan barang baru</span></div>' +
            '</button>'
          : '') +
      '</div>'
    );
  }

  function route(page) {
    if (state.page === "scan" && page !== "scan") {
      stopScanner();
    }
    if (!can(page)) page = "home";
    state.page = page;
    renderNav();
    const meta = PAGE_META[page] || PAGE_META.home;
    $("pageTitle").textContent = meta[0];
    $("pageSub").textContent = meta[1];
    render();

    if (page === "rooms" || page === "monitor" || page === "dbr") {
      if (!state.rooms.length) loadRooms();
    }
    if (page === "activity") loadIssues();
    if (page === "catalog") loadCatalogAssets();
    if (page === "users") loadUsersList();
    if (page === "admin") loadAuditLogs();
  }

  async function loadInitialData() {
    await Promise.allSettled([loadSummary(), loadRooms(), loadActiveScanSession()]);
    render();
  }

  async function loadSummary() {
    const { data, error } = await state.sb.rpc("ringkasan_beranda_simetri");
    if (!error && data) state.summary = data;
  }

  async function loadRooms() {
    const { data, error } = await state.sb.rpc("daftar_ruangan_progress");
    if (!error && Array.isArray(data)) {
      state.rooms = data;
      render();
    }
  }

  async function loadActiveScanSession() {
    const { data } = await state.sb
      .from("sesi_scan")
      .select("*")
      .eq("petugas_id", state.user.id)
      .in("status", ["aktif", "dijeda"])
      .order("diperbarui_pada", { ascending: false })
      .limit(1);
    state.activeSession = data && data.length ? data[0] : null;
    if (state.activeSession) {
      await loadRoomAssets(state.activeSession.kode_ruangan);
    }
  }

  async function loadRoomAssets(kodeRuangan) {
    const { data, error } = await state.sb
      .from("aset")
      .select("*")
      .eq("kode_ruangan", kodeRuangan)
      .eq("status_data", "aktif")
      .order("nama_aset", { ascending: true });
    if (!error && Array.isArray(data)) {
      state.roomAssets[kodeRuangan] = data;
    }
    return state.roomAssets[kodeRuangan] || [];
  }

  async function loadIssues() {
    const { data, error } = await state.sb
      .from("pengajuan")
      .select("*")
      .order("waktu_diajukan", { ascending: false })
      .limit(150);
    if (!error && Array.isArray(data)) {
      state.issues = data;
      render();
    }
  }

  async function loadCatalogAssets() {
    const { data, error } = await state.sb
      .from("aset")
      .select("id, kode_inventaris, nama_aset, kategori, merek, kode_ruangan, nama_ruangan, kondisi, tahun_perolehan, pengguna_aset, status_opname")
      .eq("status_data", "aktif")
      .order("kategori", { ascending: true })
      .limit(2000);
    if (!error && Array.isArray(data)) {
      state.catalogAssets = data;
      render();
    }
  }

  async function loadUsersList() {
    const { data, error } = await state.sb
      .from("pengguna")
      .select("*")
      .order("dibuat_pada", { ascending: false });
    if (!error && Array.isArray(data)) {
      state.usersList = data;
      render();
    }
  }

  async function loadAuditLogs() {
    const { data, error } = await state.sb
      .from("log_audit")
      .select("*")
      .order("dibuat_pada", { ascending: false })
      .limit(100);
    if (!error && Array.isArray(data)) {
      state.auditLogs = data;
      render();
    }
  }

  // --------------------------------------------------------------------------
  // 6. VIEW RENDERERS (CLEAN HTML + DATA-ACTION DELEGATION)
  // --------------------------------------------------------------------------
  function mobileHeaderHtml() {
    return (
      '<div class="mobile-header">' +
        '<div class="mobile-header-top">' +
          '<div class="mobile-user">' +
            '<button type="button" class="avatar-btn" data-action="route" data-page="profile">' + esc(initials(state.user.nama)) + '</button>' +
            '<div><strong>' + esc(state.user.nama) + '</strong><span>' + esc(ROLE_LABELS[state.user.peran] || state.user.peran) + ' · ' + (navigator.onLine ? "Online" : "Offline") + '</span></div>' +
          '</div>' +
          '<button type="button" class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#fff" data-action="logout">Keluar</button>' +
        '</div>' +
        '<button type="button" class="mobile-search-btn" data-action="global-search">' + ICONS.search + '<span>Cari kode inventaris, nama aset, atau ruangan...</span></button>' +
      '</div>'
    );
  }

  function render() {
    const views = {
      home: viewHome,
      rooms: viewRooms,
      scan: viewScan,
      activity: viewActivity,
      media: viewMedia,
      dbr: viewDbr,
      catalog: viewCatalog,
      monitor: viewMonitor,
      users: viewUsers,
      admin: viewAdmin,
      profile: viewProfile
    };
    const fn = views[state.page] || viewHome;
    $("content").innerHTML = mobileHeaderHtml() + '<div class="view-morph">' + fn() + '</div>';
  }

  function viewHome() {
    const s = state.summary;
    const total = s ? Number(s.total_aset || 0) : 0;
    const done = s ? Number(s.terverifikasi || 0) : 0;
    const pct = s ? Number(s.persentase || 0) : 0;

    const quick = MENU_ITEMS.filter((m) => ["scan", "rooms", "activity", "media", "dbr", "catalog", "monitor", "admin"].includes(m[0]) && can(m[0]));

    let sessionHtml = "";
    if (state.activeSession) {
      const ses = state.activeSession;
      const sesPct = ses.total_aset > 0 ? Math.round((ses.aset_terverifikasi / ses.total_aset) * 100) : 0;
      sessionHtml =
        '<div class="section-head"><div><h2>Sesi Scan Aktif</h2><p>' + esc(ses.nama_ruangan) + ' (' + esc(ses.kode_ruangan) + ')</p></div>' +
        '<span class="badge badge-warn">' + esc(ses.status) + '</span></div>' +
        '<div class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:10px">' +
            '<strong>' + Number(ses.aset_terverifikasi) + ' / ' + Number(ses.total_aset) + ' aset terverifikasi</strong>' +
            '<strong>' + sesPct + '%</strong>' +
          '</div>' +
          '<div class="progress-bar ok"><span style="width:' + Math.min(sesPct, 100) + '%"></span></div>' +
          '<div class="row-actions" style="margin-top:14px">' +
            '<button type="button" class="btn btn-primary" data-action="route" data-page="scan">Lanjutkan Scan</button>' +
            '<button type="button" class="btn btn-warn" data-action="pause-session">Jeda Sesi</button>' +
            '<button type="button" class="btn btn-ok" data-action="finish-session">Selesaikan Ruangan</button>' +
          '</div>' +
        '</div>';
    }

    const toneByPage = {
      scan: "",
      rooms: "ok",
      activity: "warn",
      media: "info",
      dbr: "",
      catalog: "info",
      monitor: "ok",
      admin: "warn"
    };
    return (
      '<div class="card hero-card">' +
        '<div class="hero-top">' +
          '<div>' +
            '<span class="badge badge-info">Opname Aktif</span>' +
            '<h2>Progres Verifikasi Aset</h2>' +
            '<p>' + (s ? done.toLocaleString("id-ID") + ' dari ' + total.toLocaleString("id-ID") + ' aset terverifikasi.' : 'Memuat data...') + '</p>' +
          '</div>' +
          '<div class="progress-ring" style="--pct:' + Math.min(pct, 100) + '%"><strong>' + pct + '%</strong></div>' +
        '</div>' +
        '<div class="kpi-strip">' +
          '<div class="kpi-box"><span>Ruangan</span><strong>' + (s ? Number(s.total_ruangan).toLocaleString("id-ID") : "-") + '</strong></div>' +
          '<div class="kpi-box"><span>Selesai</span><strong>' + (s ? Number(s.ruangan_selesai).toLocaleString("id-ID") : "-") + '</strong></div>' +
          '<div class="kpi-box"><span>Pengajuan</span><strong>' + (s ? Number(s.pengajuan_tertunda).toLocaleString("id-ID") : "-") + '</strong></div>' +
          '<div class="kpi-box"><span>Tanpa Foto</span><strong>' + (s ? Number(s.aset_tanpa_foto).toLocaleString("id-ID") : "-") + '</strong></div>' +
        '</div>' +
      '</div>' +
      sessionHtml +
      '<div class="section-head"><div><h2>Menu Layanan</h2></div></div>' +
      '<div class="quick-grid">' +
        quick.map((m) =>
          '<button type="button" class="quick-tile" data-action="route" data-page="' + m[0] + '">' +
            '<span class="tile-icon ' + (toneByPage[m[0]] || "") + '">' + ICONS[m[2]] + '</span>' +
            '<span>' + esc(m[1]) + '</span>' +
          '</button>'
        ).join("") +
      '</div>'
    );
  }

  function viewRooms() {
    const q = state.roomQuery.toLowerCase();
    const st = state.roomStatusFilter;
    const filtered = state.rooms.filter((r) => {
      const pct = Number(r.persentase || 0);
      const label = pct >= 100 ? "selesai" : pct > 0 ? "berjalan" : "belum";
      const matchQ = !q || (r.kode + " " + r.nama + " " + r.lokasi).toLowerCase().includes(q);
      const matchS = !st || label === st;
      return matchQ && matchS;
    });

    return (
      '<div class="toolbar">' +
        '<input id="roomSearchInput" class="control" type="search" placeholder="Cari nama, kode, atau lokasi ruangan..." value="' + esc(state.roomQuery) + '">' +
        '<select id="roomStatusSelect" class="control" style="flex:0 0 180px">' +
          '<option value="">Semua status</option>' +
          '<option value="selesai"' + (st === "selesai" ? " selected" : "") + '>Selesai (100%)</option>' +
          '<option value="berjalan"' + (st === "berjalan" ? " selected" : "") + '>Sedang Dicek</option>' +
          '<option value="belum"' + (st === "belum" ? " selected" : "") + '>Belum Dicek</option>' +
        '</select>' +
        '<button type="button" class="btn btn-outline" data-action="refresh">Perbarui</button>' +
      '</div>' +
      '<div class="section-head"><div><h2>Daftar Ruangan</h2><p>' + filtered.length + ' ruangan ditemukan</p></div></div>' +
      (filtered.length
        ? '<div class="grid g2">' + filtered.map((r) => {
            const pct = Number(r.persentase || 0);
            const badgeCls = pct >= 100 ? "badge-ok" : pct > 0 ? "badge-warn" : "";
            const badgeText = pct >= 100 ? "Selesai" : pct > 0 ? "Sedang dicek" : "Belum dicek";
            return (
              '<div class="card">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<span class="badge ' + badgeCls + '">' + badgeText + '</span>' +
                  '<span style="font-size:12px;color:var(--ink-muted)">' + esc(r.kode) + '</span>' +
                '</div>' +
                '<h3 style="margin:10px 0 4px;font-size:15px">' + esc(r.nama) + '</h3>' +
                '<p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">' + esc(r.lokasi || "-") + ' · ' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' aset (' + pct + '%)</p>' +
                '<div class="progress-bar' + (pct >= 100 ? " ok" : "") + '"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
                '<div class="row-actions" style="margin-top:14px">' +
                  '<button type="button" class="btn btn-outline btn-sm" data-action="open-room" data-code="' + esc(r.kode) + '">Daftar Aset</button>' +
                  (can("scan") ? '<button type="button" class="btn btn-primary btn-sm" data-action="start-scan-room" data-code="' + esc(r.kode) + '">Mulai Scan</button>' : '') +
                  (can("dbr") ? '<button type="button" class="btn btn-soft btn-sm" data-action="open-dbr-room" data-code="' + esc(r.kode) + '">DBR A4</button>' : '') +
                '</div>' +
              '</div>'
            );
          }).join("") + '</div>'
        : '<div class="card empty-state"><h3>Ruangan belum tersedia</h3><p>Impor data master aset atau ubah kata kunci pencarian.</p></div>')
    );
  }

  function viewScan() {
    if (!state.activeSession) {
      return (
        '<div class="card empty-state">' +
          '<h3>Belum Ada Sesi Scan Aktif</h3>' +
          '<p>Pilih ruangan terlebih dahulu agar SIMETRI dapat memvalidasi kesesuaian lokasi dan menghitung progres secara akurat.</p>' +
          '<button type="button" class="btn btn-primary" data-action="route" data-page="rooms">Pilih Ruangan</button>' +
        '</div>'
      );
    }

    const ses = state.activeSession;
    const assets = state.roomAssets[ses.kode_ruangan] || [];
    const doneCount = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
    const total = assets.length || Number(ses.total_aset || 0);
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const filteredAssets = assets.filter((a) => {
      const ok = a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi";
      if (state.scanFilter === "done") return ok;
      if (state.scanFilter === "pending") return !ok;
      return true;
    });

    return (
      '<div class="card" style="margin-bottom:16px">' +
        '<div class="row-actions" style="justify-content:space-between">' +
          '<div>' +
            '<span class="badge badge-ok">Sesi Scan Beruntun</span>' +
            '<h2 style="margin:6px 0 2px;font-size:18px">' + esc(ses.nama_ruangan) + '</h2>' +
            '<p style="margin:0;font-size:12px;color:var(--ink-muted)">Kode: ' + esc(ses.kode_ruangan) + ' · ' + doneCount + ' dari ' + total + ' aset terverifikasi (' + pct + '%)</p>' +
          '</div>' +
          '<div class="row-actions">' +
            '<button type="button" class="btn btn-warn btn-sm" data-action="pause-session">Jeda</button>' +
            '<button type="button" class="btn btn-ok btn-sm" data-action="finish-session">Selesai &amp; Lapor</button>' +
          '</div>' +
        '</div>' +
        '<div class="progress-bar ok" style="margin-top:12px"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
      '</div>' +

      '<div class="scan-layout">' +
        '<div class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:12px">' +
            '<div><h3 style="margin:0;font-size:15px">Pemindai Kamera</h3><p style="margin:2px 0 0;font-size:12px;color:var(--ink-muted)">Mendukung QR Code dan Barcode Code-128 di Android &amp; iPhone.</p></div>' +
            '<span class="badge ' + (navigator.onLine ? "badge-ok" : "badge-warn") + '">' + (navigator.onLine ? "Online" : "Offline") + '</span>' +
          '</div>' +
          '<div class="camera-stage">' +
            '<div id="qrReader"></div>' +
            (!scanner.active ? '<div class="camera-placeholder" id="cameraPlaceholder"><p>Kamera belum aktif. Tekan tombol di bawah untuk memulai pemindaian.</p></div>' : '') +
          '</div>' +
          '<div class="row-actions" style="margin-top:12px">' +
            '<button type="button" class="btn btn-primary" data-action="toggle-camera">' + (scanner.active ? "Hentikan Kamera" : "Aktifkan Kamera") + '</button>' +
            '<button type="button" class="btn btn-outline" data-action="switch-camera">Ganti Kamera</button>' +
            '<button type="button" class="btn btn-outline" data-action="toggle-torch">Senter</button>' +
            '<button type="button" class="btn btn-soft" data-action="open-manual-scan">Input Manual</button>' +
            '<button type="button" class="btn btn-soft" data-action="sync-offline">Sinkron Offline</button>' +
          '</div>' +
          '<div class="section-head" style="margin-top:18px"><h2>Riwayat Scan Sesi Ini</h2></div>' +
          (state.recentScans.length
            ? '<div class="grid" style="gap:8px">' + state.recentScans.slice(0, 6).map((item) =>
                '<div class="asset-item ' + (item.ok ? "verified" : "mutasi") + '">' +
                  '<div><h4>' + esc(item.code) + '</h4><p>' + esc(item.message) + '</p></div>' +
                  '<span style="font-size:11px;color:var(--ink-muted)">' + esc(item.time) + '</span>' +
                '</div>'
              ).join("") + '</div>'
            : '<p style="font-size:12px;color:var(--ink-muted);margin:0">Belum ada barcode yang dipindai pada sesi ini.</p>') +
        '</div>' +

        '<div class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:10px">' +
            '<h3 style="margin:0;font-size:15px">Aset Ruangan</h3>' +
            '<button type="button" class="btn btn-soft btn-sm" data-action="open-new-asset" data-room="' + esc(ses.kode_ruangan) + '">+ Aset Baru</button>' +
          '</div>' +
          '<div class="row-actions" style="margin-bottom:12px">' +
            '<button type="button" class="btn btn-sm ' + (state.scanFilter === "all" ? "btn-primary" : "btn-outline") + '" data-action="set-scan-filter" data-filter="all">Semua (' + total + ')</button>' +
            '<button type="button" class="btn btn-sm ' + (state.scanFilter === "done" ? "btn-primary" : "btn-outline") + '" data-action="set-scan-filter" data-filter="done">Sudah (' + doneCount + ')</button>' +
            '<button type="button" class="btn btn-sm ' + (state.scanFilter === "pending" ? "btn-primary" : "btn-outline") + '" data-action="set-scan-filter" data-filter="pending">Belum (' + Math.max(total - doneCount, 0) + ')</button>' +
          '</div>' +
          '<div class="scan-list">' +
            (filteredAssets.length
              ? filteredAssets.map((a) => {
                  const isOk = a.status_opname === "Terverifikasi";
                  const isMut = a.status_opname === "Mutasi";
                  return (
                    '<div class="asset-item ' + (isOk ? "verified" : isMut ? "mutasi" : "") + '">' +
                      '<div><h4>' + esc(a.nama_aset) + '</h4><p>' + esc(a.kode_inventaris) + ' · ' + esc(a.kondisi) + '</p></div>' +
                      '<span class="badge ' + (isOk ? "badge-ok" : isMut ? "badge-warn" : "") + '">' + esc(a.status_opname) + '</span>' +
                    '</div>'
                  );
                }).join("")
              : '<div class="empty-state"><p>Tidak ada aset pada filter ini.</p></div>') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function viewActivity() {
    const queue = getOfflineQueue();
    const isReviewer = state.user.peran === "super_admin" || state.user.peran === "supervisor";

    return (
      '<div class="card" style="margin-bottom:16px">' +
        '<div class="row-actions" style="justify-content:space-between">' +
          '<div><h2 style="margin:0;font-size:16px">Pusat Sinkronisasi Offline</h2><p style="margin:2px 0 0;font-size:12px;color:var(--ink-muted)">Antrean scan di perangkat: ' + queue.length + ' transaksi · Status jaringan: ' + (navigator.onLine ? "Online" : "Offline") + '</p></div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="sync-offline">Sinkronkan Sekarang</button>' +
        '</div>' +
      '</div>' +

      '<div class="section-head">' +
        '<div><h2>Pengajuan &amp; Pendaftaran Aset</h2><p>Kendala fisik, mutasi ruangan, dan pendaftaran aset baru.</p></div>' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="open-issue-form" data-code="">Ajukan Kendala / Mutasi</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="open-new-asset" data-room="">Daftar Aset Baru</button>' +
        '</div>' +
      '</div>' +

      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Jenis</th><th>Aset</th><th>Ruangan</th><th>Pengaju</th><th>Status</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (state.issues.length
            ? state.issues.map((x) => {
                const badgeCls = x.status === "disetujui" ? "badge-ok" : x.status === "ditolak" ? "badge-danger" : "badge-warn";
                return (
                  '<tr>' +
                    '<td><strong>' + esc(x.jenis) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(localDateWib(x.waktu_diajukan)) + '</span></td>' +
                    '<td>' + esc(x.nama_aset) + '<br><span style="font-size:11px;color:var(--ink-muted)">' + esc(x.kode_inventaris || "-") + '</span></td>' +
                    '<td>' + esc(x.kode_ruangan_tujuan || x.kode_ruangan_asal || "-") + '</td>' +
                    '<td>' + esc(x.diajukan_oleh_nama) + '</td>' +
                    '<td><span class="badge ' + badgeCls + '">' + esc(x.status) + '</span></td>' +
                    '<td>' +
                      (isReviewer && x.status === "diajukan"
                        ? '<div class="row-actions"><button type="button" class="btn btn-ok btn-sm" data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="disetujui">Setujui</button>' +
                          '<button type="button" class="btn btn-danger btn-sm" data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="ditolak">Tolak</button></div>'
                        : '<span style="font-size:12px;color:var(--ink-muted)">' + esc(x.divalidasi_oleh_nama || "-") + '</span>') +
                    '</td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="6" class="empty-state">Belum ada pengajuan tercatat.</td></tr>') +
        '</tbody></table></div>'
    );
  }

  function viewMedia() {
    const s = state.summary || {};
    const total = Number(s.total_aset || 0);
    const tanpa = Number(s.aset_tanpa_foto || 0);
    const ada = Math.max(total - tanpa, 0);
    const pct = total > 0 ? Math.round((ada / total) * 100) : 0;

    return (
      '<div class="kpi-strip" style="margin-top:0;margin-bottom:16px">' +
        '<div class="kpi-box"><span>Total Aset Aktif</span><strong>' + total.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Memiliki Foto</span><strong>' + ada.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Tanpa Foto</span><strong>' + tanpa.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Kelengkapan Media</span><strong>' + pct + '%</strong></div>' +
      '</div>' +
      '<div class="card empty-state">' +
        '<h3>Penyimpanan Media Privat Supabase</h3>' +
        '<p>Foto aset dikompresi otomatis di perangkat sebelum diunggah ke bucket privat dan hanya dapat dibuka dengan Signed URL sesi aktif.</p>' +
        '<div class="row-actions" style="justify-content:center">' +
          '<button type="button" class="btn btn-primary" data-action="global-search">Cari Aset untuk Kelola Foto</button>' +
        '</div>' +
      '</div>'
    );
  }

  function viewDbr() {
    if (state.dbrActiveRoom) {
      const room = state.rooms.find((r) => r.kode === state.dbrActiveRoom) || { kode: state.dbrActiveRoom, nama: state.dbrActiveRoom, lokasi: "OJK DIY" };
      const assets = state.dbrAssets || [];
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
      const pct = assets.length ? Math.round((done / assets.length) * 100) : 0;
      const nomorDbr = "DBR-" + room.kode + "-" + new Date().getFullYear();

      return (
        '<div class="section-head">' +
          '<div><h2>Preview DBR A4: ' + esc(room.nama) + '</h2><p>' + assets.length + ' aset · ' + pct + '% terverifikasi</p></div>' +
          '<div class="row-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="close-dbr-preview">Kembali</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="print-dbr" data-code="' + esc(room.kode) + '">Simpan Log &amp; Cetak PDF A4</button>' +
          '</div>' +
        '</div>' +
        '<div class="dbr-sheet-wrap">' + buildDbrPaperHtml(room, assets, nomorDbr, pct) + '</div>'
      );
    }

    return (
      '<div class="section-head"><div><h2>DBR Document Center</h2><p>Pilih ruangan untuk melihat pratinjau A4 dan mencetak PDF resmi.</p></div></div>' +
      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Kode</th><th>Nama Ruangan</th><th>Progres</th><th>Status DBR</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (state.rooms.length
            ? state.rooms.map((r) => {
                const pct = Number(r.persentase || 0);
                return (
                  '<tr>' +
                    '<td>' + esc(r.kode) + '</td>' +
                    '<td><strong>' + esc(r.nama) + '</strong></td>' +
                    '<td>' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' (' + pct + '%)</td>' +
                    '<td><span class="badge ' + (pct >= 100 ? "badge-ok" : "badge-warn") + '">' + (pct >= 100 ? "Siap Final" : "Draft") + '</span></td>' +
                    '<td><button type="button" class="btn btn-primary btn-sm" data-action="open-dbr-room" data-code="' + esc(r.kode) + '">Preview &amp; Cetak</button></td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="5" class="empty-state">Data ruangan belum tersedia.</td></tr>') +
        '</tbody></table></div>'
    );
  }

  function buildDbrPaperHtml(room, assets, nomorDbr, pct) {
    const qrText = encodeURIComponent("SIMETRI-OJK-DIY|" + nomorDbr + "|" + room.kode + "|" + pct + "%");
    return (
      '<article class="dbr-paper">' +
        '<h2>DAFTAR BARANG RUANGAN (DBR)</h2>' +
        '<h3>KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h3>' +
        '<div class="dbr-meta">' +
          '<div>' +
            '<strong>Nomor DBR:</strong> ' + esc(nomorDbr) + '<br>' +
            '<strong>Ruangan:</strong> ' + esc(room.nama) + ' (' + esc(room.kode) + ')<br>' +
            '<strong>Tanggal Cetak:</strong> ' + esc(localDateWib(new Date())) +
          '</div>' +
          '<div style="text-align:right">' +
            '<img src="https://api.qrserver.com/v1/create-qr-code/?size=76x76&data=' + qrText + '" alt="QR Verifikasi DBR" width="76" height="76">' +
          '</div>' +
        '</div>' +
        '<table class="dbr-table">' +
          '<thead><tr><th>No</th><th>Kode Inventaris</th><th>Nama Aset</th><th>Tahun</th><th>Kondisi</th><th>Pengguna</th><th>Status Opname</th></tr></thead>' +
          '<tbody>' +
            (assets.length
              ? assets.map((a, idx) =>
                  '<tr>' +
                    '<td>' + (idx + 1) + '</td>' +
                    '<td>' + esc(a.kode_inventaris) + '</td>' +
                    '<td>' + esc(a.nama_aset) + '</td>' +
                    '<td>' + esc(a.tahun_perolehan || "-") + '</td>' +
                    '<td>' + esc(a.kondisi) + '</td>' +
                    '<td>' + esc(a.pengguna_aset || "-") + '</td>' +
                    '<td>' + esc(a.status_opname) + '</td>' +
                  '</tr>'
                ).join("")
              : '<tr><td colspan="7" style="text-align:center">Tidak ada aset aktif pada ruangan ini.</td></tr>') +
          '</tbody>' +
        '</table>' +
        '<div class="dbr-meta" style="margin-top:32px">' +
          '<div>Petugas Verifikasi,<br><br><br><strong>' + esc(state.user.nama) + '</strong></div>' +
          '<div style="text-align:right">Penanggung Jawab Ruangan,<br><br><br><strong>' + esc(room.penanggung_jawab || "...........................") + '</strong></div>' +
        '</div>' +
      '</article>'
    );
  }

  function viewCatalog() {
    const groups = {};
    state.catalogAssets.forEach((a) => {
      const cat = a.kategori || "Umum";
      if (!groups[cat]) groups[cat] = { total: 0, brands: {} };
      groups[cat].total++;
      const brand = a.merek && a.merek !== "-" ? a.merek : "Tanpa Merek";
      groups[cat].brands[brand] = (groups[cat].brands[brand] || 0) + 1;
    });
    const keys = Object.keys(groups).sort();

    return (
      '<div class="section-head">' +
        '<div><h2>Katalog Inventaris</h2><p>' + state.catalogAssets.length.toLocaleString("id-ID") + ' aset aktif dalam ' + keys.length + ' kategori</p></div>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="export-csv">Ekspor CSV Aman</button>' +
      '</div>' +
      (keys.length
        ? '<div class="grid g2">' + keys.map((k) => {
            const g = groups[k];
            const brandRows = Object.entries(g.brands).sort((a, b) => b[1] - a[1]).slice(0, 8);
            return (
              '<div class="card">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<h3 style="margin:0;font-size:15px">' + esc(k) + '</h3>' +
                  '<span class="badge badge-info">' + g.total + ' unit</span>' +
                '</div>' +
                '<div style="margin-top:12px;display:grid;gap:6px">' +
                  brandRows.map(([b, c]) =>
                    '<div style="display:flex;justify-content:space-between;padding:8px 10px;border-radius:8px;background:var(--surface-subtle);font-size:12px">' +
                      '<span>' + esc(b) + '</span><strong>' + c + '</strong>' +
                    '</div>'
                  ).join("") +
                '</div>' +
              '</div>'
            );
          }).join("") + '</div>'
        : '<div class="card empty-state"><p>Memuat katalog aset...</p></div>')
    );
  }

  function viewMonitor() {
    const sorted = state.rooms.slice().sort((a, b) => Number(b.persentase) - Number(a.persentase));
    return (
      '<div class="section-head"><div><h2>Monitoring Progres Ruangan</h2><p>Diurutkan berdasarkan persentase verifikasi tertinggi.</p></div>' +
      '<button type="button" class="btn btn-outline btn-sm" data-action="refresh">Perbarui</button></div>' +
      '<div class="grid g3">' +
        (sorted.length
          ? sorted.map((r) => {
              const pct = Number(r.persentase || 0);
              return (
                '<div class="card">' +
                  '<span class="badge ' + (pct >= 100 ? "badge-ok" : pct > 0 ? "badge-warn" : "") + '">' + pct + '%</span>' +
                  '<h3 style="margin:8px 0 4px;font-size:14px">' + esc(r.nama) + '</h3>' +
                  '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">' + esc(r.kode) + ' · ' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' aset</p>' +
                  '<div class="progress-bar' + (pct >= 100 ? " ok" : "") + '"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Belum ada data monitoring.</p></div>') +
      '</div>'
    );
  }

  function viewUsers() {
    return (
      '<div class="section-head"><div><h2>Manajemen Pengguna</h2><p>Aktifkan akun pendaftar dan atur hak akses peran.</p></div>' +
      '<button type="button" class="btn btn-outline btn-sm" data-action="refresh">Perbarui</button></div>' +
      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Nama &amp; NIP</th><th>Email</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (state.usersList.length
            ? state.usersList.map((u) => {
                const badgeCls = u.status === "aktif" ? "badge-ok" : u.status === "nonaktif" ? "badge-danger" : "badge-warn";
                return (
                  '<tr>' +
                    '<td><strong>' + esc(u.nama) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(u.nip || "-") + '</span></td>' +
                    '<td>' + esc(u.email) + '</td>' +
                    '<td><span class="badge badge-info">' + esc(ROLE_LABELS[u.peran] || u.peran) + '</span></td>' +
                    '<td><span class="badge ' + badgeCls + '">' + esc(u.status) + '</span></td>' +
                    '<td>' +
                      (u.id !== state.user.id
                        ? '<div class="row-actions">' +
                            (u.status !== "aktif"
                              ? '<button type="button" class="btn btn-ok btn-sm" data-action="set-user-status" data-id="' + esc(u.id) + '" data-status="aktif">Aktifkan</button>'
                              : '<button type="button" class="btn btn-danger btn-sm" data-action="set-user-status" data-id="' + esc(u.id) + '" data-status="nonaktif">Nonaktifkan</button>') +
                          '</div>'
                        : '<span style="font-size:12px;color:var(--ink-muted)">Akun Anda</span>') +
                    '</td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="5" class="empty-state">Belum ada daftar pengguna.</td></tr>') +
        '</tbody></table></div>'
    );
  }

  function viewAdmin() {
    return (
      '<div class="grid g2" style="margin-bottom:20px">' +
        '<div class="card"><h3 style="margin:0 0 6px;font-size:15px">Backup Master CSV</h3><p style="margin:0 0 14px;font-size:12px;color:var(--ink-muted)">Unduh seluruh aset aktif dengan sanitasi anti-formula injection.</p><button type="button" class="btn btn-primary btn-sm" data-action="export-csv">Unduh Backup CSV</button></div>' +
        '<div class="card"><h3 style="margin:0 0 6px;font-size:15px">Diagnostik Koneksi</h3><p style="margin:0 0 14px;font-size:12px;color:var(--ink-muted)">Uji konektivitas Supabase, Auth JWT, dan RLS aktif.</p><button type="button" class="btn btn-outline btn-sm" data-action="run-diagnostic">Jalankan Uji</button></div>' +
      '</div>' +
      '<div class="section-head"><div><h2>Log Audit Aktivitas</h2><p>100 peristiwa terbaru yang tercatat otomatis di database.</p></div></div>' +
      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Waktu</th><th>Aktor</th><th>Aksi</th><th>Target</th><th>Ringkasan</th></tr></thead>' +
        '<tbody>' +
          (state.auditLogs.length
            ? state.auditLogs.map((l) =>
                '<tr>' +
                  '<td>' + esc(localDateWib(l.dibuat_pada)) + '</td>' +
                  '<td>' + esc(l.aktor_email) + '</td>' +
                  '<td><span class="badge badge-info">' + esc(l.aksi) + '</span></td>' +
                  '<td>' + esc(l.target_id || "-") + '</td>' +
                  '<td>' + esc(l.ringkasan || "-") + '</td>' +
                '</tr>'
              ).join("")
            : '<tr><td colspan="5" class="empty-state">Belum ada log audit.</td></tr>') +
        '</tbody></table></div>'
    );
  }

  function viewProfile() {
    const u = state.user;
    return (
      '<div class="grid g2">' +
        '<div class="card" style="text-align:center">' +
          '<div class="avatar-btn" style="width:76px;height:76px;font-size:24px;margin:0 auto 12px">' + esc(initials(u.nama)) + '</div>' +
          '<h2 style="margin:0 0 4px">' + esc(u.nama) + '</h2>' +
          '<p style="margin:0 0 10px;font-size:13px;color:var(--ink-muted)">' + esc(u.email) + '</p>' +
          '<span class="badge badge-info">' + esc(ROLE_LABELS[u.peran] || u.peran) + '</span>' +
          '<div class="row-actions" style="justify-content:center;margin-top:18px">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-edit-profile">Edit Profil</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="open-change-password">Ubah Sandi</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin:0 0 12px;font-size:16px">Detail Pegawai</h3>' +
          '<div class="grid g2">' +
            '<div class="kpi-box"><span>NIP</span><strong style="font-size:14px">' + esc(u.nip || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Jabatan</span><strong style="font-size:14px">' + esc(u.jabatan || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Unit Kerja</span><strong style="font-size:14px">' + esc(u.unit_kerja || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Nomor HP</span><strong style="font-size:14px">' + esc(u.nomor_hp || "-") + '</strong></div>' +
          '</div>' +
          '<button type="button" class="btn btn-danger btn-block" style="margin-top:16px" data-action="logout">Keluar dari Perangkat</button>' +
        '</div>' +
      '</div>'
    );
  }

  // --------------------------------------------------------------------------
  // 7. SCANNER KAMERA LINTAS PERANGKAT & OFFLINE SYNC IDEMPOTEN
  // --------------------------------------------------------------------------
  async function startRoomScan(kodeRuangan) {
    setLoading(true, "Menyiapkan sesi scan", "Mengunci ruangan dan memuat daftar aset.");
    try {
      const room = state.rooms.find((r) => r.kode === kodeRuangan) || { kode: kodeRuangan, nama: kodeRuangan, id: null };
      const assets = await loadRoomAssets(kodeRuangan);
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;

      // Jeda sesi aktif lama milik petugas jika ada
      if (state.activeSession && state.activeSession.kode_ruangan !== kodeRuangan) {
        await state.sb
          .from("sesi_scan")
          .update({ status: "dijeda" })
          .eq("id", state.activeSession.id);
      }

      const { data: newSes, error } = await state.sb
        .from("sesi_scan")
        .insert({
          ruangan_id: room.id || null,
          kode_ruangan: room.kode,
          nama_ruangan: room.nama,
          petugas_id: state.user.id,
          petugas_nama: state.user.nama,
          status: "aktif",
          total_aset: assets.length,
          aset_terverifikasi: done
        })
        .select()
        .single();

      if (error) throw error;
      state.activeSession = newSes;
      route("scan");
      toast("Sesi dimulai", room.nama + " siap dipindai.", "ok");
    } catch (err) {
      toast("Gagal memulai sesi", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function toggleCamera() {
    if (scanner.active) {
      await stopScanner();
      render();
      return;
    }
    if (!window.Html5Qrcode) {
      toast("Library kamera belum siap", "Gunakan Input Manual atau muat ulang halaman.", "warn");
      return;
    }
    try {
      const placeholder = $("cameraPlaceholder");
      if (placeholder) placeholder.classList.add("hidden");

      scanner.instance = new window.Html5Qrcode("qrReader");
      await scanner.instance.start(
        { facingMode: scanner.facingMode },
        { fps: 10, qrbox: { width: 240, height: 180 }, aspectRatio: 1.33 },
        (decodedText) => handleDecodedBarcode(decodedText, "Kamera"),
        () => {}
      );
      scanner.active = true;
      const btn = document.querySelector('[data-action="toggle-camera"]');
      if (btn) btn.textContent = "Hentikan Kamera";
    } catch (err) {
      scanner.active = false;
      toast("Kamera gagal dibuka", "Pastikan situs diakses via HTTPS dan izin kamera aktif.", "danger");
    }
  }

  async function stopScanner() {
    if (scanner.instance && scanner.active) {
      try {
        await scanner.instance.stop();
        scanner.instance.clear();
      } catch (_) {}
    }
    scanner.active = false;
    scanner.torchOn = false;
    scanner.instance = null;
  }

  async function switchCamera() {
    scanner.facingMode = scanner.facingMode === "environment" ? "user" : "environment";
    if (scanner.active) {
      await stopScanner();
      await toggleCamera();
    } else {
      toast("Kamera diganti", scanner.facingMode === "environment" ? "Kamera belakang" : "Kamera depan");
    }
  }

  async function toggleTorch() {
    if (!scanner.instance || !scanner.active) {
      return toast("Kamera belum aktif", "Aktifkan kamera terlebih dahulu.", "warn");
    }
    try {
      scanner.torchOn = !scanner.torchOn;
      await scanner.instance.applyVideoConstraints({ advanced: [{ torch: scanner.torchOn }] });
      toast("Lampu senter", scanner.torchOn ? "Dinyalakan" : "Dimatikan");
    } catch (_) {
      scanner.torchOn = false;
      toast("Senter tidak didukung", "Perangkat atau browser ini tidak mendukung kontrol lampu.", "warn");
    }
  }

  async function handleDecodedBarcode(rawCode, source) {
    const code = String(rawCode || "").trim();
    const now = Date.now();
    if (!code || scanner.busy) return;
    if (code === scanner.lastCode && now - scanner.lastAt < 2500) return;

    scanner.busy = true;
    scanner.lastCode = code;
    scanner.lastAt = now;

    const idempotencyKey = makeUuid();
    const roomCode = state.activeSession ? state.activeSession.kode_ruangan : "UMUM";

    if (!navigator.onLine) {
      pushOfflineQueue({
        idempotency_key: idempotencyKey,
        kode_scan: code,
        kode_ruangan: roomCode,
        sesi_id: state.activeSession ? state.activeSession.id : null,
        kondisi: "Baik",
        sumber: "Offline",
        waktu_perangkat: new Date().toISOString()
      });
      playFeedback(true);
      state.recentScans.unshift({ code, message: "Disimpan ke antrean offline", ok: true, time: new Date().toLocaleTimeString("id-ID") });
      toast("Tersimpan Offline", code + " akan disinkronkan otomatis.", "warn");
      scanner.busy = false;
      return;
    }

    try {
      const { data, error } = await state.sb.rpc("simpan_scan_idempoten", {
        p_idempotency_key: idempotencyKey,
        p_kode_scan: code,
        p_kode_ruangan: roomCode,
        p_sesi_id: state.activeSession ? state.activeSession.id : null,
        p_kondisi: "Baik",
        p_sumber: source,
        p_catatan: "",
        p_waktu_perangkat: new Date().toISOString()
      });
      if (error) throw error;

      const ok = Boolean(data && data.found);
      playFeedback(ok);
      const msg = data.status_validasi + (data.aset ? " - " + data.aset.nama_aset : " - Tidak terdaftar");
      state.recentScans.unshift({ code, message: msg, ok, time: new Date().toLocaleTimeString("id-ID") });
      showFloatingScanCard(data, code);

      await Promise.allSettled([loadRoomAssets(roomCode), loadSummary(), loadRooms()]);
      if (!scanner.active) render();
    } catch (err) {
      playFeedback(false);
      toast("Scan gagal", err.message, "danger");
    } finally {
      setTimeout(() => { scanner.busy = false; }, 500);
    }
  }

  function showFloatingScanCard(res, rawCode) {
    const root = $("floatingRoot");
    if (!root) return;
    const found = Boolean(res && res.found && res.aset);
    const badgeCls = !found ? "badge-danger" : res.status_validasi === "Sesuai" ? "badge-ok" : "badge-warn";
    root.innerHTML =
      '<div class="floating-card">' +
        '<div class="row-actions" style="justify-content:space-between;margin-bottom:8px">' +
          '<span class="badge ' + badgeCls + '">' + esc(res.status_validasi || "Hasil Scan") + '</span>' +
          '<button type="button" class="close-btn" style="width:36px;height:36px" data-action="close-floating" aria-label="Tutup kartu hasil">&times;</button>' +
        '</div>' +
        '<h3 style="margin:0 0 4px;font-size:15px">' + esc(found ? res.aset.nama_aset : "Aset Tidak Terdaftar") + '</h3>' +
        '<p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">Kode: ' + esc(found ? res.aset.kode_inventaris : rawCode) + (found ? " · Ruangan: " + esc(res.aset.nama_ruangan) : "") + '</p>' +
        '<div class="row-actions">' +
          (found
            ? '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(res.aset.kode_inventaris) + '">Foto</button>' +
              '<button type="button" class="btn btn-warn btn-sm" data-action="open-issue-form" data-code="' + esc(res.aset.kode_inventaris) + '">Lapor Kendala</button>'
            : '<button type="button" class="btn btn-primary btn-sm" data-action="open-new-asset" data-room="' + esc(state.activeSession ? state.activeSession.kode_ruangan : "") + '" data-code="' + esc(rawCode) + '">Daftarkan Aset Baru</button>') +
        '</div>' +
      '</div>';
  }

  function getOfflineQueue() {
    try { return JSON.parse(localStorage.getItem(DEFAULT_CONFIG.OFFLINE_QUEUE_KEY) || "[]"); }
    catch (_) { return []; }
  }

  function pushOfflineQueue(item) {
    const q = getOfflineQueue();
    q.push(item);
    localStorage.setItem(DEFAULT_CONFIG.OFFLINE_QUEUE_KEY, JSON.stringify(q));
    updateOfflineBadge();
  }

  function updateOfflineBadge() {
    const q = getOfflineQueue();
    const badge = $("offlineBadge");
    if (!badge) return;
    $("offlineCount").textContent = String(q.length);
    badge.classList.toggle("hidden", navigator.onLine && q.length === 0);
  }

  async function syncOfflineQueue(showToast) {
    const q = getOfflineQueue();
    if (!navigator.onLine) {
      if (showToast) toast("Perangkat offline", "Sinkronisasi akan berjalan saat jaringan tersedia.", "warn");
      return;
    }
    if (!q.length) {
      if (showToast) toast("Antrean kosong", "Semua transaksi sudah tersinkron.", "ok");
      return;
    }
    if (!state.sb || !state.user) return;

    const remaining = [];
    let okCount = 0;
    for (const item of q) {
      const { error } = await state.sb.rpc("simpan_scan_idempoten", {
        p_idempotency_key: item.idempotency_key,
        p_kode_scan: item.kode_scan,
        p_kode_ruangan: item.kode_ruangan,
        p_sesi_id: item.sesi_id,
        p_kondisi: item.kondisi || "Baik",
        p_sumber: "Offline",
        p_catatan: "Sinkronisasi offline",
        p_waktu_perangkat: item.waktu_perangkat
      });
      if (error) remaining.push(item);
      else okCount++;
    }
    localStorage.setItem(DEFAULT_CONFIG.OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
    updateOfflineBadge();
    if (okCount > 0 || showToast) {
      toast("Sinkronisasi selesai", okCount + " berhasil, " + remaining.length + " gagal.", remaining.length ? "warn" : "ok");
      await loadInitialData();
    }
  }

  async function updateSessionStatus(newStatus) {
    if (!state.activeSession) return;
    setLoading(true, "Memperbarui sesi", "Menyimpan status ruangan ke database.");
    try {
      const ses = state.activeSession;
      const assets = state.roomAssets[ses.kode_ruangan] || [];
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;

      const { error } = await state.sb
        .from("sesi_scan")
        .update({
          status: newStatus,
          aset_terverifikasi: done,
          waktu_selesai: newStatus === "selesai" ? new Date().toISOString() : null
        })
        .eq("id", ses.id);
      if (error) throw error;

      if (newStatus === "selesai") {
        // Panggil Edge Function notifikasi email (non-blocking)
        state.sb.functions.invoke("simetri-email-notify", {
          body: {
            tipe: "selesai_ruangan",
            kode_ruangan: ses.kode_ruangan,
            nama_ruangan: ses.nama_ruangan,
            total_aset: assets.length,
            terverifikasi: done
          }
        }).catch(() => {});
        state.activeSession = null;
        stopScanner();
        toast("Ruangan selesai", "Berita acara dicatat dan notifikasi dikirim.", "ok");
        route("home");
      } else {
        state.activeSession.status = newStatus;
        toast("Sesi dijeda", "Anda dapat melanjutkan kembali kapan saja.", "warn");
        render();
      }
      await loadInitialData();
    } catch (err) {
      toast("Gagal memperbarui sesi", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // 8. MODAL DETAIL RUANGAN, PENGAJUAN, MEDIA PRIVAT, DBR, EKSPOR
  // --------------------------------------------------------------------------
  async function openRoomAssetsModal(kodeRuangan) {
    setLoading(true, "Memuat aset ruangan", "Mengambil daftar aset terdaftar.");
    try {
      const assets = await loadRoomAssets(kodeRuangan);
      const room = state.rooms.find((r) => r.kode === kodeRuangan) || { nama: kodeRuangan };
      const rowsHtml = assets.length
        ? assets.map((a) =>
            '<tr>' +
              '<td><strong>' + esc(a.nama_aset) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(a.deskripsi_1 || "-") + '</span></td>' +
              '<td>' + esc(a.kode_inventaris) + '</td>' +
              '<td>' + esc(a.kondisi) + '</td>' +
              '<td><span class="badge ' + (a.status_opname === "Terverifikasi" ? "badge-ok" : a.status_opname === "Mutasi" ? "badge-warn" : "") + '">' + esc(a.status_opname) + '</span></td>' +
              '<td><div class="row-actions">' +
                '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
                '<button type="button" class="btn btn-soft btn-sm" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Kendala</button>' +
              '</div></td>' +
            '</tr>'
          ).join("")
        : '<tr><td colspan="5" class="empty-state">Belum ada aset terdaftar di ruangan ini.</td></tr>';

      openModal(
        room.nama,
        "Kode " + kodeRuangan + " · " + assets.length + " aset aktif",
        '<div class="table-wrap"><table class="table"><thead><tr><th>Nama Aset</th><th>Kode Inventaris</th><th>Kondisi</th><th>Opname</th><th>Aksi</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>',
        '<button type="button" class="btn btn-primary" data-action="open-new-asset" data-room="' + esc(kodeRuangan) + '">Daftar Aset Baru</button>' +
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>',
        true
      );
    } catch (err) {
      toast("Gagal memuat ruangan", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openManualScanModal() {
    openModal(
      "Input Barcode Manual",
      "Gunakan jika label barcode rusak atau sulit dibaca kamera.",
      '<form id="manualScanForm">' +
        '<div class="field"><label for="manualBarcodeInput">Kode Inventaris / Nomor Aset</label>' +
        '<input id="manualBarcodeInput" class="control" placeholder="Contoh: 7420200309010021" required></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Verifikasi Kode</button></div>' +
      '</form>'
    );
  }

  function openGlobalSearchModal() {
    openModal(
      "Pencarian Cepat Aset",
      "Cari berdasarkan kode inventaris, nomor aset, atau nama barang.",
      '<form id="globalSearchForm" class="toolbar" style="margin-bottom:14px">' +
        '<input id="globalSearchInput" class="control" placeholder="Ketik minimal 2 karakter..." required>' +
        '<button type="submit" class="btn btn-primary">Cari</button>' +
      '</form>' +
      '<div id="globalSearchResult" class="empty-state"><p>Masukkan kata kunci untuk mencari di database Supabase.</p></div>',
      "",
      true
    );
  }

  async function handleGlobalSearchSubmit(e) {
    e.preventDefault();
    const q = $("globalSearchInput").value.trim();
    if (q.length < 2) return;
    const box = $("globalSearchResult");
    box.innerHTML = "<p>Mencari di database...</p>";
    const { data, error } = await state.sb
      .from("aset")
      .select("kode_inventaris, nama_aset, nama_ruangan, kondisi, status_opname")
      .eq("status_data", "aktif")
      .or("kode_inventaris.ilike.%" + q + "%,nama_aset.ilike.%" + q + "%,nama_ruangan.ilike.%" + q + "%")
      .limit(30);

    if (error) {
      box.innerHTML = "<p>Gagal mencari: " + esc(error.message) + "</p>";
      return;
    }
    if (!data || !data.length) {
      box.innerHTML = "<p>Aset tidak ditemukan.</p>";
      return;
    }
    box.className = "grid";
    box.style.gap = "8px";
    box.innerHTML = data.map((a) =>
      '<div class="asset-item">' +
        '<div><h4>' + esc(a.nama_aset) + '</h4><p>' + esc(a.kode_inventaris) + ' · ' + esc(a.nama_ruangan) + ' · ' + esc(a.kondisi) + '</p></div>' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Kendala</button>' +
        '</div>' +
      '</div>'
    ).join("");
  }

  function openIssueModal(kodeInv) {
    const roomOpts = state.rooms.map((r) => '<option value="' + esc(r.kode) + '">' + esc(r.nama) + ' (' + esc(r.kode) + ')</option>').join("");
    openModal(
      "Pengajuan Kendala atau Mutasi",
      "Pengajuan akan masuk ke antrean validasi Supervisor.",
      '<form id="issueForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="issJenis">Jenis Pengajuan</label><select id="issJenis" class="control"><option>Aset Rusak</option><option>Perpindahan Aset</option><option>Aset Tidak Ditemukan</option><option>Koreksi Data</option><option>Penghapusan</option></select></div>' +
          '<div class="field"><label for="issKode">Kode Inventaris</label><input id="issKode" class="control" value="' + esc(kodeInv || "") + '" required></div>' +
          '<div class="field"><label for="issRuang">Ruangan Tujuan (jika mutasi)</label><select id="issRuang" class="control"><option value="">-- Tidak pindah ruangan --</option>' + roomOpts + '</select></div>' +
          '<div class="field"><label for="issKondisi">Kondisi Aktual</label><select id="issKondisi" class="control"><option>Baik</option><option>Rusak Ringan</option><option>Rusak Berat</option><option>Tidak Ditemukan</option></select></div>' +
          '<div class="field span2"><label for="issCatatan">Catatan Lapangan</label><textarea id="issCatatan" class="control" required placeholder="Jelaskan kerusakan, perpindahan, atau temuan lapangan..."></textarea></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim Pengajuan</button></div>' +
      '</form>'
    );
  }

  async function handleIssueSubmit(e) {
    e.preventDefault();
    setLoading(true, "Mengirim pengajuan", "Menyimpan ke database Supabase.");
    try {
      const kode = $("issKode").value.trim();
      const { data: aset } = await state.sb.from("aset").select("id, nama_aset, kode_ruangan").eq("kode_inventaris", kode).maybeSingle();
      const jenis = $("issJenis").value;
      const catatan = $("issCatatan").value.trim();

      const { error } = await state.sb.from("pengajuan").insert({
        jenis,
        aset_id: aset ? aset.id : null,
        kode_inventaris: kode,
        nama_aset: aset ? aset.nama_aset : "Aset " + kode,
        kode_ruangan_asal: aset ? aset.kode_ruangan : "",
        kode_ruangan_tujuan: $("issRuang").value,
        kondisi_aktual: $("issKondisi").value,
        catatan,
        diajukan_oleh_id: state.user.id,
        diajukan_oleh_nama: state.user.nama
      });
      if (error) throw error;

      state.sb.functions.invoke("simetri-email-notify", {
        body: { tipe: "pengajuan_baru", jenis, kode_inventaris: kode, nama_aset: aset ? aset.nama_aset : kode, catatan }
      }).catch(() => {});

      closeModal();
      toast("Pengajuan terkirim", "Menunggu validasi Supervisor.", "ok");
      await loadIssues();
      await loadSummary();
    } catch (err) {
      toast("Pengajuan gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openNewAssetModal(roomCode, barcode) {
    const roomOpts = state.rooms.map((r) => '<option value="' + esc(r.kode) + '"' + (r.kode === roomCode ? " selected" : "") + '>' + esc(r.nama) + '</option>').join("");
    openModal(
      "Pendaftaran Aset Baru",
      "Aset baru akan masuk pengajuan dan otomatis terdaftar ke Master setelah disetujui Supervisor.",
      '<form id="newAssetForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="naNama">Nama Aset</label><input id="naNama" class="control" required></div>' +
          '<div class="field"><label for="naKode">Kode Inventaris (opsional)</label><input id="naKode" class="control" value="' + esc(barcode || "") + '"></div>' +
          '<div class="field"><label for="naRuang">Ruangan Penempatan</label><select id="naRuang" class="control" required>' + roomOpts + '</select></div>' +
          '<div class="field"><label for="naKondisi">Kondisi</label><select id="naKondisi" class="control"><option>Baik</option><option>Rusak Ringan</option><option>Rusak Berat</option></select></div>' +
          '<div class="field"><label for="naTahun">Tahun Perolehan</label><input id="naTahun" class="control" type="number" min="1990" max="2035" value="' + new Date().getFullYear() + '"></div>' +
          '<div class="field"><label for="naUser">Pengguna</label><input id="naUser" class="control" value="KOYK"></div>' +
          '<div class="field span2"><label for="naDesc">Spesifikasi / Deskripsi</label><textarea id="naDesc" class="control" placeholder="Merek, tipe, nomor seri..."></textarea></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim Pendaftaran</button></div>' +
      '</form>'
    );
  }

  async function handleNewAssetSubmit(e) {
    e.preventDefault();
    setLoading(true, "Mengirim aset baru", "Menyimpan pengajuan aset ke Supabase.");
    try {
      const nama = $("naNama").value.trim();
      const kode = $("naKode").value.trim();
      const ruang = $("naRuang").value;
      const { error } = await state.sb.from("pengajuan").insert({
        jenis: "Aset Baru",
        kode_inventaris: kode,
        nama_aset: nama,
        kode_ruangan_tujuan: ruang,
        kondisi_aktual: $("naKondisi").value,
        detail_json: {
          tahun: $("naTahun").value,
          pengguna: $("naUser").value.trim(),
          deskripsi: $("naDesc").value.trim()
        },
        catatan: $("naDesc").value.trim(),
        diajukan_oleh_id: state.user.id,
        diajukan_oleh_nama: state.user.nama
      });
      if (error) throw error;

      state.sb.functions.invoke("simetri-email-notify", {
        body: { tipe: "pengajuan_baru", jenis: "Aset Baru", kode_inventaris: kode || "-", nama_aset: nama, kode_ruangan: ruang, catatan: $("naDesc").value.trim() }
      }).catch(() => {});

      closeModal();
      toast("Aset baru diajukan", "Menunggu persetujuan Supervisor.", "ok");
      await loadIssues();
      await loadSummary();
    } catch (err) {
      toast("Gagal mendaftarkan aset", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function validateIssue(id, decision) {
    setLoading(true, "Memvalidasi pengajuan", "Memperbarui status dan data master.");
    try {
      const { error } = await state.sb.rpc("validasi_pengajuan_simetri", {
        p_pengajuan_id: id,
        p_status: decision,
        p_catatan_validator: "Divalidasi via SIMETRI v1"
      });
      if (error) throw error;
      toast("Validasi tersimpan", "Status pengajuan: " + decision, "ok");
      await Promise.allSettled([loadIssues(), loadSummary(), loadRooms()]);
    } catch (err) {
      toast("Validasi gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openMediaAssetModal(kodeInv) {
    setLoading(true, "Memuat galeri privat", "Membuat Signed URL dari Supabase Storage.");
    try {
      const { data: list, error } = await state.sb
        .from("media_aset")
        .select("*")
        .eq("kode_inventaris", kodeInv)
        .order("dibuat_pada", { ascending: false });
      if (error) throw error;

      const items = await Promise.all((list || []).map(async (m) => {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrl(m.storage_path, 3600);
        return { ...m, signedUrl: signed ? signed.signedUrl : "" };
      }));

      const gridHtml = items.length
        ? '<div class="media-grid">' + items.map((m) =>
            '<div class="media-card">' +
              (m.signedUrl ? '<img src="' + esc(m.signedUrl) + '" alt="Foto aset ' + esc(kodeInv) + '">' : '<div style="height:120px;background:var(--surface-subtle)"></div>') +
              '<p style="margin:6px 0;font-size:12px"><strong>' + esc(m.kategori) + '</strong><br>' + esc(m.keterangan || "-") + '</p>' +
              (m.foto_utama
                ? '<span class="badge badge-ok">Foto Utama</span>'
                : '<button type="button" class="btn btn-outline btn-sm btn-block" data-action="set-main-photo" data-id="' + esc(m.id) + '" data-code="' + esc(kodeInv) + '">Jadikan Utama</button>') +
            '</div>'
          ).join("") + '</div>'
        : '<div class="empty-state"><p>Belum ada foto untuk aset ini.</p></div>';

      openModal(
        "Galeri Media Aset",
        "Kode Inventaris: " + kodeInv,
        '<form id="uploadMediaForm" data-code="' + esc(kodeInv) + '" style="margin-bottom:16px;padding:14px;border:1px dashed var(--border-strong);border-radius:12px">' +
          '<div class="form-grid">' +
            '<div class="field"><label for="mediaFileInput">Ambil / Pilih Foto (JPEG/PNG/WebP)</label><input id="mediaFileInput" class="control" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" required></div>' +
            '<div class="field"><label for="mediaKategori">Kategori</label><select id="mediaKategori" class="control"><option>Foto Utama</option><option>Label Barcode</option><option>Kondisi Fisik</option><option>Kerusakan</option></select></div>' +
            '<div class="field span2"><label for="mediaKet">Keterangan</label><input id="mediaKet" class="control" placeholder="Contoh: Tampak depan unit"></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary btn-sm">Kompres &amp; Unggah Foto</button>' +
        '</form>' + gridHtml,
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>',
        true
      );
    } catch (err) {
      toast("Gagal memuat media", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function compressImage(file, maxDim, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (Math.max(w, h) > maxDim) {
            if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob((blob) => {
            if (!blob) return reject(new Error("Kompresi gagal."));
            resolve({ blob, width: w, height: h, sizeKb: Math.round(blob.size / 1024) });
          }, "image/jpeg", quality);
        };
        img.onerror = () => reject(new Error("Gambar tidak dapat dibaca."));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error("File gagal dibaca."));
      reader.readAsDataURL(file);
    });
  }

  async function handleUploadMediaSubmit(e) {
    e.preventDefault();
    const kodeInv = e.target.getAttribute("data-code");
    const file = $("mediaFileInput").files[0];
    if (!file) return;

    setLoading(true, "Mengompresi & mengunggah", "Menyimpan foto ke Storage privat Supabase.");
    try {
      const compressed = await compressImage(file, 1400, 0.78);
      const safeKode = kodeInv.replace(/[^a-zA-Z0-9-]/g, "");
      const path = safeKode + "/" + Date.now() + "-" + makeUuid().slice(0, 6) + ".jpg";

      const { error: upErr } = await state.sb.storage
        .from("media-aset")
        .upload(path, compressed.blob, { contentType: "image/jpeg", upsert: false });
      if (upErr) throw upErr;

      const { data: aset } = await state.sb.from("aset").select("id").eq("kode_inventaris", kodeInv).maybeSingle();
      const { data: inserted, error: dbErr } = await state.sb
        .from("media_aset")
        .insert({
          aset_id: aset ? aset.id : null,
          kode_inventaris: kodeInv,
          storage_path: path,
          kategori: $("mediaKategori").value,
          keterangan: $("mediaKet").value.trim(),
          ukuran_kb: compressed.sizeKb,
          lebar: compressed.width,
          tinggi: compressed.height,
          foto_utama: $("mediaKategori").value === "Foto Utama",
          diunggah_oleh_id: state.user.id,
          diunggah_oleh_nama: state.user.nama
        })
        .select()
        .single();
      if (dbErr) throw dbErr;

      if ($("mediaKategori").value === "Foto Utama" && inserted) {
        await state.sb.rpc("tetapkan_foto_utama", { p_media_id: inserted.id });
      }

      toast("Foto tersimpan", compressed.sizeKb + " KB berhasil diunggah.", "ok");
      await loadSummary();
      await openMediaAssetModal(kodeInv);
    } catch (err) {
      toast("Upload gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openDbrRoom(kodeRuangan) {
    setLoading(true, "Menyusun DBR A4", "Mengambil daftar aset terbaru ruangan.");
    try {
      state.dbrActiveRoom = kodeRuangan;
      state.dbrAssets = await loadRoomAssets(kodeRuangan);
      if (state.page !== "dbr") route("dbr");
      else render();
    } catch (err) {
      toast("Gagal memuat DBR", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function printDbrDocument(kodeRuangan) {
    const room = state.rooms.find((r) => r.kode === kodeRuangan) || { kode: kodeRuangan, nama: kodeRuangan, id: null };
    const assets = state.dbrAssets || [];
    const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
    const pct = assets.length ? Math.round((done / assets.length) * 100) : 0;
    const nomorDbr = "DBR-" + room.kode + "-" + Date.now().toString().slice(-6);

    // Catat ke tabel dokumen_dbr jika reviewer
    if (state.user.peran === "super_admin" || state.user.peran === "supervisor") {
      await state.sb.from("dokumen_dbr").insert({
        nomor_dbr: nomorDbr,
        ruangan_id: room.id || null,
        kode_ruangan: room.kode,
        nama_ruangan: room.nama,
        jenis: pct >= 100 ? "FINAL" : "DRAFT",
        total_aset: assets.length,
        aset_terverifikasi: done,
        persentase: pct,
        kode_verifikasi_qr: makeUuid(),
        dibuat_oleh_id: state.user.id,
        dibuat_oleh_nama: state.user.nama
      }).catch(() => {});
    }

    $("printArea").innerHTML = buildDbrPaperHtml(room, assets, nomorDbr, pct);
    window.print();
  }

  async function exportAssetsCsv() {
    setLoading(true, "Menyiapkan CSV", "Mengunduh master aset dengan proteksi anti-formula.");
    try {
      const { data, error } = await state.sb
        .from("aset")
        .select("kode_inventaris, nomor_aset, nama_aset, kategori, merek, kode_ruangan, nama_ruangan, tahun_perolehan, kondisi, pengguna_aset, status_opname, waktu_scan_terakhir, petugas_scan_terakhir")
        .eq("status_data", "aktif")
        .order("kode_ruangan", { ascending: true })
        .limit(5000);
      if (error) throw error;

      const headers = ["Kode Inventaris", "Nomor Aset", "Nama Aset", "Kategori", "Merek", "Kode Ruangan", "Nama Ruangan", "Tahun", "Kondisi", "Pengguna", "Status Opname", "Waktu Scan", "Petugas Scan"];
      const lines = [headers.map(csvCell).join(",")];
      (data || []).forEach((r) => {
        lines.push([
          r.kode_inventaris, r.nomor_aset, r.nama_aset, r.kategori, r.merek,
          r.kode_ruangan, r.nama_ruangan, r.tahun_perolehan, r.kondisi,
          r.pengguna_aset, r.status_opname, r.waktu_scan_terakhir, r.petugas_scan_terakhir
        ].map(csvCell).join(","));
      });

      const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Master Aset SIMETRI " + new Date().toISOString().slice(0, 10) + ".csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Ekspor selesai", (data || []).length + " baris aset diunduh.", "ok");
    } catch (err) {
      toast("Ekspor gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // 9. EVENT DELEGATION TUNGGAL (ZERO INLINE ONCLICK, CSP AMAN)
  // --------------------------------------------------------------------------
  function bindGlobalEvents() {
    window.addEventListener("online", () => { updateOfflineBadge(); syncOfflineQueue(false); });
    window.addEventListener("offline", updateOfflineBadge);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    const loginForm = $("loginForm");
    if (loginForm) loginForm.addEventListener("submit", handleLoginSubmit);

    document.addEventListener("submit", (e) => {
      const id = e.target.id;
      if (id === "registerForm") handleRegisterSubmit(e);
      else if (id === "forgotForm") handleForgotSubmit(e);
      else if (id === "recoveryForm") handleRecoverySubmit(e);
      else if (id === "manualScanForm") {
        e.preventDefault();
        const val = $("manualBarcodeInput").value.trim();
        closeModal();
        if (val) handleDecodedBarcode(val, "Manual");
      }
      else if (id === "globalSearchForm") handleGlobalSearchSubmit(e);
      else if (id === "issueForm") handleIssueSubmit(e);
      else if (id === "newAssetForm") handleNewAssetSubmit(e);
      else if (id === "uploadMediaForm") handleUploadMediaSubmit(e);
      else if (id === "editProfileForm") handleEditProfileSubmit(e);
      else if (id === "changePassForm") handleChangePassSubmit(e);
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "roomSearchInput") {
        state.roomQuery = e.target.value;
        render();
        const el = $("roomSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "roomStatusSelect") {
        state.roomStatusFilter = e.target.value;
        render();
      }
    });

    document.addEventListener("click", async (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.getAttribute("data-action");

      if (action === "modal-backdrop") {
        if (e.target === target) closeModal();
        return;
      }
      if (action === "close-modal") return closeModal();
      if (action === "close-floating") { $("floatingRoot").innerHTML = ""; return; }
      if (action === "open-register") return openRegisterModal();
      if (action === "open-forgot") return openForgotModal();
      if (action === "logout") return handleLogout();
      if (action === "toggle-password") {
        const inp = $("loginPassword");
        const eyeOpen = $("eyeIconOpen");
        const eyeClosed = $("eyeIconClosed");
        const btn = $("togglePwdBtn");
        if (inp) {
          const show = inp.type === "password";
          inp.type = show ? "text" : "password";
          if (eyeOpen) eyeOpen.classList.toggle("hidden", show);
          if (eyeClosed) eyeClosed.classList.toggle("hidden", !show);
          if (btn) btn.setAttribute("aria-pressed", show ? "true" : "false");
        }
        return;
      }
      if (action === "open-quick-dock") return openQuickDockModal();
      if (action === "quick-dock-scan") { closeModal(); return route("scan"); }
      if (action === "quick-dock-rooms") { closeModal(); return route("rooms"); }
      if (action === "quick-dock-issue") { closeModal(); return openIssueModal(""); }
      if (action === "quick-dock-new-asset") { closeModal(); return openNewAssetModal("", ""); }
      if (action === "route") return route(target.getAttribute("data-page"));
      if (action === "refresh") {
        setLoading(true, "Memperbarui data", "Mengambil kondisi terbaru dari Supabase.");
        await loadInitialData();
        if (state.page === "activity") await loadIssues();
        if (state.page === "users") await loadUsersList();
        if (state.page === "admin") await loadAuditLogs();
        setLoading(false);
        toast("Data diperbarui", "Sinkron dengan database terbaru.", "ok");
        return;
      }
      if (action === "global-search") return openGlobalSearchModal();
      if (action === "open-room") return openRoomAssetsModal(target.getAttribute("data-code"));
      if (action === "start-scan-room") return startRoomScan(target.getAttribute("data-code"));
      if (action === "toggle-camera") return toggleCamera();
      if (action === "switch-camera") return switchCamera();
      if (action === "toggle-torch") return toggleTorch();
      if (action === "open-manual-scan") return openManualScanModal();
      if (action === "sync-offline") return syncOfflineQueue(true);
      if (action === "pause-session") return updateSessionStatus("dijeda");
      if (action === "finish-session") return updateSessionStatus("selesai");
      if (action === "set-scan-filter") {
        state.scanFilter = target.getAttribute("data-filter") || "all";
        render();
        return;
      }
      if (action === "open-issue-form") return openIssueModal(target.getAttribute("data-code"));
      if (action === "open-new-asset") return openNewAssetModal(target.getAttribute("data-room"), target.getAttribute("data-code"));
      if (action === "validate-issue") return validateIssue(target.getAttribute("data-id"), target.getAttribute("data-decision"));
      if (action === "open-media-asset") return openMediaAssetModal(target.getAttribute("data-code"));
      if (action === "set-main-photo") {
        const id = target.getAttribute("data-id");
        const code = target.getAttribute("data-code");
        const { error } = await state.sb.rpc("tetapkan_foto_utama", { p_media_id: id });
        if (error) toast("Gagal", error.message, "danger");
        else { toast("Foto utama diperbarui", "", "ok"); openMediaAssetModal(code); }
        return;
      }
      if (action === "open-dbr-room") return openDbrRoom(target.getAttribute("data-code"));
      if (action === "close-dbr-preview") { state.dbrActiveRoom = ""; render(); return; }
      if (action === "print-dbr") return printDbrDocument(target.getAttribute("data-code"));
      if (action === "export-csv") return exportAssetsCsv();
      if (action === "set-user-status") {
        const uid = target.getAttribute("data-id");
        const st = target.getAttribute("data-status");
        const { error } = await state.sb.from("pengguna").update({ status: st }).eq("id", uid);
        if (error) toast("Gagal mengubah status", error.message, "danger");
        else { toast("Status diperbarui", "Pengguna kini berstatus " + st, "ok"); loadUsersList(); }
        return;
      }
      if (action === "run-diagnostic") {
        const { data, error } = await state.sb.rpc("ringkasan_beranda_simetri");
        openModal(
          "Hasil Diagnostik Supabase",
          "Pemeriksaan koneksi Auth, RLS, dan RPC",
          error
            ? '<p style="color:var(--danger)">Terjadi kendala: ' + esc(error.message) + '</p>'
            : '<p style="color:var(--ok)"><strong>Koneksi sehat.</strong> Auth JWT aktif, RLS berjalan normal, total aset terbaca: <strong>' + Number(data.total_aset || 0) + '</strong>.</p>',
          '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
        );
        return;
      }
      if (action === "open-edit-profile") {
        const u = state.user;
        openModal(
          "Edit Profil",
          "Perbarui identitas pegawai Anda.",
          '<form id="editProfileForm">' +
            '<div class="form-grid">' +
              '<div class="field"><label for="epNama">Nama</label><input id="epNama" class="control" value="' + esc(u.nama) + '" required></div>' +
              '<div class="field"><label for="epNip">NIP</label><input id="epNip" class="control" value="' + esc(u.nip || "") + '"></div>' +
              '<div class="field"><label for="epJab">Jabatan</label><input id="epJab" class="control" value="' + esc(u.jabatan || "") + '"></div>' +
              '<div class="field"><label for="epHp">Nomor HP</label><input id="epHp" class="control" value="' + esc(u.nomor_hp || "") + '"></div>' +
            '</div>' +
            '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
            '<button type="submit" class="btn btn-primary">Simpan</button></div>' +
          '</form>'
        );
        return;
      }
      if (action === "open-change-password") {
        openModal(
          "Ubah Kata Sandi",
          "Minimal 8 karakter.",
          '<form id="changePassForm">' +
            '<div class="field"><label for="cpNew1">Kata Sandi Baru</label><input id="cpNew1" class="control" type="password" minlength="8" required></div>' +
            '<div class="field"><label for="cpNew2">Konfirmasi Kata Sandi</label><input id="cpNew2" class="control" type="password" minlength="8" required></div>' +
            '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
            '<button type="submit" class="btn btn-primary">Perbarui Sandi</button></div>' +
          '</form>'
        );
      }
    });
  }

  async function handleEditProfileSubmit(e) {
    e.preventDefault();
    setLoading(true, "Menyimpan profil", "Memperbarui data pengguna.");
    try {
      const updates = {
        nama: $("epNama").value.trim(),
        nip: $("epNip").value.trim(),
        jabatan: $("epJab").value.trim(),
        nomor_hp: $("epHp").value.trim()
      };
      const { data, error } = await state.sb
        .from("pengguna")
        .update(updates)
        .eq("id", state.user.id)
        .select()
        .single();
      if (error) throw error;
      state.user = data;
      $("sideName").textContent = data.nama;
      $("topAvatar").textContent = initials(data.nama);
      closeModal();
      render();
      toast("Profil diperbarui", "", "ok");
    } catch (err) {
      toast("Gagal menyimpan profil", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleChangePassSubmit(e) {
    e.preventDefault();
    const p1 = $("cpNew1").value;
    const p2 = $("cpNew2").value;
    if (p1 !== p2) return toast("Sandi tidak cocok", "Ulangi kata sandi yang sama.", "warn");
    setLoading(true, "Mengubah sandi", "Memperbarui kredensial Supabase Auth.");
    try {
      const { error } = await state.sb.auth.updateUser({ password: p1 });
      if (error) throw error;
      closeModal();
      toast("Sandi diperbarui", "Gunakan kata sandi baru pada login berikutnya.", "ok");
    } catch (err) {
      toast("Gagal ubah sandi", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
