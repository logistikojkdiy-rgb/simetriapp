/**
 * ============================================================================
 * SIMETRI v1.1.0 - NATIVE MOBILE PWA ENGINE (SUPABASE + GITHUB PAGES)
 * ============================================================================
 */
(function () {
  "use strict";

  const DEFAULT_CONFIG = {
    SUPABASE_URL: "https://yolxkldylhxjzvttmaur.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvbHhrbGR5bGh4anp2dHRtYXVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNTQ5MDksImV4cCI6MjExMjczMDkwOX0.f900o9bDz3JpL7QzF_AzODQMTuIcjK9U1eHQSnzJsv0",
    APP_VERSION: "1.1.0",
    ORG_NAME: "Kantor OJK Daerah Istimewa Yogyakarta",
    OFFLINE_QUEUE_KEY: "simetri_v1_offline_queue"
  };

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
    search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    meep: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    logbook: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h8"/></svg>',
    bell: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  };

  const ROLE_LABELS = {
    super_admin: "Super Admin",
    supervisor: "Supervisor",
    petugas: "Petugas Lapangan",
    teknisi_meep: "Teknisi MEEP",
    viewer: "Viewer"
  };

  const ACCESS = {
    super_admin: ["home", "rooms", "scan", "meep", "logbook", "activity", "media", "dbr", "catalog", "monitor", "users", "admin", "profile"],
    supervisor: ["home", "rooms", "scan", "meep", "logbook", "activity", "media", "dbr", "catalog", "monitor", "users", "admin", "profile"],
    petugas: ["home", "rooms", "scan", "meep", "logbook", "activity", "media", "catalog", "profile"],
    teknisi_meep: ["home", "meep", "scan", "logbook", "activity", "profile"],
    viewer: ["home", "rooms", "meep", "dbr", "catalog", "monitor", "profile"]
  };

  const MENU_ITEMS = [
    ["home", "Beranda", "home"],
    ["scan", "Scan Aset", "scan"],
    ["meep", "Ceklis & Logbook", "meep"],
    ["rooms", "Ruangan", "rooms"],
    ["dbr", "DBR A4", "dbr"],
    ["catalog", "Katalog Aset", "catalog"],
    ["activity", "Aktivitas", "activity"],
    ["users", "Pengguna", "users"],
    ["admin", "Administrasi", "admin"],
    ["profile", "Profil", "profile"]
  ];

  const MEEP_PROGRAMS_17 = [
    "Perawatan AC",
    "Perawatan Fire Alarm",
    "Perawatan Pompa Plumbing",
    "Perawatan Fire Fighting Hydrant",
    "Perawatan CCTV Gedung",
    "Perawatan Sound System",
    "Perawatan Filter GWT",
    "Perawatan GWT I",
    "Perawatan GWT II",
    "Perawatan Rooftank",
    "Perawatan Exhaust Fan",
    "Cek Perangkat Bale Agung",
    "Perawatan Gate System dan Access System",
    "Perawatan Perangkat Kolam",
    "Perawatan Tanki Solar",
    "Perawatan Pressurized Fan",
    "Pengecekan Perangkat Toilet"
  ];

  const PAGE_META = {
    home: ["Beranda", "Ringkasan aset & opname"],
    rooms: ["Ruangan", "Daftar ruangan & DBR"],
    scan: ["Scan Aset", "Pemindaian QR & barcode"],
    meep: ["Ceklis & Logbook", "Formulir MEEP, laporan kerja & arsip PDF"],
    logbook: ["Logbook Sistem", "Jejak aktivitas pegawai"],
    activity: ["Aktivitas", "Sinkronisasi & pengajuan"],
    media: ["Media Aset", "Kelengkapan foto inventaris"],
    dbr: ["DBR A4", "Daftar Barang Ruangan & cetak massal"],
    catalog: ["Katalog Aset", "Daftar & foto inventaris"],
    monitor: ["Monitoring", "Progres pemeriksaan tiap ruangan"],
    users: ["Pengguna", "Aktivasi akun & hak akses"],
    admin: ["Administrasi", "Periode opname, audit & backup"],
    profile: ["Profil", "Akun & kartu petugas"]
  };

  const state = {
    sb: null,
    session: null,
    user: null,
    page: "home",
    summary: null,
    rooms: [],
    roomsLimit: 15,
    monitorLimit: 15,
    dbrLimit: 15,
    activeSession: null,
    scanMode: "bebas",
    roomAssets: {},
    scanFilter: "all",
    recentScans: [],
    issues: [],
    missingPhotoAssets: [],
    catalogSummary: null,
    catalogAssets: [],
    catalogThumbs: {},
    catalogQuery: "",
    catalogCategory: "",
    catalogRoom: "",
    catalogCondition: "",
    catalogPhotoFilter: "",
    catalogLimit: 24,
    realtimeChannel: null,
    realtimeConnected: false,
    realtimeTimer: null,
    meepTab: "ceklist",
    meepSubCheck: "perangkat",
    meepCategories: [],
    meepPoints: [],
    meepSelectedCategory: "AC_SPLIT",
    meepSelectedPoint: null,
    meepShift: "08.00",
    meepStatusChoice: "B",
    meepSummary: null,
    meepInspections: [],
    meepRencana: [],
    arsipPdfList: [],
    meepPlanMonth: new Date().getMonth() + 1,
    roomViewMode: "table",
    meepRecapViewMode: "table",
    meepTitikViewMode: "table",
    meepCatViewMode: "table",
    meepTitikQuery: "",
    meepTitikFilterCat: "",
    meepTitikFilterLantai: "",
    meepTitikFilterStatus: "",
    meepTitikSort: "lantai_asc",
    lastAkumOpts: null,
    meepPhotoStaging: [],
    meepParamPhotoStaging: {},
    meepBnrpValues: {},
    emDraftPhotos: [],
    emParamPhotos: {},
    emRemovedPaths: [],
    laporanList: [],
    laporanStatusFilter: "",
    laporanViewMode: "table",
    collapseOpen: {},
    lkDraftPhotos: [],
    lkRemovedPaths: [],
    lkDraftBiaya: [],
    lkEditId: null,
    meepFilterPreset: "bulan",
    meepFilterFrom: "",
    meepFilterTo: "",
    meepFilterStatus: "",
    meepFilterCat: "",
    logbookList: [],
    logbookQuery: "",
    logbookCategory: "",
    logbookFilterPreset: "semua",
    logbookFilterFrom: "",
    logbookFilterTo: "",
    profilePhotoUrl: "",
    deferredInstallPrompt: null,
    swWaiting: null,
    importBatches: [],
    importDraft: null,
    importBackupReady: false,
    importBackupPath: "",
    importMode: "merge",
    importResetOpname: false,
    mediaStaging: [],
    sideMenuQuery: "",
    notifications: [],
    unreadNotifCount: 0,
    usersList: [],
    userQuery: "",
    auditLogs: [],
    auditQuery: "",
    activePeriod: null,
    dbrActiveRoom: "",
    dbrAssets: [],
    dbrFullZoom: false,
    dbrSigners: null,
    dbrBatchSelected: [],
    roomQuery: "",
    roomStatusFilter: "",
    dbrQuery: "",
    monitorQuery: "",
    monitorStatusFilter: ""
  };

  const scanner = {
    instance: null,
    active: false,
    facingMode: "environment",
    cameras: [],
    cameraIdx: 0,
    zoom: 1,
    maxZoom: 1,
    hasZoom: false,
    torchOn: false,
    lastCode: "",
    lastAt: 0,
    lastAnyAt: 0,
    pausedForModal: false,
    busy: false
  };

  const $ = (id) => document.getElementById(id);

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanLabel(val) {
    const raw = String(val ?? "").replace(/_/g, " ").replace(/\s+/g, " ").trim();
    if (!raw) return "-";
    return raw.split(" ").map((w) => (w.length <= 3 && w === w.toUpperCase()) ? w : (w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())).join(" ");
  }

  function sortChronoAsc(list, primaryKey, fallbackKey) {
    return (Array.isArray(list) ? list.slice() : []).sort((a, b) => {
      const ta = new Date((a && (a[primaryKey] || (fallbackKey && a[fallbackKey]))) || 0).getTime();
      const tb = new Date((b && (b[primaryKey] || (fallbackKey && b[fallbackKey]))) || 0).getTime();
      return (isNaN(ta) ? 0 : ta) - (isNaN(tb) ? 0 : tb);
    });
  }

  function floorRank(raw) {
    const s = String(raw || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!s || s === "-") return 999;
    const bNum = s.match(/(?:basement|bsm|lt\.?\s*b|lantai\s*b|\bb)\s*([0-9]+)/i);
    if (bNum) return -10 * Number(bNum[1]);
    if (s.includes("semi basement") || s === "sb") return -2;
    if (s.includes("basement") || s === "bsm") return -5;
    if (s.includes("ground") || s === "gf" || s.includes("dasar")) return 0;
    if (s.includes("rooftop") || s.includes("atap") || s.includes("dak") || s.includes("roof")) return 900;
    if (s.includes("mezzanine") || s === "mz") return 15;
    const lNum = s.match(/(?:lt\.?|lantai)\s*([0-9]+)/i) || s.match(/^([0-9]+)$/);
    if (lNum) return Number(lNum[1]) * 10;
    if (s.includes("luar") || s.includes("halaman") || s.includes("parkir") || s.includes("pos")) return 950;
    return 800;
  }

  function actionIconBtn(kind, attrs, label) {
    const icons = {
      edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      off: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
      on: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
      ok: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
      revisi: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
      cancel: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
      download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      review: '<svg viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
      assets: '<svg viewBox="0 0 24 24"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      scan: '<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg>',
      dbr: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>',
      refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
      print: '<svg viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
      del: '<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
    };
    const tone = kind === "del"
      ? " tone-danger"
      : (kind === "off" || kind === "revisi" || kind === "cancel")
        ? " tone-warn"
        : (kind === "on" || kind === "ok")
          ? " tone-ok"
          : (kind === "download" || kind === "scan" || kind === "print")
            ? " tone-primary"
            : (kind === "review" || kind === "dbr")
              ? " tone-info"
              : "";
    return '<button type="button" class="btn-icon-mini' + tone + '" ' + attrs + '>' + (icons[kind] || "") + '<span>' + esc(label) + '</span></button>';
  }

  function csvCell(val) {
    let s = String(val ?? "").replace(/\r?\n/g, " ").trim();
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function toLocalIso(d) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(d ? new Date(d) : new Date());
    } catch (_) {
      const now = d ? new Date(d) : new Date();
      return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    }
  }

  function toLocalDateTimeInput(d) {
    try {
      const dt = d ? new Date(d) : new Date();
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(dt);
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      const hh = map.hour === "24" ? "00" : map.hour;
      return map.year + "-" + map.month + "-" + map.day + "T" + hh + ":" + map.minute;
    } catch (_) {
      const now = d ? new Date(d) : new Date();
      return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") +
        "T" + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    }
  }

  function parseLocalDateTimeWib(val) {
    const s = String(val || "").trim();
    if (!s) return null;
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) return s + ":00+07:00";
    return s;
  }

  function isBackdateTime(val) {
    const iso = parseLocalDateTimeWib(val);
    if (!iso) return false;
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return false;
    return (Date.now() - ms) > (15 * 60 * 1000);
  }

  function wibGreeting() {
    let hour = new Date().getHours();
    try {
      hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", hour: "numeric", hour12: false }).format(new Date())) % 24;
    } catch (_) {}
    if (hour >= 4 && hour < 11) return "Selamat Pagi";
    if (hour >= 11 && hour < 15) return "Selamat Siang";
    if (hour >= 15 && hour < 18) return "Selamat Sore";
    return "Selamat Malam";
  }

  function simiMascot3dSvg() {
    return (
      '<svg class="simi-mascot-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="simiHead3d" cx="38%" cy="30%" r="70%">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="55%" stop-color="#f4f4f5"/>' +
            '<stop offset="100%" stop-color="#d4d4d8"/>' +
          '</radialGradient>' +
          '<radialGradient id="simiBody3d" cx="35%" cy="28%" r="75%">' +
            '<stop offset="0%" stop-color="#b91c34"/>' +
            '<stop offset="60%" stop-color="#7d1022"/>' +
            '<stop offset="100%" stop-color="#450712"/>' +
          '</radialGradient>' +
          '<linearGradient id="simiVisor3d" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#27272a"/>' +
            '<stop offset="100%" stop-color="#09090b"/>' +
          '</linearGradient>' +
          '<radialGradient id="simiBall3d" cx="35%" cy="30%" r="70%">' +
            '<stop offset="0%" stop-color="#fecaca"/>' +
            '<stop offset="50%" stop-color="#dc2626"/>' +
            '<stop offset="100%" stop-color="#7f1d1d"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<ellipse cx="56" cy="112" rx="30" ry="5" fill="rgba(24,24,27,0.12)"/>' +
        '<path d="M56 18 L56 8" stroke="#7d1022" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="56" cy="7" r="5" fill="url(#simiBall3d)"/>' +
        '<rect x="33" y="68" width="46" height="36" rx="18" fill="url(#simiBody3d)"/>' +
        '<ellipse cx="47" cy="78" rx="9" ry="4" fill="rgba(255,255,255,0.18)"/>' +
        '<circle cx="56" cy="87" r="7" fill="#ffffff" opacity="0.92"/>' +
        '<path d="M52 87 l3 3 5-5" fill="none" stroke="#7d1022" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="19" y="72" width="12" height="22" rx="6" fill="url(#simiHead3d)" stroke="#d4d4d8" stroke-width="1"/>' +
        '<g class="simi-arm-wave">' +
          '<path d="M80 76 Q96 64 102 45" fill="none" stroke="url(#simiHead3d)" stroke-width="11" stroke-linecap="round"/>' +
          '<circle cx="103" cy="42" r="8.5" fill="url(#simiHead3d)" stroke="#d4d4d8" stroke-width="1"/>' +
          '<ellipse cx="101" cy="40" rx="3" ry="2" fill="#ffffff" opacity="0.8"/>' +
        '</g>' +
        '<rect x="24" y="18" width="64" height="54" rx="24" fill="url(#simiHead3d)" stroke="#e4e4d7" stroke-width="1.2"/>' +
        '<ellipse cx="44" cy="24" rx="16" ry="5" fill="#ffffff" opacity="0.85"/>' +
        '<rect x="32" y="30" width="48" height="28" rx="13" fill="url(#simiVisor3d)"/>' +
        '<path d="M36 34 Q52 31 68 35" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse class="simi-eye-blink" cx="46" cy="44" rx="4.2" ry="5.4" fill="#38bdf8"/>' +
        '<ellipse class="simi-eye-blink" cx="66" cy="44" rx="4.2" ry="5.4" fill="#38bdf8"/>' +
        '<circle cx="44.5" cy="42" r="1.4" fill="#ffffff"/>' +
        '<circle cx="64.5" cy="42" r="1.4" fill="#ffffff"/>' +
        '<path d="M51 51 Q56 55 61 51" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function renderGreetingBanner(subtitle) {
    const nama = (state.user && state.user.nama) ? state.user.nama : "Pengguna";
    const sapaan = wibGreeting();
    return (
      '<div class="simi-greet-card">' +
        '<div class="simi-greet-copy">' +
          '<div class="simi-greet-eyebrow">SIMETRI · Kantor OJK DIY</div>' +
          '<h2 class="simi-greet-title">Haloo ' + esc(sapaan) + ', ' + esc(nama) + '!</h2>' +
          '<p class="simi-greet-sub">' + esc(subtitle || "Selamat bertugas. Semua data tersimpan rapi dan terverifikasi.") + '</p>' +
        '</div>' +
        '<div class="simi-mascot-wrap">' + simiMascot3dSvg() + '</div>' +
      '</div>'
    );
  }

  function isManagerRole() {
    return Boolean(state.user && (state.user.peran === "super_admin" || state.user.peran === "supervisor"));
  }

  async function resolveSignedMap(rawPaths) {
    const map = {};
    const toSign = [];
    const seen = new Set();
    (rawPaths || []).forEach((item) => {
      const raw = typeof item === "string" ? item : (item && (item.storage_path || item.path || item.url) || "");
      const clean = String(raw || "").trim();
      if (!clean) return;
      if (/^https?:\/\//i.test(clean) || clean.startsWith("data:")) {
        map[clean] = clean;
        return;
      }
      const norm = clean.replace(/^\/+/, "");
      if (!seen.has(norm)) {
        seen.add(norm);
        toSign.push(norm);
      }
    });
    if (!toSign.length) return map;
    for (let i = 0; i < toSign.length; i += 25) {
      const chunk = toSign.slice(i, i + 25);
      try {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrls(chunk, 3600);
        if (Array.isArray(signed)) {
          signed.forEach((s, idx) => {
            const url = s && s.signedUrl ? s.signedUrl : "";
            if (url) {
              if (s.path) map[s.path] = url;
              if (chunk[idx]) map[chunk[idx]] = url;
            }
          });
        }
      } catch (_) {}
    }
    for (const p of toSign) {
      if (!map[p]) {
        try {
          const { data } = await state.sb.storage.from("media-aset").createSignedUrl(p, 3600);
          if (data && data.signedUrl) map[p] = data.signedUrl;
        } catch (_) {}
      }
    }
    return map;
  }

  async function waitAndPrint(html) {
    const area = $("printArea");
    if (!area) return;
    area.innerHTML = html;
    const imgs = Array.from(area.querySelectorAll("img"));
    if (imgs.length) {
      await Promise.race([
        Promise.all(imgs.map((img) => new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) return resolve();
          const done = () => { img.removeEventListener("load", done); img.removeEventListener("error", done); resolve(); };
          img.addEventListener("load", done);
          img.addEventListener("error", done);
        }))),
        new Promise((resolve) => setTimeout(resolve, 6000))
      ]);
    }
    window.print();
  }

  function makeUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "sim-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
  }

  function localDateWib(dateInput) {
    const d = dateInput ? new Date(dateInput) : new Date();
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    }) + " WIB";
  }

  function initials(name) {
    return String(name || "U").trim().split(/\s+/).slice(0, 2).map((s) => s.charAt(0).toUpperCase()).join("") || "U";
  }

  function setLoading(show, title, text) {
    const el = $("loader");
    if (!el) return;
    el.classList.toggle("hidden", !show);
    if (show) {
      $("loadTitle").textContent = title || "Memproses";
      $("loadText").textContent = text || "Mohon tunggu.";
    }
  }

  function toast(title, message, tone) {
    const root = $("toasts");
    if (!root) return;
    while (root.children.length >= 1) root.firstChild.remove();
    const item = document.createElement("div");
    item.className = "toast" + (tone ? " " + tone : "");
    const svgIcon = tone === "ok"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>'
      : tone === "danger"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
      : tone === "warn"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5M12 16h.01"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16v-4M12 8h.01"/></svg>';
    item.innerHTML =
      '<div class="hud-icon">' + svgIcon + '</div>' +
      '<strong>' + esc(title) + '</strong>' +
      (message ? '<p>' + esc(message) + '</p>' : '');
    item.addEventListener("click", () => item.remove());
    root.appendChild(item);
    setTimeout(() => { if (item.parentNode) item.remove(); }, 2500);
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
            '<button type="button" class="close-btn" data-action="close-modal" aria-label="Tutup">&times;</button>' +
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
    if (navigator.vibrate) navigator.vibrate(ok ? [40, 25, 40] : [140]);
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

  function initSupabaseClient() {
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      toast("Koneksi terganggu", "Gagal memuat modul database.", "danger");
      return false;
    }
    state.sb = window.supabase.createClient(DEFAULT_CONFIG.SUPABASE_URL, DEFAULT_CONFIG.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return true;
  }

  function showAppUpdatePrompt(worker) {
    if (!worker) return;
    state.swWaiting = worker;
    openModal(
      "Pembaruan Aplikasi Tersedia",
      "Ada pembaruan app SIMETRI, mohon muat ulang.",
      '<p style="margin:0;font-size:13px;color:var(--ink-muted)">Versi terbaru aplikasi SIMETRI siap digunakan. Ketuk tombol di bawah untuk memperbarui sekarang.</p>',
      '<button type="button" class="btn btn-soft" data-action="close-modal">Nanti</button>' +
      '<button type="button" class="btn btn-primary" data-action="apply-sw-update">Muat Ulang Sekarang</button>'
    );
  }

  function applyAppUpdate() {
    if (state.swWaiting) {
      setLoading(true, "Memperbarui Aplikasi", "Memuat versi terbaru...");
      state.swWaiting.postMessage({ type: "SKIP_WAITING" });
    } else {
      window.location.reload();
    }
  }

  async function triggerInstallPwa() {
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      const res = await state.deferredInstallPrompt.userChoice.catch(() => null);
      if (res && res.outcome === "accepted") {
        state.deferredInstallPrompt = null;
        render(false);
        toast("Aplikasi terpasang", "SIMETRI siap dibuka dari layar utama.", "ok");
      }
      return;
    }
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    openModal(
      "Install Aplikasi SIMETRI",
      isIos ? "Panduan iPhone / iPad (Safari)" : "Panduan Install di Android",
      isIos
        ? '<p style="margin:0;font-size:13px">Ketuk ikon <strong>Bagikan (Share)</strong> di bawah Safari, lalu pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.</p>'
        : '<p style="margin:0;font-size:13px">Ketuk menu titik tiga <strong>(&#8942;)</strong> di Chrome, lalu pilih <strong>Install aplikasi</strong> agar SIMETRI terpasang sebagai aplikasi penuh (bukan pintasan).</p>',
      '<button type="button" class="btn btn-primary" data-action="close-modal">Mengerti</button>'
    );
  }

  async function boot() {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (state.user && state.page === "home") render(false);
    });
    window.addEventListener("appinstalled", () => {
      state.deferredInstallPrompt = null;
      if (state.user && state.page === "home") render(false);
    });
    if ("serviceWorker" in navigator) {
      let reloading = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (reloading) return;
        reloading = true;
        window.location.reload();
      });
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).then((reg) => {
        if (reg.waiting) showAppUpdatePrompt(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              showAppUpdatePrompt(nw);
            }
          });
        });
      }).catch(() => {});
    }
    bindGlobalEvents();
    updateOfflineBadge();

    const ready = initSupabaseClient();
    setTimeout(async () => {
      const splash = $("splash");
      if (splash) {
        splash.classList.add("is-leaving");
        setTimeout(() => splash.classList.add("hidden"), 400);
      }
      if (!ready) return showLoginScreen();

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
      } catch (_) {
        showLoginScreen();
      }
    }, 450);
  }

  function showLoginScreen() {
    stopScanner();
    stopRealtimeSync();
    $("app").classList.add("hidden");
    $("loginPage").classList.remove("hidden");
  }

  async function loadUserProfileAndEnter() {
    setLoading(true, "Memuat akun", "Memeriksa hak akses.");
    try {
      const uid = state.session.user.id;
      const { data: profil, error } = await state.sb.from("pengguna").select("*").eq("id", uid).single();
      if (error || !profil) throw new Error("Profil akun belum terdaftar.");
      if (profil.status !== "aktif") {
        await state.sb.auth.signOut();
        state.session = null;
        showLoginScreen();
        openModal(
          "Menunggu Aktivasi",
          "Status akun: " + profil.status,
          "<p>Hubungi Super Admin untuk mengaktifkan akun <strong>" + esc(profil.email) + "</strong>.</p>",
          '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
        );
        return;
      }

      state.user = profil;
      if (profil.foto_profil_path) {
        try {
          const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrl(profil.foto_profil_path, 3600);
          state.profilePhotoUrl = signed && signed.signedUrl ? signed.signedUrl : "";
        } catch (_) { state.profilePhotoUrl = ""; }
      } else {
        state.profilePhotoUrl = "";
      }
      $("loginPage").classList.add("hidden");
      $("app").classList.remove("hidden");
      $("sideName").textContent = profil.nama;
      $("sideRole").textContent = ROLE_LABELS[profil.peran] || profil.peran;
      $("topAvatar").textContent = initials(profil.nama);

      renderNav();
      route("home");
      await loadInitialData();
      startRealtimeSync();
      syncOfflineQueue(false);
    } catch (err) {
      showLoginScreen();
      toast("Akses ditolak", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // AUTENTIKASI
  // --------------------------------------------------------------------------
  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) return;
    const email = $("loginEmail").value.trim();
    const password = $("loginPassword").value;
    if (!email || !password) return toast("Lengkapi isian", "Email dan kata sandi wajib diisi.", "warn");

    setLoading(true, "Masuk ke SIMETRI", "Memverifikasi akun.");
    try {
      const { data, error } = await state.sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      state.session = data.session;
      await loadUserProfileAndEnter();
    } catch (err) {
      toast("Login gagal", err.message || "Email atau kata sandi salah.", "danger");
    } finally {
      setLoading(false);
    }
  }

  function openRegisterModal() {
    openModal(
      "Daftar Akun Baru",
      "Akun baru menunggu aktivasi Super Admin.",
      '<form id="registerForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="regNama">Nama Lengkap</label><input id="regNama" class="control" required></div>' +
          '<div class="field"><label for="regEmail">Email Instansi</label><input id="regEmail" class="control" type="email" required></div>' +
          '<div class="field"><label for="regNip">NIP</label><input id="regNip" class="control" required></div>' +
          '<div class="field"><label for="regJabatan">Jabatan</label><input id="regJabatan" class="control" required></div>' +
          '<div class="field"><label for="regPeran">Peran</label><select id="regPeran" class="control"><option value="petugas">Petugas Lapangan</option><option value="supervisor">Supervisor</option><option value="viewer">Viewer</option></select></div>' +
          '<div class="field"><label for="regPass">Kata Sandi (min. 8)</label><input id="regPass" class="control" type="password" minlength="8" required></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Daftar</button></div>' +
      '</form>'
    );
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) return;
    const email = $("regEmail").value.trim();
    const password = $("regPass").value;
    if (password.length < 8) return toast("Sandi terlalu pendek", "Minimal 8 karakter.", "warn");
    setLoading(true, "Mendaftarkan akun", "Mengirim kode OTP verifikasi.");
    try {
      const { data, error } = await state.sb.auth.signUp({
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
      if (data && data.user && !data.session) {
        openRegisterOtpModal(email);
        toast("Kode OTP dikirim", "Periksa email untuk kode verifikasi 6 digit.", "ok");
      } else {
        closeModal();
        toast("Pendaftaran dikirim", "Tunggu aktivasi Super Admin.", "ok");
      }
    } catch (err) {
      toast("Pendaftaran gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openRegisterOtpModal(email) {
    openModal(
      "Verifikasi OTP Pendaftaran",
      "Masukkan kode OTP yang dikirim ke " + email,
      '<form id="registerOtpForm" data-email="' + esc(email) + '">' +
        '<div class="field"><label for="regOtpCode">Kode OTP</label><input id="regOtpCode" class="control mono" inputmode="numeric" maxlength="8" placeholder="Masukkan kode OTP" required></div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-soft" data-action="resend-signup-otp" data-email="' + esc(email) + '">Kirim Ulang</button>' +
          '<button type="submit" class="btn btn-primary">Verifikasi OTP</button>' +
        '</div>' +
      '</form>'
    );
  }

  async function handleRegisterOtpSubmit(e) {
    e.preventDefault();
    const email = e.target.getAttribute("data-email");
    const token = $("regOtpCode").value.trim();
    setLoading(true, "Memverifikasi OTP", "");
    try {
      const { error } = await state.sb.auth.verifyOtp({ email, token, type: "signup" });
      if (error) throw error;
      await state.sb.auth.signOut({ scope: "local" }).catch(() => {});
      closeModal();
      toast("Email terverifikasi", "Akun menunggu aktivasi Super Admin.", "ok");
    } catch (err) {
      toast("OTP tidak valid", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openForgotModal() {
    openModal(
      "Lupa Kata Sandi (OTP)",
      "Kode OTP akan dikirim ke email Anda.",
      '<form id="forgotForm">' +
        '<div class="field"><label for="forgotEmail">Email Instansi</label><input id="forgotEmail" class="control" type="email" required placeholder="nama@ojk.go.id"></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim Kode OTP</button></div>' +
      '</form>'
    );
  }

  async function handleForgotSubmit(e) {
    e.preventDefault();
    if (!state.sb && !initSupabaseClient()) return;
    const email = $("forgotEmail").value.trim();
    setLoading(true, "Mengirim OTP", "");
    try {
      const { error } = await state.sb.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false }
      });
      if (error) throw error;
      openResetOtpModal(email);
      toast("Kode OTP dikirim", "Cek kotak masuk atau folder spam.", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openResetOtpModal(email) {
    openModal(
      "Reset Sandi dengan OTP",
      "Email: " + email,
      '<form id="resetOtpForm" data-email="' + esc(email) + '">' +
        '<div class="field"><label for="rstOtpCode">Kode OTP</label><input id="rstOtpCode" class="control mono" inputmode="numeric" maxlength="8" placeholder="Masukkan kode OTP" required></div>' +
        '<div class="field"><label for="rstNewPass">Kata Sandi Baru (min. 8)</label><input id="rstNewPass" class="control" type="password" minlength="8" required></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Simpan Sandi Baru</button></div>' +
      '</form>'
    );
  }

  async function handleResetOtpSubmit(e) {
    e.preventDefault();
    const email = e.target.getAttribute("data-email");
    const token = $("rstOtpCode").value.trim();
    const newPass = $("rstNewPass").value;
    if (newPass.length < 8) return toast("Sandi minimal 8 karakter", "", "warn");
    setLoading(true, "Memverifikasi OTP & sandi", "");
    try {
      const { error: otpErr } = await state.sb.auth.verifyOtp({ email, token, type: "email" });
      if (otpErr) throw otpErr;
      const { error: updErr } = await state.sb.auth.updateUser({ password: newPass });
      if (updErr) throw updErr;
      await state.sb.auth.signOut({ scope: "local" }).catch(() => {});
      closeModal();
      toast("Sandi berhasil diubah", "Silakan masuk dengan sandi baru.", "ok");
    } catch (err) {
      toast("Reset gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openPasswordRecoveryModal() {
    openModal(
      "Kata Sandi Baru",
      "Masukkan sandi baru minimal 8 karakter.",
      '<form id="recoveryForm">' +
        '<div class="field"><label for="recPass1">Sandi Baru</label><input id="recPass1" class="control" type="password" minlength="8" required></div>' +
        '<div class="field"><label for="recPass2">Ulangi Sandi</label><input id="recPass2" class="control" type="password" minlength="8" required></div>' +
        '<div class="modal-foot"><button type="submit" class="btn btn-primary">Simpan</button></div>' +
      '</form>'
    );
  }

  async function handleRecoverySubmit(e) {
    e.preventDefault();
    const p1 = $("recPass1").value;
    if (p1 !== $("recPass2").value) return toast("Sandi tidak sama", "", "warn");
    setLoading(true, "Menyimpan sandi", "");
    try {
      const { error } = await state.sb.auth.updateUser({ password: p1 });
      if (error) throw error;
      closeModal();
      window.history.replaceState(null, "", window.location.pathname);
      toast("Sandi diperbarui", "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    stopScanner();
    if (state.sb) {
      try { await state.sb.auth.signOut({ scope: "local" }); } catch (_) {}
    }
    state.session = null;
    state.user = null;
    state.activeSession = null;
    showLoginScreen();
  }

  async function notifyAdminSupervisor(judul, pesan) {
    if (!state.sb || !state.user) return;
    try {
      await state.sb.from("notifikasi_sistem").insert({
        judul,
        pesan,
        target_peran: "supervisor",
        pengirim_id: state.user.id,
        pengirim_nama: state.user.nama
      });
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // NAVIGASI & PENGAMBILAN DATA
  // --------------------------------------------------------------------------
  function can(page) {
    if (!state.user) return false;
    if (page === "profile") return true;
    if (Array.isArray(state.user.akses_modul) && state.user.akses_modul.length) {
      return state.user.akses_modul.includes(page);
    }
    return (ACCESS[state.user.peran] || []).includes(page);
  }

  function collapseWrap(title, metaHtml, bodyHtml, openByDefault) {
    const key = String(title || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    const isOpen = Object.prototype.hasOwnProperty.call(state.collapseOpen, key) ? Boolean(state.collapseOpen[key]) : Boolean(openByDefault);
    const chevron = '<svg class="collapse-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    return (
      '<details class="collapse-card" data-collapse-key="' + esc(key) + '"' + (isOpen ? " open" : "") + '>' +
        '<summary>' +
          '<span>' + esc(title) + '</span>' +
          '<span class="collapse-summary-meta">' + (metaHtml || "") + chevron + '</span>' +
        '</summary>' +
        '<div class="collapse-body">' + bodyHtml + '</div>' +
      '</details>'
    );
  }

  function renderNav() {
    const q = (state.sideMenuQuery || "").trim().toLowerCase();
    const groups = [
      ["Operasional", ["home", "rooms", "scan", "activity"]],
      ["MEEP & Logbook", ["meep", "logbook"]],
      ["Laporan & Katalog", ["media", "dbr", "catalog", "monitor"]],
      ["Pengaturan", ["users", "admin", "profile"]]
    ];
    $("sideNav").innerHTML = groups.map((g) => {
      const items = g[1]
        .map((id) => MENU_ITEMS.find((m) => m[0] === id))
        .filter((m) => m && can(m[0]) && (!q || m[1].toLowerCase().includes(q)));
      if (!items.length) return "";
      const hasActive = items.some((m) => m[0] === state.page);
      return (
        '<details class="nav-group"' + (q || hasActive || g[0] === "Operasional" || g[0] === "MEEP & Logbook" ? " open" : "") + '>' +
          '<summary>' + esc(g[0]) + '</summary>' +
          '<div class="nav-group-items">' +
            items.map((m) =>
              '<button type="button" class="' + (state.page === m[0] ? "active" : "") + '" data-action="route" data-page="' + m[0] + '">' +
                ICONS[m[2]] + '<span>' + esc(m[1]) + '</span>' +
              '</button>'
            ).join("") +
          '</div>' +
        '</details>'
      );
    }).join("");

    const renderTab = (m) =>
      '<button type="button" class="nav-tab' + (state.page === m[0] ? " active" : "") + '" data-action="route" data-page="' + m[0] + '">' +
        ICONS[m[2]] + '<span>' + esc(m[1]) + '</span>' +
      '</button>';

    const centerFab =
      '<button type="button" class="nav-center-fab" data-action="open-quick-dock" aria-label="Aksi Cepat Scan">' +
        '<span class="fab-circle">' + ICONS.scan + '</span>' +
        '<span>Scan</span>' +
      '</button>';

    $("bottomNav").innerHTML =
      renderTab(["home", "Beranda", "home"]) +
      renderTab(["rooms", "Ruangan", "rooms"]) +
      centerFab +
      renderTab(["activity", "Aktivitas", "activity"]) +
      renderTab(["profile", "Profil", "profile"]);
  }

  function openQuickDockModal() {
    openModal(
      "Aksi Cepat",
      "Pilih tugas yang ingin dijalankan.",
      '<div class="dock-sheet-grid">' +
        (can("scan")
          ? '<button type="button" class="dock-action-card" data-action="quick-dock-scan">' +
              '<span class="tile-icon">' + ICONS.scan + '</span>' +
              '<div><strong>Scan Langsung</strong><span>Buka kamera tanpa pilih ruang</span></div>' +
            '</button>'
          : '') +
        '<button type="button" class="dock-action-card" data-action="quick-dock-rooms">' +
          '<span class="tile-icon ok">' + ICONS.rooms + '</span>' +
          '<div><strong>Ceklis Ruangan</strong><span>Pilih ruang untuk opname</span></div>' +
        '</button>' +
        (can("meep")
          ? '<button type="button" class="dock-action-card" data-action="quick-dock-meep">' +
              '<span class="tile-icon info">' + ICONS.meep + '</span>' +
              '<div><strong>Ceklis MEEP</strong><span>Inspeksi perangkat &amp; logsheet</span></div>' +
            '</button>'
          : '') +
        (can("activity")
          ? '<button type="button" class="dock-action-card" data-action="quick-dock-issue">' +
              '<span class="tile-icon warn">' + ICONS.activity + '</span>' +
              '<div><strong>Lapor Kendala</strong><span>Rusak atau pindah ruangan</span></div>' +
            '</button>' +
            '<button type="button" class="dock-action-card" data-action="quick-dock-new-asset">' +
              '<span class="tile-icon info">' + ICONS.catalog + '</span>' +
              '<div><strong>Aset Baru</strong><span>Catat barang baru</span></div>' +
            '</button>'
          : '') +
      '</div>'
    );
  }

  function route(page) {
    if (state.page === "scan" && page !== "scan") stopScanner();
    if (!can(page)) page = "home";
    state.page = page;
    renderNav();
    const meta = PAGE_META[page] || PAGE_META.home;
    $("pageTitle").textContent = meta[0];
    $("pageSub").textContent = meta[1];
    render(true);

    if ((page === "rooms" || page === "monitor" || page === "dbr") && !state.rooms.length) loadRooms();
    if (page === "activity") loadIssues();
    if (page === "media") loadMissingPhotoAssets();
    if (page === "catalog") {
      if (!state.catalogSummary) loadCatalogSummary();
      loadCatalogAssets();
    }
    if (page === "meep") loadMeepData();
    if (page === "logbook") loadLogbookData();
    if (page === "users") loadUsersList();
    if (page === "admin") { loadAuditLogs(); loadActivePeriod(); loadImportBatches(); }
  }

  async function loadInitialData() {
    await Promise.allSettled([loadSummary(), loadRooms(), loadActiveScanSession(), loadUnreadNotifCount()]);
    render();
  }

  async function loadUnreadNotifCount() {
    try {
      const { count, error } = await state.sb
        .from("notifikasi_sistem")
        .select("id", { count: "exact", head: true })
        .eq("dibaca", false);
      if (!error) {
        state.unreadNotifCount = Number(count || 0);
        const topBadge = $("topNotifBadge");
        if (topBadge) {
          topBadge.textContent = String(state.unreadNotifCount);
          topBadge.classList.toggle("hidden", state.unreadNotifCount <= 0);
        }
      }
    } catch (_) {}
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
      state.scanMode = "ruangan";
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
    if (!error && Array.isArray(data)) state.roomAssets[kodeRuangan] = data;
    return state.roomAssets[kodeRuangan] || [];
  }

  async function loadIssues() {
    const { data, error } = await state.sb.from("pengajuan").select("*").order("waktu_diajukan", { ascending: false }).limit(150);
    if (!error && Array.isArray(data)) { state.issues = data; render(); }
  }

  async function loadMissingPhotoAssets() {
    const { data, error } = await state.sb
      .from("aset")
      .select("kode_inventaris, nama_aset, nama_ruangan, kondisi")
      .eq("status_data", "aktif")
      .eq("foto_utama_path", "")
      .order("nama_ruangan", { ascending: true })
      .limit(20);
    if (!error && Array.isArray(data)) { state.missingPhotoAssets = data; render(); }
  }

  async function loadCatalogSummary() {
    const { data, error } = await state.sb.rpc("ringkasan_katalog_simetri");
    if (!error && data) { state.catalogSummary = data; render(); }
  }

  let catalogQueryTimer = null;
  function scheduleCatalogAssetsLoad() {
    clearTimeout(catalogQueryTimer);
    catalogQueryTimer = setTimeout(() => { loadCatalogAssets(); }, 260);
  }

  async function loadCatalogAssets() {
    let q = state.sb
      .from("aset")
      .select("id, kode_inventaris, nama_aset, kategori, merek, kode_ruangan, nama_ruangan, tahun_perolehan, kondisi, status_opname, foto_utama_path")
      .eq("status_data", "aktif");

    if (state.catalogCategory) q = q.eq("kategori", state.catalogCategory);
    if (state.catalogRoom) q = q.eq("kode_ruangan", state.catalogRoom);
    if (state.catalogCondition) q = q.eq("kondisi", state.catalogCondition);
    if (state.catalogPhotoFilter === "ada") q = q.not("foto_utama_path", "is", null).neq("foto_utama_path", "");
    if (state.catalogPhotoFilter === "belum") q = q.or("foto_utama_path.is.null,foto_utama_path.eq.");

    const term = state.catalogQuery.trim();
    if (term) {
      const safe = term.replace(/[,()]/g, " ");
      q = q.or("nama_aset.ilike.%" + safe + "%,kode_inventaris.ilike.%" + safe + "%,merek.ilike.%" + safe + "%");
    }

    const { data, error } = await q.order("nama_aset", { ascending: true }).limit(state.catalogLimit);
    if (error || !Array.isArray(data)) return;

    state.catalogAssets = data;
    const paths = data.map((a) => a.foto_utama_path).filter((p) => p && !state.catalogThumbs[p]);
    if (paths.length) {
      try {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrls(paths, 3600);
        if (Array.isArray(signed)) {
          signed.forEach((item) => {
            if (item && item.path && item.signedUrl) state.catalogThumbs[item.path] = item.signedUrl;
          });
        }
      } catch (_) {}
    }
    if (state.page === "catalog") {
      const wasSearch = document.activeElement && document.activeElement.id === "catalogSearchInput";
      render();
      if (wasSearch) refocus("catalogSearchInput", state.catalogQuery);
    }
  }

  function startRealtimeSync() {
    if (!state.sb || state.realtimeChannel) return;
    try {
      const ch = state.sb.channel("simetri-live");
      ["aset", "pengajuan", "media_aset", "notifikasi_sistem"].forEach((tbl) => {
        ch.on("postgres_changes", { event: "*", schema: "public", table: tbl }, () => {
          scheduleRealtimeRefresh(tbl);
        });
      });
      ch.subscribe((status) => {
        state.realtimeConnected = status === "SUBSCRIBED";
        if (state.page === "home" || state.page === "monitor") render();
      });
      state.realtimeChannel = ch;
    } catch (_) {}
  }

  function stopRealtimeSync() {
    if (state.realtimeTimer) { clearTimeout(state.realtimeTimer); state.realtimeTimer = null; }
    if (state.realtimeChannel && state.sb) {
      try { state.sb.removeChannel(state.realtimeChannel); } catch (_) {}
    }
    state.realtimeChannel = null;
    state.realtimeConnected = false;
  }

  function scheduleRealtimeRefresh(table) {
    if (state.realtimeTimer) clearTimeout(state.realtimeTimer);
    state.realtimeTimer = setTimeout(async () => {
      await Promise.allSettled([loadSummary(), loadRooms(), loadUnreadNotifCount()]);
      if (state.page === "scan" && scanner.active) return;
      if (state.page === "activity" && (table === "pengajuan" || table === "aset")) await loadIssues();
      if (state.page === "catalog" && (table === "aset" || table === "media_aset")) await loadCatalogAssets();
      if (state.page === "media" && (table === "aset" || table === "media_aset")) await loadMissingPhotoAssets();
      render(false);
    }, 1200);
  }

  async function loadUsersList() {
    const { data, error } = await state.sb.from("pengguna").select("*").order("dibuat_pada", { ascending: false });
    if (!error && Array.isArray(data)) { state.usersList = data; render(); }
  }

  async function loadAuditLogs() {
    const { data, error } = await state.sb.from("log_audit").select("*").order("dibuat_pada", { ascending: false }).limit(120);
    if (!error && Array.isArray(data)) { state.auditLogs = data; render(); }
  }

  async function loadImportBatches() {
    const { data, error } = await state.sb.from("log_impor_aset").select("*").order("dibuat_pada", { ascending: false }).limit(25);
    if (!error && Array.isArray(data)) { state.importBatches = data; if (state.page === "admin") render(false); }
  }

  async function loadActivePeriod() {
    const { data } = await state.sb.from("periode_opname").select("*").eq("status", "aktif").order("dibuat_pada", { ascending: false }).limit(1);
    state.activePeriod = data && data.length ? data[0] : null;
    if (state.page === "admin") render();
  }

  async function loadMeepData() {
    const yr = new Date().getFullYear();
    const isMgr = isManagerRole();
    const reqs = [
      state.sb.from("meep_kategori").select("*").eq("aktif", true).order("urutan", { ascending: true }),
      state.sb.from("meep_titik_perangkat").select("*").order("kode_barcode", { ascending: true }),
      state.sb.rpc("ringkasan_meep_simetri"),
      state.sb.from("meep_inspeksi").select("*").order("dibuat_pada", { ascending: false }).limit(200),
      state.sb.from("laporan_kerja").select("*, laporan_kerja_foto(*), laporan_kerja_biaya(*)").order("tanggal", { ascending: false }).order("dibuat_pada", { ascending: false }).limit(120),
      state.sb.from("meep_rencana_kerja").select("*").eq("tahun", yr)
    ];
    if (isMgr) {
      reqs.push(state.sb.from("arsip_laporan_pdf").select("*").order("dibuat_pada", { ascending: false }).limit(40));
    }
    const resList = await Promise.all(reqs);
    const [katRes, ptRes, sumRes, insRes, lapRes, rkRes, arsipRes] = resList;
    if (!katRes.error && Array.isArray(katRes.data)) {
      state.meepCategories = katRes.data;
      if (!state.meepCategories.some((k) => k.kode === state.meepSelectedCategory) && state.meepCategories.length) {
        state.meepSelectedCategory = state.meepCategories[0].kode;
      }
    }
    if (!ptRes.error && Array.isArray(ptRes.data)) state.meepPoints = ptRes.data;
    if (!sumRes.error && sumRes.data) state.meepSummary = sumRes.data;
    if (!insRes.error && Array.isArray(insRes.data)) state.meepInspections = insRes.data;
    if (!lapRes.error && Array.isArray(lapRes.data)) state.laporanList = lapRes.data;
    if (!rkRes.error && Array.isArray(rkRes.data)) state.meepRencana = rkRes.data;
    if (arsipRes && !arsipRes.error && Array.isArray(arsipRes.data)) state.arsipPdfList = arsipRes.data;
    if (state.page === "meep") render(false);
  }

  async function loadLogbookData() {
    const { data, error } = await state.sb
      .from("logbook_pegawai")
      .select("*")
      .order("dibuat_pada", { ascending: false })
      .limit(150);
    if (!error && Array.isArray(data)) {
      state.logbookList = data;
      if (state.page === "logbook") render();
    }
  }

  // --------------------------------------------------------------------------
  // VIEW RENDERERS
  // --------------------------------------------------------------------------
  function mobileHeaderHtml() {
    return (
      '<div class="mobile-header">' +
        '<div class="mobile-header-top">' +
          '<div class="mobile-user">' +
            '<button type="button" class="avatar-btn" data-action="route" data-page="profile">' + esc(initials(state.user.nama)) + '</button>' +
            '<div><strong>' + esc(state.user.nama) + '</strong><span>' + esc(ROLE_LABELS[state.user.peran] || state.user.peran) + ' · ' + (navigator.onLine ? "Online" : "Offline") + '</span></div>' +
          '</div>' +
          '<div class="row-actions" style="gap:6px">' +
            '<button type="button" class="btn btn-sm notif-btn" style="background:rgba(255,255,255,.16);color:#fff" data-action="open-notifications" aria-label="Notifikasi">' + ICONS.bell + (state.unreadNotifCount > 0 ? '<span class="notif-badge">' + state.unreadNotifCount + '</span>' : '') + '</button>' +
            '<button type="button" class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#fff" data-action="logout">Keluar</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="mobile-search-btn" data-action="global-search">' + ICONS.search + '<span>Cari aset atau ruangan...</span></button>' +
      '</div>'
    );
  }

  function render(animate) {
    if (!state.user) return;
    if (state.page === "scan" && scanner.active && $("qrReader") && $("qrReader").children.length > 0) return;
    const views = {
      home: viewHome,
      rooms: viewRooms,
      scan: viewScan,
      meep: viewMeep,
      logbook: viewLogbook,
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
    $("content").innerHTML = mobileHeaderHtml() + '<div class="' + (animate ? "view-morph" : "") + '">' + fn() + '</div>';
    if (state.page === "dbr" && state.dbrActiveRoom) {
      applyDbrScale();
    }
  }

  function viewHome() {
    const s = state.summary;
    const total = s ? Number(s.total_aset || 0) : 0;
    const done = s ? Number(s.terverifikasi || 0) : 0;
    const pct = s ? Number(s.persentase || 0) : 0;

    const serviceIds = ["scan", "meep", "rooms", "catalog", "users", "admin"];
    const quick = MENU_ITEMS.filter((m) => serviceIds.includes(m[0]) && can(m[0]));
    const toneByPage = { scan: "", meep: "info", rooms: "ok", catalog: "info", users: "info", admin: "warn" };

    let sessionHtml = "";
    if (state.activeSession) {
      const ses = state.activeSession;
      const sesPct = ses.total_aset > 0 ? Math.round((ses.aset_terverifikasi / ses.total_aset) * 100) : 0;
      sessionHtml =
        '<div class="section-head"><div><h2>Sesi Ruangan Aktif</h2><p>' + esc(ses.nama_ruangan) + '</p></div>' +
        '<span class="badge badge-warn">' + esc(ses.status) + '</span></div>' +
        '<div class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:8px">' +
            '<strong>' + Number(ses.aset_terverifikasi) + ' / ' + Number(ses.total_aset) + ' aset</strong>' +
            '<strong>' + sesPct + '%</strong>' +
          '</div>' +
          '<div class="progress-bar ok"><span style="width:' + Math.min(sesPct, 100) + '%"></span></div>' +
          '<div class="row-actions" style="margin-top:12px">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="route" data-page="scan">Lanjut Scan</button>' +
            '<button type="button" class="btn btn-warn btn-sm" data-action="pause-session">Jeda</button>' +
            '<button type="button" class="btn btn-ok btn-sm" data-action="finish-session">Selesai</button>' +
          '</div>' +
        '</div>';
    }

    const isStandalone = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
    const installBanner = !isStandalone
      ? '<div class="card" style="margin-bottom:14px;border-color:var(--accent-border);background:var(--accent-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
          '<div><strong style="display:block;font-size:13.5px;color:var(--accent)">Install Aplikasi SIMETRI</strong><span style="font-size:12px;color:var(--ink-muted)">Pasang di HP sebagai aplikasi penuh agar akses scan lebih cepat.</span></div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="install-pwa">Install App</button>' +
        '</div>'
      : '';

    return (
      installBanner +
      renderGreetingBanner("Pantau progres verifikasi aset, patroli MEEP, dan logbook harian dari satu layar.") +
      '<div class="card hero-card">' +
        '<div class="hero-top">' +
          '<div>' +
            '<span class="badge badge-info">Opname Aktif</span>' +
            '<h2>Progres Verifikasi Aset</h2>' +
            '<p>' + (s ? done.toLocaleString("id-ID") + ' dari ' + total.toLocaleString("id-ID") + ' aset terverifikasi' : 'Memuat data...') + '</p>' +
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
      collapseWrap(
        "Menu Layanan Cepat",
        '<span class="badge badge-info">' + quick.length + ' modul</span>',
        '<div class="quick-grid">' +
          quick.map((m) =>
            '<button type="button" class="quick-tile" data-action="route" data-page="' + m[0] + '">' +
              '<span class="tile-icon ' + (toneByPage[m[0]] || "") + '">' + ICONS[m[2]] + '</span>' +
              '<span>' + esc(m[1]) + '</span>' +
            '</button>'
          ).join("") +
        '</div>',
        true
      )
    );
  }

  function roomActionsHtml(r, isEditor, wrap) {
    const code = esc(r.kode);
    return (
      '<div class="action-strip' + (wrap ? " wrap" : "") + '">' +
        actionIconBtn("assets", 'data-action="open-room" data-code="' + code + '"', "Aset") +
        (can("scan") ? actionIconBtn("scan", 'data-action="start-scan-room" data-code="' + code + '"', "Scan") : '') +
        (can("dbr") ? actionIconBtn("dbr", 'data-action="open-dbr-room" data-code="' + code + '"', "DBR") : '') +
        (isEditor ? actionIconBtn("edit", 'data-action="edit-room-modal" data-code="' + code + '"', "Edit") : '') +
      '</div>'
    );
  }

  function viewRooms() {
    const q = state.roomQuery.toLowerCase();
    const st = state.roomStatusFilter;
    const filtered = state.rooms.filter((r) => {
      const pct = Number(r.persentase || 0);
      const label = pct >= 100 ? "selesai" : pct > 0 ? "berjalan" : "belum";
      const matchQ = !q || (r.kode + " " + r.nama + " " + (r.penanggung_jawab || "")).toLowerCase().includes(q);
      const matchS = !st || label === st;
      return matchQ && matchS;
    });
    const visible = filtered.slice(0, state.roomsLimit);
    const isEditor = state.user.peran === "super_admin" || state.user.peran === "supervisor";
    const isTable = (state.roomViewMode || "table") === "table";

    const listBodyHtml = visible.length
      ? (isTable
          ? '<div class="table-wrap"><table class="excel-table">' +
              '<thead><tr><th style="width:48px">No</th><th>Kode</th><th>Nama Ruangan</th><th>Penanggung Jawab</th><th style="min-width:170px">Progres Verifikasi</th><th>Status</th><th>Aksi</th></tr></thead>' +
              '<tbody>' +
                visible.map((r, idx) => {
                  const pct = Number(r.persentase || 0);
                  const badgeCls = pct >= 100 ? "badge-ok" : pct > 0 ? "badge-warn" : "";
                  const badgeText = pct >= 100 ? "Selesai" : pct > 0 ? "Dicek" : "Belum";
                  return (
                    '<tr>' +
                      '<td>' + (idx + 1) + '</td>' +
                      '<td class="mono" style="font-weight:700;color:var(--accent)">' + esc(r.kode) + '</td>' +
                      '<td><strong>' + esc(r.nama) + '</strong></td>' +
                      '<td>' + esc(r.penanggung_jawab || "-") + '</td>' +
                      '<td>' +
                        '<div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;margin-bottom:4px"><span>' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' aset</span><strong>' + pct + '%</strong></div>' +
                        '<div class="progress-bar' + (pct >= 100 ? " ok" : "") + '"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
                      '</td>' +
                      '<td><span class="badge ' + badgeCls + '">' + badgeText + '</span></td>' +
                      '<td>' + roomActionsHtml(r, isEditor, false) + '</td>' +
                    '</tr>'
                  );
                }).join("") +
              '</tbody></table></div>'
          : '<div class="grid g2">' + visible.map((r) => {
              const pct = Number(r.persentase || 0);
              const badgeCls = pct >= 100 ? "badge-ok" : pct > 0 ? "badge-warn" : "";
              const badgeText = pct >= 100 ? "Selesai" : pct > 0 ? "Dicek" : "Belum";
              return (
                '<div class="card">' +
                  '<div class="row-actions" style="justify-content:space-between">' +
                    '<span class="badge ' + badgeCls + '">' + badgeText + '</span>' +
                    '<span class="mono" style="font-size:11.5px;font-weight:700;color:var(--accent)">' + esc(r.kode) + '</span>' +
                  '</div>' +
                  '<h3 style="margin:8px 0 3px;font-size:14.5px">' + esc(r.nama) + '</h3>' +
                  '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' aset (' + pct + '%) · PJ: ' + esc(r.penanggung_jawab || "-") + '</p>' +
                  '<div class="progress-bar' + (pct >= 100 ? " ok" : "") + '"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
                  '<div style="margin-top:12px">' + roomActionsHtml(r, isEditor, true) + '</div>' +
                '</div>'
              );
            }).join("") + '</div>') +
        (filtered.length > visible.length
          ? '<div style="margin-top:14px;text-align:center"><button type="button" class="btn btn-outline" data-action="more-rooms">Muat Lebih Banyak (' + (filtered.length - visible.length) + ' lagi)</button></div>'
          : '')
      : '<div class="card empty-state"><h3>Ruangan tidak ditemukan</h3></div>';

    return (
      '<div class="toolbar">' +
        '<input id="roomSearchInput" class="control" type="search" placeholder="Cari nama, kode ruangan, atau PJ..." value="' + esc(state.roomQuery) + '">' +
        '<select id="roomStatusSelect" class="control" style="flex:0 0 165px">' +
          '<option value="">Semua status</option>' +
          '<option value="selesai"' + (st === "selesai" ? " selected" : "") + '>Selesai (100%)</option>' +
          '<option value="berjalan"' + (st === "berjalan" ? " selected" : "") + '>Sedang Dicek</option>' +
          '<option value="belum"' + (st === "belum" ? " selected" : "") + '>Belum Dicek</option>' +
        '</select>' +
      '</div>' +
      '<div class="section-head">' +
        '<div><h2>Daftar Ruangan</h2><p>Menampilkan ' + visible.length + ' dari ' + filtered.length + ' ruangan</p></div>' +
        '<div class="row-actions" style="flex-wrap:wrap">' +
          '<div class="segmented-toggle" role="group" aria-label="Mode Tampilan Ruangan">' +
            '<button type="button" class="seg-btn' + (isTable ? " active" : "") + '" data-action="room-view-mode" data-val="table">' + ICONS.dbr + '<span>Tabel</span></button>' +
            '<button type="button" class="seg-btn' + (!isTable ? " active" : "") + '" data-action="room-view-mode" data-val="card">' + ICONS.catalog + '<span>Kartu</span></button>' +
          '</div>' +
          (isEditor ? actionIconBtn("print", 'data-action="route" data-page="dbr"', "DBR & Cetak Massal") : '') +
          actionIconBtn("refresh", 'data-action="refresh"', "Segarkan") +
        '</div>' +
      '</div>' +
      listBodyHtml
    );
  }

  function viewScan() {
    const ses = state.activeSession;
    const isRoomLocked = state.scanMode === "ruangan" && Boolean(ses);
    const assets = isRoomLocked ? (state.roomAssets[ses.kode_ruangan] || []) : [];
    const doneCount = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
    const total = assets.length || (ses ? Number(ses.total_aset || 0) : 0);
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const filteredAssets = assets.filter((a) => {
      const ok = a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi";
      if (state.scanFilter === "done") return ok;
      if (state.scanFilter === "pending") return !ok;
      return true;
    });

    const headerCard = isRoomLocked
      ? '<div id="scanSessionHeader" class="card" style="margin-bottom:14px">' +
          '<div class="row-actions" style="justify-content:space-between">' +
            '<div>' +
              '<span class="badge badge-ok">Mode Kunci Ruangan</span>' +
              '<h2 style="margin:6px 0 2px;font-size:16px">' + esc(ses.nama_ruangan) + '</h2>' +
              '<p id="scanProgressText" style="margin:0;font-size:12px;color:var(--ink-muted)">' + doneCount + ' dari ' + total + ' aset (' + pct + '%)</p>' +
            '</div>' +
            '<div class="row-actions">' +
              '<button type="button" class="btn btn-warn btn-sm" data-action="pause-session">Jeda</button>' +
              '<button type="button" class="btn btn-ok btn-sm" data-action="finish-session">Selesai</button>' +
            '</div>' +
          '</div>' +
          '<div class="progress-bar ok" style="margin-top:10px"><span id="scanProgressBar" style="width:' + Math.min(pct, 100) + '%"></span></div>' +
        '</div>'
      : '';

    return (
      headerCard +
      '<div class="scan-layout">' +
        '<div class="card">' +
          '<div class="mode-switch" role="tablist" aria-label="Mode Pemindaian">' +
            '<button type="button" class="mode-pill' + (!isRoomLocked ? " active" : "") + '" data-action="set-scan-mode" data-mode="bebas">Scan Bebas (Otomatis)</button>' +
            '<button type="button" class="mode-pill' + (isRoomLocked ? " active" : "") + '" data-action="set-scan-mode" data-mode="ruangan">' + (ses ? esc(ses.kode_ruangan) : "Kunci Ruangan") + '</button>' +
          '</div>' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:10px">' +
            '<div><h3 style="margin:0;font-size:15px">Kamera Barcode</h3><p style="margin:2px 0 0;font-size:12px;color:var(--ink-muted)">' + (isRoomLocked ? "Mendeteksi aset sesuai & mutasi ruangan." : "Langsung scan barang apa saja tanpa pilih ruangan.") + '</p></div>' +
            '<span class="badge ' + (navigator.onLine ? "badge-ok" : "badge-warn") + '">' + (navigator.onLine ? "Online" : "Offline") + '</span>' +
          '</div>' +
          '<div class="scan-live-bar">' +
            '<span id="scanLiveStatus">' + (scanner.active ? '<span class="live-dot">Kamera Aktif</span>' : 'Siap memindai · QR &amp; Barcode 1D/2D') + '</span>' +
            '<span id="scanLensLabel" class="mono" style="font-size:10px">' + esc((scanner.cameras && scanner.cameras[scanner.cameraIdx] && scanner.cameras[scanner.cameraIdx].label ? scanner.cameras[scanner.cameraIdx].label.slice(0, 22) : (scanner.facingMode === "user" ? "Kamera Depan" : "Kamera Belakang"))) + '</span>' +
          '</div>' +
          '<div class="camera-stage" data-action="refocus-camera">' +
            '<div id="qrReader"></div>' +
            (!scanner.active ? '<div class="camera-placeholder" id="cameraPlaceholder"><p>Ketuk kartu <strong>Kamera</strong> di bawah untuk mulai memindai QR / Barcode aset.</p></div>' : '') +
          '</div>' +
          '<div class="scan-card-grid">' +
            '<button id="scanToggleBtn" type="button" class="scan-mini-card primary" data-action="toggle-camera">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>' +
              '<strong id="scanToggleTitle">' + (scanner.active ? "Stop" : "Kamera") + '</strong>' +
              '<span id="scanToggleSub">' + (scanner.active ? "Matikan" : "Mulai scan") + '</span>' +
            '</button>' +
            '<button type="button" class="scan-mini-card" data-action="switch-camera">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/><path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/><circle cx="12" cy="12" r="3"/><path d="m18 22-3-3 3-3"/><path d="m6 2 3 3-3 3"/></svg>' +
              '<strong>Lensa</strong>' +
              '<span>Ganti kamera</span>' +
            '</button>' +
            '<button id="scanTorchBtn" type="button" class="scan-mini-card' + (scanner.torchOn ? " is-on" : "") + '" data-action="toggle-torch">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' +
              '<strong>Senter</strong>' +
              '<span>Lampu flash</span>' +
            '</button>' +
            '<button type="button" class="scan-mini-card" data-action="refocus-camera">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>' +
              '<strong>Fokus</strong>' +
              '<span>Ketuk tajam</span>' +
            '</button>' +
            '<button type="button" class="scan-mini-card" data-action="open-manual-scan">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/></svg>' +
              '<strong>Manual</strong>' +
              '<span>Ketik kode</span>' +
            '</button>' +
          '</div>' +
          '<div id="scanZoomWrap">' +
          (scanner.active && scanner.hasZoom
            ? '<div class="scan-zoom-row"><span>Zoom</span><input id="scanZoomSlider" type="range" min="1" max="' + scanner.maxZoom + '" step="0.1" value="' + scanner.zoom + '"><strong id="scanZoomVal">' + Number(scanner.zoom).toFixed(1) + 'x</strong></div>'
            : '') +
          '</div>' +
          '<div class="section-head" style="margin-top:16px"><h2>Hasil Terbaru</h2><button type="button" class="btn btn-soft btn-sm" data-action="sync-offline">Sinkron</button></div>' +
          '<div id="scanRecentBox">' +
          (state.recentScans.length
            ? '<div class="grid" style="gap:8px">' + state.recentScans.slice(0, 5).map((item) =>
                '<div class="asset-item ' + (item.ok ? "verified" : "mutasi") + '">' +
                  '<div><h4>' + esc(item.code) + '</h4><p>' + esc(item.message) + '</p></div>' +
                  '<span style="font-size:11px;color:var(--ink-muted)">' + esc(item.time) + '</span>' +
                '</div>'
              ).join("") + '</div>'
            : '<p style="font-size:12px;color:var(--ink-muted);margin:0">Belum ada barcode dipindai.</p>') +
          '</div>' +
        '</div>' +

        '<div id="scanRightCard" class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:10px">' +
            '<h3 style="margin:0;font-size:15px">' + (isRoomLocked ? "Daftar Aset Ruangan" : "Pendaftaran Cepat") + '</h3>' +
            '<button type="button" class="btn btn-soft btn-sm" data-action="open-new-asset" data-room="' + esc(isRoomLocked ? ses.kode_ruangan : "") + '">+ Aset Baru</button>' +
          '</div>' +
          (isRoomLocked
            ? '<div class="row-actions" style="margin-bottom:10px">' +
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
              '</div>'
            : '<div class="empty-state" style="padding:18px 8px"><p>Mode <strong>Scan Bebas</strong> aktif. Arahkan kamera ke barcode aset mana saja, atau pilih ruangan untuk ceklis per ruang.</p><button type="button" class="btn btn-outline btn-sm" data-action="route" data-page="rooms">Pilih Ruangan</button></div>') +
        '</div>' +
      '</div>'
    );
  }

  function viewActivity() {
    const queue = getOfflineQueue();
    const isReviewer = state.user.peran === "super_admin" || state.user.peran === "supervisor";
    const canCreate = state.user.peran !== "viewer";
    const filterSt = state.issueStatusFilter || "";
    const pendingCount = state.issues.filter((x) => x.status === "diajukan").length;
    const filteredIssues = state.issues.filter((x) => !filterSt || x.status === filterSt);

    const roomMoveText = (x) => {
      const asal = x.kode_ruangan_asal || "-";
      const tujuan = x.kode_ruangan_tujuan || "";
      return tujuan && tujuan !== asal ? (asal + " -> " + tujuan) : (tujuan || asal);
    };

    const actionCards =
      '<div class="act-card-grid">' +
        (canCreate
          ? '<button type="button" class="scan-mini-card primary" data-action="open-move-form" data-code="" data-room="">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3 21 7 17 11"/><path d="M3 7h18"/><path d="M7 21 3 17 7 13"/><path d="M21 17H3"/></svg>' +
              '<strong>Pindah Ruang</strong>' +
              '<span>Mutasi aset</span>' +
            '</button>' +
            '<button type="button" class="scan-mini-card" data-action="open-issue-form" data-code="">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>' +
              '<strong>Lapor Kendala</strong>' +
              '<span>Rusak / hilang</span>' +
            '</button>' +
            '<button type="button" class="scan-mini-card" data-action="open-new-asset" data-room="">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>' +
              '<strong>Aset Baru</strong>' +
              '<span>Daftarkan BMN</span>' +
            '</button>'
          : '') +
        '<button type="button" class="scan-mini-card' + (queue.length ? " is-on" : "") + '" data-action="sync-offline">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>' +
          '<strong>Sinkron (' + queue.length + ')</strong>' +
          '<span>' + (navigator.onLine ? "Online" : "Offline") + '</span>' +
        '</button>' +
      '</div>';

    const desktopTable =
      '<div class="desktop-only-table table-wrap"><table class="excel-table">' +
        '<thead><tr><th>Jenis &amp; Waktu</th><th>Aset</th><th>Perpindahan &amp; Catatan</th><th>Pengaju</th><th>Status &amp; Respon Validator</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (filteredIssues.length
            ? filteredIssues.map((x) => {
                const badgeCls = x.status === "disetujui" ? "badge-ok" : x.status === "ditolak" ? "badge-danger" : x.status === "dibatalkan" ? "" : "badge-warn";
                const canEdit = canCreate && x.status !== "dibatalkan" && (isReviewer || (x.diajukan_oleh_id === state.user.id && x.status === "diajukan"));
                const canCancel = canCreate && ((x.status === "diajukan" && (isReviewer || x.diajukan_oleh_id === state.user.id)) || (x.status === "disetujui" && isReviewer));
                return (
                  '<tr>' +
                    '<td><strong>' + esc(x.jenis) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(localDateWib(x.waktu_diajukan)) + '</span></td>' +
                    '<td><strong>' + esc(x.nama_aset) + '</strong><br><span class="mono" style="font-size:11px;color:var(--ink-muted)">' + esc(x.kode_inventaris || "-") + '</span></td>' +
                    '<td><strong>' + esc(roomMoveText(x)) + '</strong>' + (x.catatan ? '<br><span style="font-size:11px;color:var(--ink-muted)">' + esc(x.catatan) + '</span>' : '') + '</td>' +
                    '<td>' + esc(x.diajukan_oleh_nama) + '</td>' +
                    '<td><span class="badge ' + badgeCls + '">' + esc(x.status) + '</span>' + (x.divalidasi_oleh_nama ? '<br><span style="font-size:11px"><strong>' + esc(x.divalidasi_oleh_nama) + '</strong>' + (x.catatan_validator ? ': ' + esc(x.catatan_validator) : '') + '</span>' : '') + '</td>' +
                    '<td>' +
                      '<div class="action-strip">' +
                        (isReviewer && x.status === "diajukan"
                          ? actionIconBtn("ok", 'data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="disetujui"', "Setujui") +
                            actionIconBtn("cancel", 'data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="ditolak"', "Tolak")
                          : '') +
                        (canEdit ? actionIconBtn("edit", 'data-action="edit-issue" data-id="' + esc(x.id) + '"', "Edit") : '') +
                        (canCancel ? actionIconBtn("revisi", 'data-action="cancel-issue" data-id="' + esc(x.id) + '"', x.status === "disetujui" ? "Batalkan & Balik" : "Batalkan") : '') +
                        (isReviewer ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="pengajuan" data-id="' + esc(x.id) + '" data-label="' + esc(x.jenis + ' - ' + x.nama_aset) + '"', "Hapus") : '') +
                        (!canEdit && !canCancel && !isReviewer ? '<span style="font-size:11px;color:var(--ink-muted)">Baca saja</span>' : '') +
                      '</div>' +
                    '</td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="6" class="empty-state">Tidak ada pengajuan pada filter ini.</td></tr>') +
        '</tbody></table></div>';

    const mobileCards =
      '<div class="mobile-card-list">' +
        (filteredIssues.length
          ? filteredIssues.map((x) => {
              const badgeCls = x.status === "disetujui" ? "badge-ok" : x.status === "ditolak" ? "badge-danger" : x.status === "dibatalkan" ? "" : "badge-warn";
              const canEdit = canCreate && x.status !== "dibatalkan" && (isReviewer || (x.diajukan_oleh_id === state.user.id && x.status === "diajukan"));
              const canCancel = canCreate && ((x.status === "diajukan" && (isReviewer || x.diajukan_oleh_id === state.user.id)) || (x.status === "disetujui" && isReviewer));
              return (
                '<div class="m-card">' +
                  '<div class="m-card-top">' +
                    '<div><p class="m-card-title">' + esc(x.jenis) + ' · ' + esc(x.nama_aset) + '</p>' +
                    '<p class="m-card-sub">' + esc(x.kode_inventaris || "-") + ' · <strong>' + esc(roomMoveText(x)) + '</strong></p></div>' +
                    '<span class="badge ' + badgeCls + '">' + esc(x.status) + '</span>' +
                  '</div>' +
                  '<p class="m-card-sub">Pengaju: ' + esc(x.diajukan_oleh_nama) + ' · ' + esc(localDateWib(x.waktu_diajukan)) + (x.catatan ? '<br>Catatan: ' + esc(x.catatan) : '') + '</p>' +
                  (x.divalidasi_oleh_nama ? '<p class="m-card-sub">Respon Validator: <strong>' + esc(x.divalidasi_oleh_nama) + '</strong>' + (x.catatan_validator ? ' (' + esc(x.catatan_validator) + ')' : '') + '</p>' : '') +
                  '<div class="action-strip wrap">' +
                    (isReviewer && x.status === "diajukan"
                      ? actionIconBtn("ok", 'data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="disetujui"', "Setujui") +
                        actionIconBtn("cancel", 'data-action="validate-issue" data-id="' + esc(x.id) + '" data-decision="ditolak"', "Tolak")
                      : '') +
                    (canEdit ? actionIconBtn("edit", 'data-action="edit-issue" data-id="' + esc(x.id) + '"', "Edit") : '') +
                    (canCancel ? actionIconBtn("revisi", 'data-action="cancel-issue" data-id="' + esc(x.id) + '"', x.status === "disetujui" ? "Batalkan & Balik" : "Batalkan") : '') +
                    (isReviewer ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="pengajuan" data-id="' + esc(x.id) + '" data-label="' + esc(x.jenis + ' - ' + x.nama_aset) + '"', "Hapus") : '') +
                  '</div>' +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Tidak ada pengajuan pada filter ini.</p></div>') +
      '</div>';

    return (
      actionCards +
      '<div class="section-head" style="margin-top:4px">' +
        '<div><h2>Daftar Pengajuan, Mutasi &amp; Respon</h2><p>' + pendingCount + ' menunggu · Hak akses: ' + (isReviewer ? "Validasi, Edit, Rollback &amp; Hapus (SPV/Admin)" : canCreate ? "Ajukan, Edit &amp; Batalkan milik sendiri saat menunggu" : "Lihat saja (Viewer)") + '</p></div>' +
      '</div>' +
      '<div class="pill-rail" style="margin-bottom:12px">' +
        [["", "Semua (" + state.issues.length + ")"], ["diajukan", "Menunggu (" + pendingCount + ")"], ["disetujui", "Disetujui"], ["ditolak", "Ditolak"], ["dibatalkan", "Dibatalkan"]].map((f) =>
          '<button type="button" class="chip-btn' + (filterSt === f[0] ? " active" : "") + '" data-action="issue-filter" data-val="' + f[0] + '">' + f[1] + '</button>'
        ).join("") +
      '</div>' +
      desktopTable + mobileCards
    );
  }

  function viewMedia() {
    const s = state.summary || {};
    const total = Number(s.total_aset || 0);
    const tanpa = Number(s.aset_tanpa_foto || 0);
    const ada = Math.max(total - tanpa, 0);
    const pct = total > 0 ? Math.round((ada / total) * 100) : 0;

    return (
      '<div class="kpi-strip" style="margin-top:0;margin-bottom:14px">' +
        '<div class="kpi-box"><span>Total Aset</span><strong>' + total.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Ada Foto</span><strong>' + ada.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Tanpa Foto</span><strong>' + tanpa.toLocaleString("id-ID") + '</strong></div>' +
        '<div class="kpi-box"><span>Kelengkapan</span><strong>' + pct + '%</strong></div>' +
      '</div>' +
      '<div class="section-head">' +
        '<div><h2>Aset Belum Punya Foto</h2><p>Ambil foto langsung lewat kamera HP.</p></div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="global-search">Cari Aset</button>' +
      '</div>' +
      (state.missingPhotoAssets.length
        ? '<div class="grid g2">' + state.missingPhotoAssets.map((a) =>
            '<div class="m-card">' +
              '<div class="m-card-top">' +
                '<div><p class="m-card-title">' + esc(a.nama_aset) + '</p><p class="m-card-sub">' + esc(a.kode_inventaris) + ' · ' + esc(a.nama_ruangan) + '</p></div>' +
                '<button type="button" class="btn btn-primary btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
              '</div>' +
            '</div>'
          ).join("") + '</div>'
        : '<div class="card empty-state"><p>Memuat daftar aset tanpa foto...</p></div>')
    );
  }

  function viewDbr() {
    const isMgr = isManagerRole();
    if (state.dbrActiveRoom) {
      const room = state.rooms.find((r) => r.kode === state.dbrActiveRoom) || { kode: state.dbrActiveRoom, nama: state.dbrActiveRoom };
      const assets = state.dbrAssets || [];
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
      const pct = assets.length ? Math.round((done / assets.length) * 100) : 0;
      const nomorDbr = "DBR-" + room.kode + "-" + new Date().getFullYear();

      return (
        '<div class="section-head">' +
          '<div><h2>Preview DBR: ' + esc(room.nama) + '</h2><p>' + assets.length + ' aset · ' + pct + '% terverifikasi</p></div>' +
          '<div class="row-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="close-dbr-preview">Kembali</button>' +
            (isMgr ? '<button type="button" class="btn btn-outline btn-sm" data-action="edit-dbr-signers">Edit Penandatangan</button>' : '') +
            '<button type="button" class="btn btn-soft btn-sm" data-action="toggle-dbr-zoom">' + (state.dbrFullZoom ? "Pas Layar" : "Ukuran 100%") + '</button>' +
            (isMgr ? '<button type="button" class="btn btn-primary btn-sm" data-action="print-dbr" data-code="' + esc(room.kode) + '">Cetak PDF A4</button>' : '') +
          '</div>' +
        '</div>' +
        '<div id="dbrSheetWrap" class="dbr-sheet-wrap' + (state.dbrFullZoom ? " full-zoom" : "") + '">' +
          '<div class="dbr-scale-box">' + buildDbrPaperHtml(room, assets, nomorDbr, pct) + '</div>' +
        '</div>'
      );
    }

    const q = state.dbrQuery.toLowerCase();
    const filtered = state.rooms.filter((r) => !q || (r.kode + " " + r.nama).toLowerCase().includes(q));
    const ready100 = state.rooms.filter((r) => Number(r.persentase || 0) >= 100);
    const selSet = new Set(state.dbrBatchSelected || []);
    const selCount = selSet.size;
    const visible = filtered.slice(0, state.dbrLimit);

    const batchBanner = isMgr
      ? '<div class="card" style="margin-bottom:12px;border-color:var(--accent-border);background:var(--accent-soft)">' +
          '<div class="filter-bar-row">' +
            '<div>' +
              '<strong style="display:block;font-size:14px;color:var(--accent)">Cetak Massal DBR</strong>' +
              '<span style="font-size:12px;color:var(--ink-muted)">Ruangan 100%: ' + ready100.length + ' · Dipilih manual: ' + selCount + ' ruangan. Centang ruangan di bawah atau pilih otomatis 100%.</span>' +
            '</div>' +
            '<div class="row-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="dbr-select-100"' + (ready100.length ? '' : ' disabled') + '>Pilih Semua 100% (' + ready100.length + ')</button>' +
              (selCount ? '<button type="button" class="btn btn-soft btn-sm" data-action="dbr-clear-select">Bersihkan</button>' : '') +
              '<button type="button" class="btn btn-outline btn-sm" data-action="open-dbr-batch-preview"' + ((selCount || ready100.length) ? '' : ' disabled') + '>Preview Massal</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="print-dbr-batch-100"' + ((selCount || ready100.length) ? '' : ' disabled') + '>Cetak PDF Massal (' + (selCount || ready100.length) + ')</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      : '';

    const desktopTable =
      '<div class="desktop-only-table table-wrap"><table class="table">' +
        '<thead><tr>' + (isMgr ? '<th style="width:42px">Pilih</th>' : '') + '<th>Kode</th><th>Nama Ruangan</th><th>Progres</th><th>Status</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (visible.length
            ? visible.map((r) => {
                const pct = Number(r.persentase || 0);
                const checked = selSet.has(r.kode) ? " checked" : "";
                return (
                  '<tr>' +
                    (isMgr ? '<td style="text-align:center"><input type="checkbox" data-dbr-check="' + esc(r.kode) + '"' + checked + ' aria-label="Pilih ruangan ' + esc(r.nama) + '"></td>' : '') +
                    '<td>' + esc(r.kode) + '</td>' +
                    '<td><strong>' + esc(r.nama) + '</strong></td>' +
                    '<td>' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' (' + pct + '%)</td>' +
                    '<td><span class="badge ' + (pct >= 100 ? "badge-ok" : "badge-warn") + '">' + (pct >= 100 ? "Siap Final" : "Draft") + '</span></td>' +
                    '<td><button type="button" class="btn btn-primary btn-sm" data-action="open-dbr-room" data-code="' + esc(r.kode) + '">' + (isMgr ? "Preview &amp; Cetak" : "Lihat DBR") + '</button></td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="' + (isMgr ? 6 : 5) + '" class="empty-state">Ruangan tidak ditemukan.</td></tr>') +
        '</tbody></table></div>';

    const mobileCards =
      '<div class="mobile-card-list">' +
        (visible.length
          ? visible.map((r) => {
              const pct = Number(r.persentase || 0);
              const checked = selSet.has(r.kode) ? " checked" : "";
              return (
                '<div class="m-card">' +
                  '<div class="m-card-top">' +
                    '<div style="display:flex;align-items:flex-start;gap:8px">' +
                      (isMgr ? '<input type="checkbox" style="margin-top:4px" data-dbr-check="' + esc(r.kode) + '"' + checked + ' aria-label="Pilih ruangan ' + esc(r.nama) + '">' : '') +
                      '<div><p class="m-card-title">' + esc(r.nama) + '</p><p class="m-card-sub">' + esc(r.kode) + ' · ' + Number(r.terverifikasi) + '/' + Number(r.total_aset) + ' aset (' + pct + '%)</p></div>' +
                    '</div>' +
                    '<span class="badge ' + (pct >= 100 ? "badge-ok" : "badge-warn") + '">' + (pct >= 100 ? "Final" : "Draft") + '</span>' +
                  '</div>' +
                  '<div class="row-actions">' +
                    '<button type="button" class="btn btn-primary btn-sm" data-action="open-dbr-room" data-code="' + esc(r.kode) + '">' + (isMgr ? "Preview &amp; Cetak A4" : "Lihat DBR") + '</button>' +
                  '</div>' +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Ruangan tidak ditemukan.</p></div>') +
      '</div>';

    return (
      batchBanner +
      '<div class="toolbar" style="margin-bottom:12px">' +
        '<input id="dbrSearchInput" class="control" type="search" placeholder="Cari ruangan untuk cetak DBR..." value="' + esc(state.dbrQuery) + '">' +
      '</div>' +
      '<div class="section-head"><div><h2>Pilih Ruangan DBR</h2><p>2 langkah: pilih ruangan lalu cetak PDF A4.</p></div></div>' +
      desktopTable + mobileCards +
      (filtered.length > visible.length
        ? '<div style="margin-top:14px;text-align:center"><button type="button" class="btn btn-outline" data-action="more-dbr">Muat Lebih Banyak (' + (filtered.length - visible.length) + ' lagi)</button></div>'
        : '')
    );
  }

  function applyDbrScale() {
    const wrap = $("dbrSheetWrap");
    if (!wrap) return;
    const papers = wrap.querySelectorAll(".dbr-paper, .dbr-ojk-paper");
    if (!papers.length) return;
    const avail = Math.max(wrap.clientWidth - 24, 260);
    const scale = state.dbrFullZoom ? 1 : Math.min(1, avail / 794);
    papers.forEach((p) => { p.style.zoom = String(scale.toFixed(3)); });
  }

  function buildVerifUrl(kode) {
    return "https://logistikojkdiy-rgb.github.io/simetriapp/verifikasi.html?kode=" + encodeURIComponent(String(kode || "").trim().toUpperCase());
  }

  async function registerDocVerification(meta) {
    if (!state.sb || !meta || !meta.kode) return;
    try {
      await state.sb.rpc("daftar_verifikasi_dokumen_simetri", {
        p_kode_verifikasi: String(meta.kode).trim().toUpperCase(),
        p_jenis_dokumen: meta.jenis || "DOKUMEN",
        p_nomor_dokumen: meta.nomor || meta.kode,
        p_judul: meta.judul || "Dokumen Resmi SIMETRI OJK DIY",
        p_ruangan_atau_periode: meta.periode || "-",
        p_total_item: Number(meta.totalItem || 0),
        p_penandatangan_json: meta.signers || {},
        p_ringkasan: meta.ringkasan || "",
        p_salinan_html: meta.salinanHtml || null
      });
    } catch (_) {}
  }

  function getDbrAdminConfig() {
    const defaults = {
      leftLabel: "Analis Divisi Pengawasan Perilaku PUJK, Edukasi, Pelindungan Konsumen, Keuangan Daerah, dan Layanan Manajemen Strategis",
      leftName: "Gilang Erlangga Rangkuti",
      leftJabatan: "NIP. 01169",
      rightLabel: "Administrator Divisi Pengawasan Perilaku PUJK, Edukasi, Pelindungan Konsumen, Keuangan Daerah, dan Layanan Manajemen Strategis",
      rightName: "Agnes Deagita Ofani",
      rightJabatan: "NIP. 02242"
    };
    try {
      const raw = localStorage.getItem("simetri_dbr_config_v2");
      if (raw) return { ...defaults, ...JSON.parse(raw) };
    } catch (_) {}
    return defaults;
  }

  function saveDbrAdminConfig(cfg) {
    try {
      localStorage.setItem("simetri_dbr_config_v2", JSON.stringify(cfg));
    } catch (_) {}
  }

  function buildDbrPaperHtml(room, assets, nomorDbr, pct) {
    const cfg = getDbrAdminConfig();
    const sig = state.dbrSigners || cfg;
    const list = Array.isArray(assets) ? assets : [];
    const verifUrl = buildVerifUrl(nomorDbr);
    const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=72x72&margin=1&data=" + encodeURIComponent(verifUrl);
    const now = new Date();
    const tglId = now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const stampIso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") + " " + now.toTimeString().slice(0, 8);

    const fmtMerkTipe = (a) => {
      const parts = [a.nama_aset, a.merek, a.deskripsi_1].map((s) => String(s || "").trim()).filter(Boolean);
      const uniq = [];
      parts.forEach((p) => { if (!uniq.includes(p)) uniq.push(p); });
      return uniq.join(" / ") || "-";
    };

    // Kalkulasi tinggi baris presisi (mm aktual A4) agar 15+ item + penandatangan muat maksimal tanpa ruang kosong
    const rowHeightMm = (a) => {
      const namaLen = String(a.nama_aset || "").trim().length;
      const merkLen = fmtMerkTipe(a).length;
      const kodeLen = String(a.kode_inventaris || "").trim().length;
      const lines = Math.max(1, Math.ceil(namaLen / 26), Math.ceil(merkLen / 34), Math.ceil(kodeLen / 22));
      return 1.9 + lines * 3.05;
    };

    const pages = [];
    const maxBodyMm = 222;   // Area baris tabel halaman penuh A4
    const maxFinalMm = 176;  // Area baris tabel halaman terakhir bersama pernyataan + 2 TTD + QR (~58mm)
    let cur = [];
    let curMm = 0;
    list.forEach((a, idx) => {
      const h = rowHeightMm(a);
      if (cur.length && curMm + h > maxBodyMm) {
        pages.push(cur);
        cur = [];
        curMm = 0;
      }
      cur.push({ a, no: idx + 1 });
      curMm += h;
    });
    if (cur.length || !pages.length) {
      if (cur.length && curMm > maxFinalMm) {
        // Pindahkan seminimal mungkin baris ke halaman akhir agar halaman sebelumnya penuh rapi
        let keepMm = 0;
        let splitIdx = cur.length;
        for (let i = 0; i < cur.length; i++) {
          const h = rowHeightMm(cur[i].a);
          if (keepMm + h > maxFinalMm) { splitIdx = i; break; }
          keepMm += h;
        }
        splitIdx = Math.max(1, Math.min(cur.length - 1, splitIdx));
        pages.push(cur.slice(0, splitIdx));
        pages.push(cur.slice(splitIdx));
      } else {
        pages.push(cur);
      }
    }

    const totalPages = pages.length;
    return pages.map((pageRows, pIdx) => {
      const isLast = pIdx === totalPages - 1;
      const tbodyHtml = pageRows.length
        ? pageRows.map(({ a, no }) =>
            '<tr>' +
              '<td style="text-align:center">' + no + '</td>' +
              '<td class="mono" style="font-size:8.8px">' + esc(a.kode_inventaris) + '</td>' +
              '<td>' + esc(a.nama_aset) + '</td>' +
              '<td>' + esc(fmtMerkTipe(a)) + '</td>' +
              '<td style="text-align:center">' + esc(a.tahun_perolehan || "-") + '</td>' +
              '<td style="text-align:center">' + esc(a.pengguna_aset || "KOYK") + '</td>' +
              '<td style="text-align:center">1</td>' +
            '</tr>'
          ).join("")
        : '<tr><td colspan="7" style="text-align:center;padding:12px">Tidak ada aset aktif pada ruangan ini.</td></tr>';

      return (
        '<article class="dbr-ojk-paper">' +
          '<div class="dbr-ojk-head">' +
            '<img src="./logo-ojk.png" alt="Logo OJK">' +
            '<div class="dbr-ojk-title"><h2>DAFTAR BARANG RUANGAN</h2><div>BARANG MILIK OJK</div></div>' +
            '<div></div>' +
          '</div>' +
          '<div class="dbr-ojk-meta">' +
            '<div>' +
              '<div class="dbr-ojk-meta-row"><span>Unit Kerja</span><span>:</span><strong>KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</strong></div>' +
              '<div class="dbr-ojk-meta-row"><span>Kode Satker</span><span>:</span><span>213020000</span></div>' +
            '</div>' +
            '<div>' +
              '<div class="dbr-ojk-meta-row"><span>Nama Ruangan</span><span>:</span><strong>' + esc(room.nama) + '</strong></div>' +
              '<div class="dbr-ojk-meta-row"><span>Kode Ruangan</span><span>:</span><span>' + esc(room.kode) + '</span></div>' +
              '<div class="dbr-ojk-meta-row"><span>Total Aset</span><span>:</span><span>' + list.length + ' barang</span></div>' +
            '</div>' +
          '</div>' +
          '<table class="dbr-ojk-table">' +
            '<colgroup><col style="width:5%"><col style="width:20%"><col style="width:22%"><col style="width:27%"><col style="width:9%"><col style="width:9%"><col style="width:8%"></colgroup>' +
            '<thead><tr><th>No</th><th>Kode Registrasi</th><th>Nama Barang</th><th>Merk/Tipe</th><th>Tahun Perolehan</th><th>Penguasaan</th><th>Jumlah Barang</th></tr></thead>' +
            '<tbody>' + tbodyHtml + '</tbody>' +
          '</table>' +
          (isLast
            ? '<div class="dbr-ojk-notice">Tidak diperkenankan memindahkan barang-barang yang ada pada daftar ini tanpa sepengetahuan<br>Pimpinan Satuan Kerja dan Penanggungjawab Rekapitulasi Barang</div>' +
              '<div class="dbr-ojk-sign">' +
                '<div>' +
                  '<div>' + esc(sig.leftLabel || cfg.leftLabel) + '</div>' +
                  '<div class="dbr-ojk-sign-space"></div>' +
                  '<strong>' + esc(sig.leftName || cfg.leftName) + '</strong>' +
                  (sig.leftJabatan ? '<div>' + esc(sig.leftJabatan) + '</div>' : '') +
                '</div>' +
                '<div>' +
                  '<div>Yogyakarta, ' + esc(tglId) + '</div>' +
                  '<div>' + esc(sig.rightLabel || cfg.rightLabel) + '</div>' +
                  '<div class="dbr-ojk-sign-space"></div>' +
                  '<strong>' + esc(sig.rightName || cfg.rightName) + '</strong>' +
                  (sig.rightJabatan ? '<div>' + esc(sig.rightJabatan) + '</div>' : '') +
                '</div>' +
              '</div>'
            : '') +
          '<div class="dbr-ojk-bottom">' +
            (isLast
              ? '<div class="dbr-ojk-qr-wrap"><div class="dbr-ojk-qr-box"><img src="' + esc(qrSrc) + '" alt="Validasi DBR"><span>Validasi<br>DBR</span></div></div>'
              : '') +
            '<div class="dbr-ojk-foot">' +
              '<span>' + esc(nomorDbr) + ' - ' + esc(stampIso) + '</span>' +
              '<span>Page ' + (pIdx + 1) + ' of ' + totalPages + '</span>' +
              '<span></span>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function shortCatLabel(name) {
    return String(name || "").replace(/\s*\(Pungutan\)/gi, "").trim();
  }

  function viewCatalog() {
    const cat = state.catalogSummary;
    const total = cat ? Number(cat.total_aset || 0) : 0;
    const cats = cat && Array.isArray(cat.kategori) ? cat.kategori : [];
    const items = state.catalogAssets || [];

    const catChips =
      '<div class="scroll-tabs" role="tablist" aria-label="Kategori Katalog">' +
        '<button type="button" class="scroll-tab' + (!state.catalogCategory ? " active" : "") + '" data-action="cat-filter" data-cat="">' +
          ICONS.catalog + '<div class="scroll-tab-text"><strong>Semua Aset</strong><span>' + total.toLocaleString("id-ID") + ' unit</span></div>' +
        '</button>' +
        cats.slice(0, 10).map((k) =>
          '<button type="button" class="scroll-tab' + (state.catalogCategory === k.kategori ? " active" : "") + '" data-action="cat-filter" data-cat="' + esc(k.kategori) + '">' +
            ICONS.rooms + '<div class="scroll-tab-text"><strong>' + esc(shortCatLabel(k.kategori)) + '</strong><span>' + Number(k.total).toLocaleString("id-ID") + ' unit</span></div>' +
          '</button>'
        ).join("") +
      '</div>';

    const filters =
      '<div class="filter-panel">' +
        '<div class="filter-grid">' +
          '<input id="catalogSearchInput" class="control" type="search" placeholder="Cari nama, kode, merek..." value="' + esc(state.catalogQuery) + '">' +
          '<select id="catalogRoomSelect" class="control">' +
            '<option value="">Semua Ruangan</option>' +
            state.rooms.map((r) => '<option value="' + esc(r.kode) + '"' + (state.catalogRoom === r.kode ? " selected" : "") + '>' + esc(r.nama) + '</option>').join("") +
          '</select>' +
          '<select id="catalogCondSelect" class="control">' +
            '<option value="">Semua Kondisi</option>' +
            '<option value="Baik"' + (state.catalogCondition === "Baik" ? " selected" : "") + '>Baik</option>' +
            '<option value="Rusak Ringan"' + (state.catalogCondition === "Rusak Ringan" ? " selected" : "") + '>Rusak Ringan</option>' +
            '<option value="Rusak Berat"' + (state.catalogCondition === "Rusak Berat" ? " selected" : "") + '>Rusak Berat</option>' +
          '</select>' +
          '<select id="catalogPhotoSelect" class="control">' +
            '<option value="">Semua Foto</option>' +
            '<option value="ada"' + (state.catalogPhotoFilter === "ada" ? " selected" : "") + '>Sudah Berfoto</option>' +
            '<option value="belum"' + (state.catalogPhotoFilter === "belum" ? " selected" : "") + '>Belum Berfoto</option>' +
          '</select>' +
        '</div>' +
      '</div>';

    const grid = items.length
      ? '<div class="catalog-grid">' + items.map((a) => {
          const thumbUrl = a.foto_utama_path ? state.catalogThumbs[a.foto_utama_path] : "";
          const condCls = a.kondisi === "Baik" ? "badge-ok" : a.kondisi === "Rusak Ringan" ? "badge-warn" : "badge-danger";
          const opCls = a.status_opname === "Terverifikasi" ? "badge-ok" : "badge-info";
          return (
            '<div class="catalog-card" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">' +
              '<div class="catalog-thumb">' +
                (thumbUrl
                  ? '<img src="' + esc(thumbUrl) + '" alt="' + esc(a.nama_aset) + '" loading="lazy">'
                  : '<div class="catalog-thumb-empty">' + (ICONS.media || "") + '<span>Belum ada foto</span></div>') +
              '</div>' +
              '<div class="catalog-body">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<span class="badge ' + condCls + '">' + esc(a.kondisi || "-") + '</span>' +
                  '<span class="badge ' + opCls + '">' + esc(a.status_opname || "-") + '</span>' +
                '</div>' +
                '<h3 class="catalog-title">' + esc(a.nama_aset) + '</h3>' +
                '<div class="catalog-code">' + esc(a.kode_inventaris) + '</div>' +
                '<div class="catalog-meta">' +
                  '<span>' + esc(a.nama_ruangan || a.kode_ruangan) + '</span>' +
                  '<span>' + esc(a.tahun_perolehan || "-") + '</span>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join("") + '</div>'
      : '<div class="card empty-state"><p>Tidak ada aset yang cocok dengan filter katalog.</p></div>';

    return (
      '<div class="section-head">' +
        '<div><h2>Katalog Visual Aset</h2><p>Klik kartu aset untuk lihat atau unggah 1–3 foto</p></div>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="export-table" data-table="aset">Ekspor CSV</button>' +
      '</div>' +
      catChips + filters + grid +
      (items.length >= state.catalogLimit
        ? '<div style="margin-top:14px;text-align:center"><button type="button" class="btn btn-outline" data-action="more-catalog">Muat Lebih Banyak (+24)</button></div>'
        : '')
    );
  }

  function viewMonitor() {
    const q = state.monitorQuery.toLowerCase();
    const sf = state.monitorStatusFilter;
    const allRooms = state.rooms || [];
    const totalDone = allRooms.reduce((s, r) => s + Number(r.terverifikasi || 0), 0);
    const totalAssets = allRooms.reduce((s, r) => s + Number(r.total_aset || 0), 0);
    const countDone = allRooms.filter((r) => Number(r.persentase || 0) >= 100).length;
    const countRun = allRooms.filter((r) => { const p = Number(r.persentase || 0); return p > 0 && p < 100; }).length;
    const countWait = allRooms.filter((r) => Number(r.persentase || 0) <= 0).length;

    const zones = {};
    allRooms.forEach((r) => {
      const z = String(r.kode || "00").slice(0, 2);
      if (!zones[z]) zones[z] = { zone: z, total: 0, done: 0, rooms: 0 };
      zones[z].total += Number(r.total_aset || 0);
      zones[z].done += Number(r.terverifikasi || 0);
      zones[z].rooms += 1;
    });
    const zoneList = Object.values(zones).sort((a, b) => a.zone.localeCompare(b.zone)).slice(0, 8);

    const sorted = allRooms
      .filter((r) => {
        if (q && !(r.kode + " " + r.nama).toLowerCase().includes(q)) return false;
        const p = Number(r.persentase || 0);
        if (sf === "done") return p >= 100;
        if (sf === "run") return p > 0 && p < 100;
        if (sf === "wait") return p <= 0;
        return true;
      })
      .slice()
      .sort((a, b) => Number(b.persentase) - Number(a.persentase));
    const visible = sorted.slice(0, state.monitorLimit);

    return (
      '<div class="grid g4" style="margin-bottom:14px">' +
        '<div class="card kpi-box"><span>Selesai 100%</span><strong>' + countDone + '</strong></div>' +
        '<div class="card kpi-box"><span>Sedang Berjalan</span><strong>' + countRun + '</strong></div>' +
        '<div class="card kpi-box"><span>Belum Mulai</span><strong>' + countWait + '</strong></div>' +
        '<div class="card kpi-box"><span>Aset Terverifikasi</span><strong>' + totalDone.toLocaleString("id-ID") + ' / ' + totalAssets.toLocaleString("id-ID") + '</strong></div>' +
      '</div>' +
      (zoneList.length
        ? collapseWrap(
            "Progres per Zona / Lantai",
            state.realtimeConnected ? '<span class="live-dot">Live</span>' : "",
            '<div class="grid g2">' +
              zoneList.map((z) => {
                const zp = z.total ? Math.round((z.done / z.total) * 100) : 0;
                return (
                  '<div style="padding:8px 10px;border-radius:8px;background:var(--surface-subtle)">' +
                    '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><strong>Zona ' + esc(z.zone) + ' (' + z.rooms + ' ruang)</strong><span>' + z.done + '/' + z.total + ' (' + zp + '%)</span></div>' +
                    '<div class="progress-bar' + (zp >= 100 ? " ok" : "") + '"><span style="width:' + Math.min(zp, 100) + '%"></span></div>' +
                  '</div>'
                );
              }).join("") +
            '</div>',
            true
          )
        : '') +
      '<div class="toolbar" style="margin-bottom:10px">' +
        '<input id="monitorSearchInput" class="control" type="search" placeholder="Cari ruangan di monitoring..." value="' + esc(state.monitorQuery) + '">' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="refresh">Segarkan</button>' +
      '</div>' +
      '<div class="chip-row">' +
        '<button type="button" class="chip-btn' + (!sf ? " active" : "") + '" data-action="mon-filter" data-status="">Semua (' + allRooms.length + ')</button>' +
        '<button type="button" class="chip-btn' + (sf === "done" ? " active" : "") + '" data-action="mon-filter" data-status="done">Selesai (' + countDone + ')</button>' +
        '<button type="button" class="chip-btn' + (sf === "run" ? " active" : "") + '" data-action="mon-filter" data-status="run">Berjalan (' + countRun + ')</button>' +
        '<button type="button" class="chip-btn' + (sf === "wait" ? " active" : "") + '" data-action="mon-filter" data-status="wait">Belum (' + countWait + ')</button>' +
      '</div>' +
      '<div class="grid g3">' +
        (visible.length
          ? visible.map((r) => {
              const pct = Number(r.persentase || 0);
              return (
                '<div class="card">' +
                  '<div class="row-actions" style="justify-content:space-between">' +
                    '<span class="badge ' + (pct >= 100 ? "badge-ok" : pct > 0 ? "badge-warn" : "") + '">' + pct + '%</span>' +
                    '<span style="font-size:11px;color:var(--ink-muted)">' + esc(r.kode) + '</span>' +
                  '</div>' +
                  '<h3 style="margin:8px 0 4px;font-size:14px">' + esc(r.nama) + '</h3>' +
                  '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">' + Number(r.terverifikasi) + ' / ' + Number(r.total_aset) + ' aset</p>' +
                  '<div class="progress-bar' + (pct >= 100 ? " ok" : "") + '" style="margin-bottom:10px"><span style="width:' + Math.min(pct, 100) + '%"></span></div>' +
                  '<div class="row-actions">' +
                    '<button type="button" class="btn btn-soft btn-sm" data-action="open-dbr-room" data-code="' + esc(r.kode) + '">DBR</button>' +
                  '</div>' +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Belum ada data.</p></div>') +
      '</div>' +
      (sorted.length > visible.length
        ? '<div style="margin-top:14px;text-align:center"><button type="button" class="btn btn-outline" data-action="more-monitor">Muat Lebih Banyak (' + (sorted.length - visible.length) + ' lagi)</button></div>'
        : '')
    );
  }

  function viewUsers() {
    const q = state.userQuery.toLowerCase();
    const list = state.usersList.filter((u) => !q || (u.nama + " " + u.email + " " + (u.nip || "")).toLowerCase().includes(q));

    const desktopTable =
      '<div class="desktop-only-table table-wrap"><table class="table">' +
        '<thead><tr><th>Nama &amp; NIP</th><th>Email</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead>' +
        '<tbody>' +
          (list.length
            ? list.map((u) => {
                const badgeCls = u.status === "aktif" ? "badge-ok" : u.status === "nonaktif" ? "badge-danger" : "badge-warn";
                return (
                  '<tr>' +
                    '<td><strong>' + esc(u.nama) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(u.nip || "-") + '</span></td>' +
                    '<td>' + esc(u.email) + '</td>' +
                    '<td><span class="badge badge-info">' + esc(ROLE_LABELS[u.peran] || u.peran) + '</span></td>' +
                    '<td><span class="badge ' + badgeCls + '">' + esc(u.status) + '</span></td>' +
                    '<td>' +
                      (u.id !== state.user.id && (state.user.peran === "super_admin" || (u.peran !== "super_admin" && u.peran !== "supervisor"))
                        ? '<div class="action-strip">' +
                            actionIconBtn("edit", 'data-action="open-edit-user" data-id="' + esc(u.id) + '"', "Edit") +
                            actionIconBtn("del", 'data-action="open-hard-delete" data-entity="pengguna" data-id="' + esc(u.id) + '" data-label="' + esc(u.nama + ' (' + u.email + ')') + '"', "Hapus") +
                          '</div>'
                        : '<span style="font-size:12px;color:var(--ink-muted)">' + (u.id === state.user.id ? "Akun Anda" : "Terlindungi") + '</span>') +
                    '</td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="5" class="empty-state">Tidak ada pengguna.</td></tr>') +
        '</tbody></table></div>';

    const mobileCards =
      '<div class="mobile-card-list">' +
        (list.length
          ? list.map((u) => {
              const badgeCls = u.status === "aktif" ? "badge-ok" : u.status === "nonaktif" ? "badge-danger" : "badge-warn";
              return (
                '<div class="m-card">' +
                  '<div class="m-card-top">' +
                    '<div><p class="m-card-title">' + esc(u.nama) + '</p><p class="m-card-sub">' + esc(u.email) + ' · NIP: ' + esc(u.nip || "-") + '</p></div>' +
                    '<span class="badge ' + badgeCls + '">' + esc(u.status) + '</span>' +
                  '</div>' +
                  '<div class="row-actions" style="justify-content:space-between">' +
                    '<span class="badge badge-info">' + esc(ROLE_LABELS[u.peran] || u.peran) + '</span>' +
                    (u.id !== state.user.id && (state.user.peran === "super_admin" || (u.peran !== "super_admin" && u.peran !== "supervisor"))
                      ? '<div class="action-strip wrap">' +
                          actionIconBtn("edit", 'data-action="open-edit-user" data-id="' + esc(u.id) + '"', "Edit") +
                          actionIconBtn("del", 'data-action="open-hard-delete" data-entity="pengguna" data-id="' + esc(u.id) + '" data-label="' + esc(u.nama + ' (' + u.email + ')') + '"', "Hapus") +
                        '</div>'
                      : '<span style="font-size:12px;color:var(--ink-muted)">' + (u.id === state.user.id ? "Akun Anda" : "Terlindungi") + '</span>') +
                  '</div>' +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Tidak ada pengguna.</p></div>') +
      '</div>';

    const pending = (state.usersList || []).filter((u) => u.status === "menunggu");
    const pendingHtml = pending.length
      ? collapseWrap(
          "Antrean Persetujuan Akun Baru",
          '<span class="badge badge-warn">' + pending.length + ' menunggu</span>',
          '<div class="grid g2">' + pending.map((u) =>
            '<div class="card" style="box-shadow:none;border-color:var(--accent-border)">' +
              '<div class="row-actions" style="justify-content:space-between">' +
                '<strong>' + esc(u.nama) + '</strong>' +
                '<span class="badge badge-warn">Menunggu</span>' +
              '</div>' +
              '<p style="margin:4px 0 8px;font-size:12px;color:var(--ink-muted)">' + esc(u.email) + ' · ID: ' + esc(u.id_simetri || u.nip || "-") + '</p>' +
              '<div class="action-strip wrap">' +
                actionIconBtn("ok", 'data-action="approve-user-quick" data-id="' + esc(u.id) + '"', "Setujui & Aktifkan") +
                actionIconBtn("edit", 'data-action="open-edit-user" data-id="' + esc(u.id) + '"', "Atur Peran") +
              '</div>' +
            '</div>'
          ).join("") + '</div>',
          true
        )
      : "";

    return (
      pendingHtml +
      '<div class="toolbar" style="margin-bottom:12px">' +
        '<input id="userSearchInput" class="control" type="search" placeholder="Cari nama, email, atau ID SIMETRI..." value="' + esc(state.userQuery) + '">' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="refresh">Segarkan</button>' +
      '</div>' +
      desktopTable + mobileCards
    );
  }

  function viewAdmin() {
    const q = state.auditQuery.toLowerCase();
    const logs = state.auditLogs.filter((l) => !q || (l.aktor_email + " " + l.aksi + " " + (l.target_id || "") + " " + (l.ringkasan || "")).toLowerCase().includes(q));
    const isSuper = state.user.peran === "super_admin";
    const isMgr = isManagerRole();
    const draft = state.importDraft;
    const batches = state.importBatches || [];

    const importReplaceSection = isMgr
      ? collapseWrap(
          "Export, Import & Smart Replace Master Aset (.xlsx Template Baku)",
          draft
            ? '<span class="badge badge-warn">Draft: ' + draft.rows.length + ' baris</span>'
            : '<span class="badge badge-info">Backup &amp; Rollback Ready</span>',
          '<div class="grid g2" style="margin-bottom:12px">' +
            '<div class="card" style="box-shadow:none">' +
              '<h3 style="margin:0 0 4px;font-size:14px">1. Unduh Template &amp; Arsip Sebelumnya</h3>' +
              '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">Unduh data tahun/periode berjalan sebagai Template Baku 4-sheet (.xlsx: Master Aset, Ruangan, Histori Lokasi, Panduan Kolom) sebelum mengedit kode atau mengganti data.</p>' +
              '<div class="action-strip wrap">' +
                actionIconBtn("download", 'data-action="export-master-xlsx"', "Unduh Master & Template (.xlsx)") +
                actionIconBtn("ok", 'data-action="backup-before-import"', "Simpan Snapshot & Unduh Backup") +
              '</div>' +
              (state.importBackupReady
                ? '<div style="margin-top:8px;font-size:11.5px;color:var(--ok);font-weight:600">Snapshot cadangan tersimpan di Supabase &amp; terunduh. Aman untuk Smart Replace.</div>'
                : '<div style="margin-top:8px;font-size:11.5px;color:var(--ink-muted)">Mode <strong>Smart Replace</strong> mewajibkan simpan snapshot cadangan terlebih dahulu.</div>') +
            '</div>' +
            '<div class="card" style="box-shadow:none">' +
              '<h3 style="margin:0 0 4px;font-size:14px">2. Upload Excel Sesuai Template Baku</h3>' +
              '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">Kolom wajib: <span class="mono">kode_inventaris, nama_aset, kode_ruangan, nama_ruangan, kondisi, jumlah</span>. Pertahankan kolom <span class="mono">id_sistem</span> untuk ubah kode tanpa duplikat.</p>' +
              '<div class="row-actions" style="margin-bottom:8px;flex-wrap:wrap">' +
                '<select id="importModeSel" class="control" style="max-width:210px;min-height:38px">' +
                  '<option value="merge"' + (state.importMode === "merge" ? " selected" : "") + '>Merge / Update &amp; Tambah</option>' +
                  '<option value="smart_replace"' + (state.importMode === "smart_replace" ? " selected" : "") + '>Smart Replace (Ganti Total Aman)</option>' +
                '</select>' +
                '<label class="akses-item"><input type="checkbox" id="importResetOpnameChk"' + (state.importResetOpname ? " checked" : "") + '><span>Reset Opname ke Belum Dipindai</span></label>' +
              '</div>' +
              '<input id="importAssetXlsxInput" type="file" accept=".xlsx,.xls" class="hidden">' +
              '<div class="action-strip wrap">' +
                '<label for="importAssetXlsxInput" class="btn-icon-mini tone-info" style="cursor:pointer">' +
                  '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' +
                  '<span>Pilih File Template .xlsx</span>' +
                '</label>' +
                (draft ? actionIconBtn("cancel", 'data-action="clear-import-draft"', "Bersihkan Draft") : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          (draft
            ? '<div class="card" style="box-shadow:none;border-color:var(--accent-border);background:#fff9fa;margin-bottom:12px">' +
                '<div class="row-actions" style="justify-content:space-between;margin-bottom:8px">' +
                  '<div><strong>Pratinjau Selisih (Dry-Run Diff): ' + esc(draft.fileName) + '</strong><p style="margin:2px 0 0;font-size:11.5px;color:var(--ink-muted)">Validasi header Template Baku lulus.</p></div>' +
                  '<div class="action-strip wrap">' +
                    (state.importMode === "smart_replace" && !state.importBackupReady
                      ? actionIconBtn("ok", 'data-action="backup-before-import"', "Wajib Backup Dulu")
                      : '') +
                    '<button type="button" class="btn-icon-mini tone-primary" data-action="execute-import-aset"' + ((state.importMode === "smart_replace" && !state.importBackupReady) || draft.stats.duplikat > 0 ? " disabled" : "") + '><span>Terapkan (' + draft.rows.length + ' Aset)</span></button>' +
                  '</div>' +
                '</div>' +
                '<div class="kpi-strip" style="margin-bottom:10px">' +
                  '<div class="kpi-box"><span>Aset Baru</span><strong>+' + draft.stats.baru + '</strong></div>' +
                  '<div class="kpi-box"><span>Diperbarui</span><strong>~' + draft.stats.ubah + '</strong></div>' +
                  '<div class="kpi-box"><span>Ubah Kode / Ruang</span><strong>' + (draft.stats.gantiKode + draft.stats.pindahRuang) + '</strong></div>' +
                  '<div class="kpi-box"><span>' + (state.importMode === "smart_replace" ? "Diarsipkan" : "Ruangan Baru") + '</span><strong>' + (state.importMode === "smart_replace" ? ("-" + draft.stats.arsip) : ("+" + draft.stats.ruanganBaru)) + '</strong></div>' +
                '</div>' +
                (draft.stats.duplikat > 0 ? '<div style="padding:8px;border-radius:6px;background:var(--danger-bg);color:var(--danger);font-size:12px;margin-bottom:8px">Ditemukan <strong>' + draft.stats.duplikat + '</strong> kode_inventaris duplikat di file: ' + esc(draft.dupSample.join(", ")) + '. Perbaiki sebelum menerapkan.</div>' : '') +
                '<div class="table-wrap"><table class="excel-table">' +
                  '<thead><tr><th>No</th><th>Aksi</th><th>Kode Inventaris</th><th>Nama Aset</th><th>Ruangan</th><th>Kondisi</th></tr></thead>' +
                  '<tbody>' +
                    draft.preview.slice(0, 12).map((p, idx) =>
                      '<tr><td>' + (idx + 1) + '</td><td><span class="badge ' + (p.badge || "badge-info") + '">' + esc(p.opLabel) + '</span></td><td class="mono">' + esc(p.kode) + '</td><td>' + esc(p.nama) + '</td><td>' + esc(p.ruang) + '</td><td>' + esc(p.kondisi) + '</td></tr>'
                    ).join("") +
                  '</tbody>' +
                '</table></div>' +
              '</div>'
            : '') +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:8px;flex-wrap:wrap">' +
            '<strong style="font-size:13px">Riwayat Batch Impor, Snapshot &amp; Manajemen Ruangan</strong>' +
            '<div class="action-strip wrap">' +
              actionIconBtn("dbr", 'data-action="clean-empty-rooms"', "Nonaktifkan Ruangan Kosong") +
              actionIconBtn("edit", 'data-action="open-merge-room"', "Gabung / Pindah Ruangan") +
            '</div>' +
          '</div>' +
          (batches.length
            ? '<div class="table-wrap"><table class="excel-table">' +
                '<thead><tr><th>Waktu</th><th>Mode</th><th>Berkas</th><th>Ringkasan</th><th>Aktor</th><th>Status</th><th>Aksi</th></tr></thead>' +
                '<tbody>' +
                  batches.map((b) =>
                    '<tr>' +
                      '<td>' + esc(localDateWib(b.dibuat_pada)) + '</td>' +
                      '<td><span class="badge badge-info">' + esc(cleanLabel(b.mode_impor)) + '</span></td>' +
                      '<td>' + esc(b.nama_berkas || "-") + '</td>' +
                      '<td style="font-size:11.5px">+' + b.jumlah_baru + ' baru · ~' + b.jumlah_ubah + ' ubah · ' + b.jumlah_ganti_kode + ' ganti kode · -' + b.jumlah_arsip + ' arsip</td>' +
                      '<td>' + esc(b.aktor_nama) + '</td>' +
                      '<td><span class="badge ' + (b.status === "dibatalkan_rollback" ? "badge-warn" : "badge-ok") + '">' + esc(cleanLabel(b.status)) + '</span></td>' +
                      '<td><div class="action-strip">' +
                        (b.snapshot_storage_path ? actionIconBtn("download", 'data-action="download-snapshot-xlsx" data-path="' + esc(b.snapshot_storage_path) + '" data-name="' + esc(b.nama_berkas || "snapshot") + '"', "Unduh Backup") : '') +
                        (b.snapshot_storage_path && b.status === "selesai" ? actionIconBtn("revisi", 'data-action="rollback-import-batch" data-id="' + esc(b.id) + '" data-path="' + esc(b.snapshot_storage_path) + '" data-name="' + esc(b.nama_berkas || "batch") + '"', "Rollback") : '') +
                      '</div></td>' +
                    '</tr>'
                  ).join("") +
                '</tbody></table></div>'
            : '<div style="font-size:12px;color:var(--ink-muted)">Belum ada riwayat impor/replace massal.</div>'),
          true
        )
      : '';

    const desktopTable =
      '<div class="desktop-only-table table-wrap"><table class="table">' +
        '<thead><tr><th>Waktu</th><th>Aktor</th><th>Aksi</th><th>Target</th><th>Ringkasan</th><th>Detail</th></tr></thead>' +
        '<tbody>' +
          (logs.length
            ? logs.map((l) => {
                const isDel = l.aksi === "HARD_DELETE";
                const hasSnap = l.metadata && l.metadata.snapshot;
                return (
                  '<tr>' +
                    '<td>' + esc(localDateWib(l.dibuat_pada)) + '</td>' +
                    '<td>' + esc(l.aktor_email) + '</td>' +
                    '<td><span class="badge ' + (isDel ? "badge-danger" : "badge-info") + '">' + esc(l.aksi) + '</span></td>' +
                    '<td class="mono" style="font-size:11px">' + esc(l.entitas || "-") + '<br>' + esc(l.target_id || "-") + '</td>' +
                    '<td>' + esc(l.ringkasan || "-") + '</td>' +
                    '<td>' + (hasSnap ? '<button type="button" class="btn btn-outline btn-sm" data-action="open-audit-snapshot" data-id="' + esc(l.id) + '">Snapshot</button>' : '-') + '</td>' +
                  '</tr>'
                );
              }).join("")
            : '<tr><td colspan="6" class="empty-state">Belum ada log audit.</td></tr>') +
        '</tbody></table></div>';

    const mobileCards =
      '<div class="mobile-card-list">' +
        (logs.length
          ? logs.slice(0, 30).map((l) => {
              const isDel = l.aksi === "HARD_DELETE";
              const hasSnap = l.metadata && l.metadata.snapshot;
              return (
                '<div class="m-card">' +
                  '<div class="m-card-top">' +
                    '<span class="badge ' + (isDel ? "badge-danger" : "badge-info") + '">' + esc(l.aksi) + '</span>' +
                    '<span style="font-size:11px;color:var(--ink-muted)">' + esc(localDateWib(l.dibuat_pada)) + '</span>' +
                  '</div>' +
                  '<p class="m-card-title">' + esc(l.entitas || "-") + ' · ' + esc(l.target_id || "-") + '</p>' +
                  '<p class="m-card-sub">' + esc(l.ringkasan || "-") + ' · ' + esc(l.aktor_email) + '</p>' +
                  (hasSnap ? '<div class="row-actions" style="margin-top:6px"><button type="button" class="btn btn-outline btn-sm" data-action="open-audit-snapshot" data-id="' + esc(l.id) + '">Lihat Snapshot</button></div>' : '') +
                '</div>'
              );
            }).join("")
          : '<div class="card empty-state"><p>Belum ada log audit.</p></div>') +
      '</div>';

    return (
      collapseWrap(
        "Periode Opname & Kontrol Administrasi",
        '<span class="badge badge-ok">Aktif</span>',
        '<div class="grid g2">' +
          '<div class="card" style="box-shadow:none">' +
            '<span class="badge badge-ok">Periode Aktif</span>' +
            '<h3 style="margin:8px 0 4px;font-size:15px">' + esc(state.activePeriod ? state.activePeriod.nama : "Opname Berjalan") + '</h3>' +
            '<p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">Kelola pergantian semester atau reset status opname.</p>' +
            (isSuper ? '<button type="button" class="btn btn-primary btn-sm" data-action="open-new-period">Mulai Periode Baru</button>' : '<span style="font-size:12px;color:var(--ink-muted)">Khusus Super Admin</span>') +
          '</div>' +
          '<div class="card" style="box-shadow:none">' +
            '<h3 style="margin:0 0 4px;font-size:15px">Kontrol Pengelolaan</h3>' +
            '<p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">Kelola akun pegawai, penandatangan DBR, dan uji koneksi.</p>' +
            '<div class="row-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="route" data-page="users">Kelola Pengguna</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="open-admin-dbr-signers">Penandatangan DBR</button>' +
              '<button type="button" class="btn btn-soft btn-sm" data-action="run-diagnostic">Uji Sistem</button>' +
            '</div>' +
          '</div>' +
        '</div>',
        true
      ) +
      importReplaceSection +
      collapseWrap(
        "Pusat Ekspor Data (CSV Siap Excel)",
        '<span class="badge badge-info">9 tabel</span>',
        '<p style="margin:0 0 12px;font-size:12px;color:var(--ink-muted)">Unduh seluruh data operasional dengan proteksi anti-formula injection.</p>' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="export-table" data-table="aset">Master Aset</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="riwayat_lokasi_aset">Histori Lokasi Aset</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="log_scan">Riwayat Scan</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="pengajuan">Pengajuan</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="ruangan">Ruangan</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="pengguna">Pengguna</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="meep_inspeksi">Inspeksi MEEP</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="logbook_pegawai">Logbook Pegawai</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="export-table" data-table="log_audit">Log Audit</button>' +
        '</div>',
        true
      ) +
      collapseWrap(
        "Log Audit Aktivitas",
        '<span class="badge badge-info">' + logs.length + ' entri</span>',
        '<div class="toolbar" style="margin-bottom:12px">' +
          '<input id="auditSearchInput" class="control" type="search" placeholder="Filter aksi, email, atau kode aset..." value="' + esc(state.auditQuery) + '">' +
        '</div>' +
        desktopTable + mobileCards,
        false
      )
    );
  }

  function matchDateRange(isoStr, preset, fromStr, toStr) {
    if (!isoStr) return false;
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return false;
    const now = new Date();
    if (preset === "hari") {
      return d.toDateString() === now.toDateString();
    }
    if (preset === "minggu") {
      const diff = (now.getTime() - d.getTime()) / 86400000;
      return diff >= 0 && diff <= 7;
    }
    if (preset === "bulan") {
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }
    if (fromStr) {
      const f = new Date(fromStr + "T00:00:00");
      if (d < f) return false;
    }
    if (toStr) {
      const t = new Date(toStr + "T23:59:59");
      if (d > t) return false;
    }
    return true;
  }

  function renderDateFilterBar(prefix, preset, fromVal, toVal) {
    return (
      '<div class="pill-rail">' +
        [["hari", "Hari Ini"], ["minggu", "7 Hari"], ["bulan", "Bulan Ini"], ["semua", "Semua"]].map((p) =>
          '<button type="button" class="chip-btn' + (preset === p[0] ? " active" : "") + '" data-action="' + prefix + '-preset" data-val="' + p[0] + '">' + p[1] + '</button>'
        ).join("") +
      '</div>' +
      '<div class="date-range-grid">' +
        '<label class="date-field"><span>Dari Tanggal</span><input id="' + prefix + 'FromInput" class="control" type="date" value="' + esc(fromVal || "") + '"></label>' +
        '<label class="date-field"><span>Sampai Tanggal</span><input id="' + prefix + 'ToInput" class="control" type="date" value="' + esc(toVal || "") + '"></label>' +
      '</div>'
    );
  }

  function viewMeep() {
    const tab = state.meepTab || "laporan";
    const cats = state.meepCategories || [];
    const pts = state.meepPoints || [];
    const sum = state.meepSummary || { rencana: [], temuan: [] };
    const isMgr = state.user.peran === "super_admin" || state.user.peran === "supervisor";
    const subTabs =
      '<div class="scroll-tabs" role="tablist" aria-label="Menu Ceklis dan Logbook">' +
        '<button type="button" class="scroll-tab' + (tab === "ceklist" ? " active" : "") + '" data-action="meep-tab" data-tab="ceklist">' +
          ICONS.meep + '<div class="scroll-tab-text"><strong>Ceklis MEEP</strong><span>Perangkat, fasilitas &amp; logsheet</span></div>' +
        '</button>' +
        '<button type="button" class="scroll-tab' + (tab === "laporan" ? " active" : "") + '" data-action="meep-tab" data-tab="laporan">' +
          ICONS.logbook + '<div class="scroll-tab-text"><strong>Laporan Kerja</strong><span>Kegiatan harian, foto &amp; biaya</span></div>' +
        '</button>' +
        '<button type="button" class="scroll-tab' + (tab === "rencana" ? " active" : "") + '" data-action="meep-tab" data-tab="rencana">' +
          ICONS.dbr + '<div class="scroll-tab-text"><strong>Arsip &amp; Cetak</strong><span>Rekap, laporan PDF &amp; rencana</span></div>' +
        '</button>' +
        (isMgr
          ? '<button type="button" class="scroll-tab' + (tab === "kelola" ? " active" : "") + '" data-action="meep-tab" data-tab="kelola">' +
              ICONS.admin + '<div class="scroll-tab-text"><strong>Daftar Titik</strong><span>Kelola perangkat &amp; QR</span></div>' +
            '</button>'
          : '') +
      '</div>';

    if (tab === "laporan") {
      const laps = (state.laporanList || []).filter((l) => {
        if (!matchDateRange(l.tanggal || l.dibuat_pada, state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo)) return false;
        if (state.laporanStatusFilter && l.status !== state.laporanStatusFilter) return false;
        return true;
      });
      const totalBiaya = laps.reduce((acc, l) => acc + (Array.isArray(l.laporan_kerja_biaya) ? l.laporan_kerja_biaya.reduce((s, b) => s + Number(b.jumlah_rp || 0), 0) : 0), 0);

      const topActions =
        '<div class="section-head" style="margin-top:0">' +
          '<div><h2>Laporan Kerja Teknisi &amp; Petugas</h2><p>' + laps.length + ' laporan · Total biaya: Rp ' + totalBiaya.toLocaleString("id-ID") + '</p></div>' +
          '<div class="row-actions">' +
            (isMgr
              ? '<button type="button" class="btn btn-outline btn-sm" data-action="open-laporan-ojk-preview">Preview OJK</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-action="export-laporan-word">Word</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-action="export-laporan-excel">Excel</button>'
              : '') +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-new-laporan">+ Laporan Baru</button>' +
          '</div>' +
        '</div>' +
        '<div class="filter-panel">' +
          renderDateFilterBar("meep", state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo) +
          '<div class="filter-bar-row">' +
            '<div class="pill-rail" style="flex:1;min-width:0">' +
              [["", "Semua"], ["Draf", "Draf"], ["Diajukan", "Diajukan"], ["Revisi", "Revisi"], ["Disetujui", "Disetujui"]].map((s) =>
                '<button type="button" class="chip-btn' + (state.laporanStatusFilter === s[0] ? " active" : "") + '" data-action="lk-status-filter" data-val="' + s[0] + '">' + s[1] + '</button>'
              ).join("") +
            '</div>' +
            '<div class="segmented-toggle" role="group" aria-label="Mode Tampilan">' +
              '<button type="button" class="seg-btn' + (state.laporanViewMode === "table" ? " active" : "") + '" data-action="lk-view-mode" data-val="table">' + ICONS.dbr + '<span>Tabel</span></button>' +
              '<button type="button" class="seg-btn' + (state.laporanViewMode === "card" ? " active" : "") + '" data-action="lk-view-mode" data-val="card">' + ICONS.catalog + '<span>Kartu</span></button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const cardList = laps.length
        ? '<div class="grid g2">' + laps.map((l) => {
            const fCount = Array.isArray(l.laporan_kerja_foto) ? l.laporan_kerja_foto.length : 0;
            const bSum = Array.isArray(l.laporan_kerja_biaya) ? l.laporan_kerja_biaya.reduce((s, b) => s + Number(b.jumlah_rp || 0), 0) : 0;
            const stCls = l.status === "Disetujui" ? "badge-ok" : l.status === "Revisi" ? "badge-warn" : l.status === "Diajukan" ? "badge-info" : "";
            const canEdit = isMgr || (l.petugas_id === state.user.id && (l.status === "Draf" || l.status === "Revisi"));
            return (
              '<div class="card">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<span class="mono" style="font-size:11px;font-weight:700;color:var(--accent)">' + esc(l.nomor_laporan) + '</span>' +
                  '<span class="badge ' + stCls + '">' + esc(l.status) + '</span>' +
                '</div>' +
                '<h3 style="margin:8px 0 4px;font-size:14.5px">' + esc(l.jenis_pekerjaan) + ' · ' + esc(l.lokasi) + '</h3>' +
                '<p style="margin:0 0 6px;font-size:12px;color:var(--ink-muted)">' + esc(l.petugas_nama) + ' · ' + esc(l.tanggal) + ' (' + esc(l.jam_mulai) + (l.jam_selesai ? ' - ' + esc(l.jam_selesai) : '') + ')</p>' +
                '<p style="margin:0 0 8px;font-size:12.5px">' + esc(l.uraian_kegiatan) + '</p>' +
                (l.catatan_reviewer ? '<div style="padding:8px;border-radius:6px;background:var(--warn-bg);color:var(--warn);font-size:12px;margin-bottom:8px"><strong>Catatan:</strong> ' + esc(l.catatan_reviewer) + '</div>' : '') +
                '<div class="row-actions" style="justify-content:space-between;margin-top:auto">' +
                  '<span style="font-size:11.5px;color:var(--ink-muted)">' + fCount + ' foto' + (bSum > 0 ? ' · Rp ' + bSum.toLocaleString("id-ID") : '') + '</span>' +
                  '<div class="action-strip wrap">' +
                    (canEdit ? actionIconBtn("edit", 'data-action="edit-laporan" data-id="' + esc(l.id) + '"', "Edit") : '') +
                    (isMgr && l.status === "Diajukan" ? actionIconBtn("review", 'data-action="open-review-laporan" data-id="' + esc(l.id) + '"', "Review") : '') +
                    (isMgr && l.status === "Disetujui" ? actionIconBtn("revisi", 'data-action="open-review-laporan" data-id="' + esc(l.id) + '" data-mode="revisi"', "Revisi") : '') +
                    (isMgr ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="laporan_kerja" data-id="' + esc(l.id) + '" data-label="' + esc(l.nomor_laporan + ' - ' + l.jenis_pekerjaan) + '"', "Hapus") : '') +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }).join("") + '</div>'
        : '<div class="card empty-state"><p>Belum ada laporan kerja pada rentang filter ini.</p></div>';

      const excelTable = laps.length
        ? '<div class="table-wrap"><table class="excel-table">' +
            '<thead><tr><th>No</th><th>Nomor</th><th>Tanggal &amp; Jam</th><th>Petugas</th><th>Jenis</th><th>Lokasi</th><th>Uraian Kegiatan</th><th>Foto</th><th>Biaya (Rp)</th><th>Status</th><th>Aksi</th></tr></thead>' +
            '<tbody>' +
              laps.map((l, idx) => {
                const fCount = Array.isArray(l.laporan_kerja_foto) ? l.laporan_kerja_foto.length : 0;
                const bSum = Array.isArray(l.laporan_kerja_biaya) ? l.laporan_kerja_biaya.reduce((s, b) => s + Number(b.jumlah_rp || 0), 0) : 0;
                const stCls = l.status === "Disetujui" ? "badge-ok" : l.status === "Revisi" ? "badge-warn" : l.status === "Diajukan" ? "badge-info" : "";
                const canEdit = isMgr || (l.petugas_id === state.user.id && (l.status === "Draf" || l.status === "Revisi"));
                return (
                  '<tr>' +
                    '<td>' + (idx + 1) + '</td>' +
                    '<td class="mono" style="font-size:11px">' + esc(l.nomor_laporan) + '</td>' +
                    '<td>' + esc(l.tanggal) + '<br><span style="font-size:11px;color:var(--ink-muted)">' + esc(l.jam_mulai + (l.jam_selesai ? "-" + l.jam_selesai : "")) + '</span></td>' +
                    '<td>' + esc(l.petugas_nama) + '</td>' +
                    '<td>' + esc(l.jenis_pekerjaan) + '</td>' +
                    '<td>' + esc(l.lokasi) + '</td>' +
                    '<td>' + esc(l.uraian_kegiatan) + (l.catatan_reviewer ? '<div style="font-size:11px;color:var(--warn)">Catatan: ' + esc(l.catatan_reviewer) + '</div>' : '') + '</td>' +
                    '<td>' + fCount + '</td>' +
                    '<td style="text-align:right">' + (bSum > 0 ? 'Rp ' + bSum.toLocaleString("id-ID") : '-') + '</td>' +
                    '<td><span class="badge ' + stCls + '">' + esc(l.status) + '</span></td>' +
                    '<td><div class="action-strip">' +
                      (canEdit ? actionIconBtn("edit", 'data-action="edit-laporan" data-id="' + esc(l.id) + '"', "Edit") : '') +
                      (isMgr && l.status === "Diajukan" ? actionIconBtn("review", 'data-action="open-review-laporan" data-id="' + esc(l.id) + '"', "Review") : '') +
                      (isMgr && l.status === "Disetujui" ? actionIconBtn("revisi", 'data-action="open-review-laporan" data-id="' + esc(l.id) + '" data-mode="revisi"', "Revisi") : '') +
                      (isMgr ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="laporan_kerja" data-id="' + esc(l.id) + '" data-label="' + esc(l.nomor_laporan + ' - ' + l.jenis_pekerjaan) + '"', "Hapus") : '') +
                      (!canEdit && !isMgr ? '<span style="font-size:11px;color:var(--ink-muted)">Terkunci</span>' : '') +
                    '</div></td>' +
                  '</tr>'
                );
              }).join("") +
            '</tbody>' +
          '</table></div>'
        : '<div class="card empty-state"><p>Belum ada laporan kerja pada rentang filter ini. Klik <strong>+ Laporan Baru</strong> untuk membuat.</p></div>';

      return subTabs + topActions + (state.laporanViewMode === "card" ? cardList : excelTable);
    }

    if (tab === "kelola" && isMgr) {
      const catHead =
        '<div class="section-head" style="margin-top:0">' +
          '<div><h3 style="margin:0;font-size:14.5px">Formulir &amp; Komponen Ceklis MEEP</h3><p style="margin:2px 0 0;font-size:12px;color:var(--ink-muted)">Tambah, ubah, kurangi komponen atau kolom foto. Laporan otomatis menyesuaikan.</p></div>' +
          '<div class="row-actions">' +
            '<div class="segmented-toggle" role="group" aria-label="Mode Tampilan Formulir">' +
              '<button type="button" class="seg-btn' + (state.meepCatViewMode === "table" ? " active" : "") + '" data-action="meep-cat-mode" data-val="table">' + ICONS.dbr + '<span>Tabel</span></button>' +
              '<button type="button" class="seg-btn' + (state.meepCatViewMode === "card" ? " active" : "") + '" data-action="meep-cat-mode" data-val="card">' + ICONS.catalog + '<span>Kartu</span></button>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-meep-cat-editor" data-kode="">+ Formulir Baru</button>' +
          '</div>' +
        '</div>';

      const catTable =
        '<div class="table-wrap"><table class="excel-table">' +
          '<thead><tr><th>No</th><th>Nama Formulir</th><th>Kode</th><th>Kelompok</th><th>Frekuensi</th><th>Komponen</th><th>Aksi</th></tr></thead>' +
          '<tbody>' +
            cats.map((c, idx) => {
              const cnt = Array.isArray(c.parameter_schema) ? c.parameter_schema.length : 0;
              const fotoCnt = Array.isArray(c.parameter_schema) ? c.parameter_schema.filter((f) => f.type === "foto").length : 0;
              return (
                '<tr>' +
                  '<td>' + (idx + 1) + '</td>' +
                  '<td><strong>' + esc(c.nama) + '</strong></td>' +
                  '<td>' + esc(cleanLabel(c.kode)) + '</td>' +
                  '<td><span class="badge badge-info">' + esc(cleanLabel(c.sub_modul)) + '</span></td>' +
                  '<td>' + esc(c.frekuensi) + '</td>' +
                  '<td>' + cnt + ' item' + (fotoCnt ? ' (' + fotoCnt + ' foto)' : '') + '</td>' +
                  '<td><div class="action-strip">' +
                    actionIconBtn("edit", 'data-action="open-meep-cat-editor" data-kode="' + esc(c.kode) + '"', "Edit") +
                    actionIconBtn("del", 'data-action="delete-meep-cat" data-kode="' + esc(c.kode) + '" data-nama="' + esc(c.nama) + '"', "Hapus") +
                  '</div></td>' +
                '</tr>'
              );
            }).join("") +
          '</tbody>' +
        '</table></div>';

      const catCardGrid =
        '<div class="grid g2">' +
          cats.map((c) => {
            const cnt = Array.isArray(c.parameter_schema) ? c.parameter_schema.length : 0;
            const modIcon = c.sub_modul === "logsheet" ? ICONS.activity : c.sub_modul === "fasilitas" ? ICONS.rooms : ICONS.meep;
            return (
              '<div class="card" style="box-shadow:none">' +
                '<div class="row-actions" style="justify-content:space-between;align-items:center">' +
                  '<div style="display:flex;align-items:center;gap:6px;color:var(--accent)">' + modIcon + '<span style="font-size:11.5px;font-weight:700">' + esc(cleanLabel(c.kode)) + '</span></div>' +
                  '<span class="badge badge-info">' + cnt + ' item · ' + esc(cleanLabel(c.sub_modul)) + '</span>' +
                '</div>' +
                '<h4 style="margin:6px 0 4px;font-size:13.5px">' + esc(c.nama) + '</h4>' +
                '<p style="margin:0 0 8px;font-size:11.5px;color:var(--ink-muted)">Frekuensi: ' + esc(c.frekuensi) + '</p>' +
                '<div class="row-actions">' +
                  '<button type="button" class="btn btn-outline btn-sm" data-action="open-meep-cat-editor" data-kode="' + esc(c.kode) + '"><svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg> Edit (' + cnt + ')</button>' +
                  '<button type="button" class="btn btn-danger btn-sm" data-action="delete-meep-cat" data-kode="' + esc(c.kode) + '" data-nama="' + esc(c.nama) + '"><svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Hapus</button>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>';

      const catCards = catHead + (state.meepCatViewMode === "card" ? catCardGrid : catTable);

      const uniqueFloors = Array.from(new Set(pts.map((p) => String(p.lantai || "-").trim()).filter(Boolean)))
        .sort((a, b) => floorRank(a) - floorRank(b) || a.localeCompare(b, "id"));
      const tQ = String(state.meepTitikQuery || "").trim().toLowerCase();
      const filteredPts = pts.filter((p) => {
        if (state.meepTitikFilterCat && p.kategori_kode !== state.meepTitikFilterCat) return false;
        if (state.meepTitikFilterLantai && String(p.lantai || "-").trim() !== state.meepTitikFilterLantai) return false;
        if (state.meepTitikFilterStatus === "aktif" && !p.aktif) return false;
        if (state.meepTitikFilterStatus === "nonaktif" && p.aktif) return false;
        if (tQ && !(String(p.nama_unit || "") + " " + String(p.kode_barcode || "") + " " + String(p.lokasi || "") + " " + String(p.lantai || "") + " " + cleanLabel(p.kategori_kode)).toLowerCase().includes(tQ)) return false;
        return true;
      }).sort((a, b) => {
        const sMode = state.meepTitikSort || "lantai_asc";
        if (sMode === "lantai_desc") {
          return (floorRank(b.lantai) - floorRank(a.lantai)) || String(a.nama_unit || "").localeCompare(String(b.nama_unit || ""), "id");
        }
        if (sMode === "nama_asc") return String(a.nama_unit || "").localeCompare(String(b.nama_unit || ""), "id");
        if (sMode === "cat_asc") return cleanLabel(a.kategori_kode).localeCompare(cleanLabel(b.kategori_kode), "id") || (floorRank(a.lantai) - floorRank(b.lantai));
        return (floorRank(a.lantai) - floorRank(b.lantai)) || String(a.lantai || "").localeCompare(String(b.lantai || ""), "id") || String(a.nama_unit || "").localeCompare(String(b.nama_unit || ""), "id");
      });

      const pointHead =
        '<div class="section-head" style="margin-top:0">' +
          '<div><h3 style="margin:0;font-size:14.5px">Daftar Titik &amp; Perangkat</h3><p style="margin:2px 0 0;font-size:12px;color:var(--ink-muted)">Menampilkan ' + filteredPts.length + ' dari ' + pts.length + ' titik terdaftar</p></div>' +
          '<div class="row-actions">' +
            '<div class="segmented-toggle" role="group" aria-label="Mode Tampilan Titik">' +
              '<button type="button" class="seg-btn' + (state.meepTitikViewMode === "table" ? " active" : "") + '" data-action="meep-titik-mode" data-val="table">' + ICONS.dbr + '<span>Tabel</span></button>' +
              '<button type="button" class="seg-btn' + (state.meepTitikViewMode === "card" ? " active" : "") + '" data-action="meep-titik-mode" data-val="card">' + ICONS.catalog + '<span>Kartu</span></button>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="open-meep-qr-gen">Cetak Semua QR</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-new-meep-point">+ Tambah Titik</button>' +
          '</div>' +
        '</div>' +
        '<div class="titik-filter-grid">' +
          '<input id="meepTitikSearchInput" class="control" type="search" placeholder="Cari unit, barcode, lokasi..." value="' + esc(state.meepTitikQuery || "") + '">' +
          '<select id="meepTitikLantaiSelect" class="control">' +
            '<option value="">Semua Lantai (' + uniqueFloors.length + ')</option>' +
            uniqueFloors.map((fl) => '<option value="' + esc(fl) + '"' + (state.meepTitikFilterLantai === fl ? " selected" : "") + '>' + esc(fl) + '</option>').join("") +
          '</select>' +
          '<select id="meepTitikCatSelect" class="control">' +
            '<option value="">Semua Formulir</option>' +
            cats.map((c) => '<option value="' + esc(c.kode) + '"' + (state.meepTitikFilterCat === c.kode ? " selected" : "") + '>' + esc(c.nama) + '</option>').join("") +
          '</select>' +
          '<select id="meepTitikStatusSelect" class="control">' +
            '<option value="">Semua Status</option>' +
            '<option value="aktif"' + (state.meepTitikFilterStatus === "aktif" ? " selected" : "") + '>Aktif</option>' +
            '<option value="nonaktif"' + (state.meepTitikFilterStatus === "nonaktif" ? " selected" : "") + '>Nonaktif</option>' +
          '</select>' +
          '<select id="meepTitikSortSelect" class="control">' +
            '<option value="lantai_asc"' + ((state.meepTitikSort || "lantai_asc") === "lantai_asc" ? " selected" : "") + '>Urut: Lantai (Bawah - Atas)</option>' +
            '<option value="lantai_desc"' + (state.meepTitikSort === "lantai_desc" ? " selected" : "") + '>Urut: Lantai (Atas - Bawah)</option>' +
            '<option value="nama_asc"' + (state.meepTitikSort === "nama_asc" ? " selected" : "") + '>Urut: Nama Unit (A-Z)</option>' +
            '<option value="cat_asc"' + (state.meepTitikSort === "cat_asc" ? " selected" : "") + '>Urut: Formulir</option>' +
          '</select>' +
        '</div>';

      const pointTable = filteredPts.length
        ? '<div class="table-wrap"><table class="excel-table">' +
            '<thead><tr><th>No</th><th>Kode Barcode</th><th>Nama Unit / Titik</th><th>Formulir</th><th>Lantai / Zona</th><th>Lokasi</th><th>Status</th><th>Aksi</th></tr></thead>' +
            '<tbody>' +
              filteredPts.map((p, idx) =>
                '<tr>' +
                  '<td>' + (idx + 1) + '</td>' +
                  '<td class="mono" style="font-size:11.5px;color:var(--accent)">' + esc(p.kode_barcode) + '</td>' +
                  '<td><strong>' + esc(p.nama_unit) + '</strong></td>' +
                  '<td>' + esc(cleanLabel(p.kategori_kode)) + '</td>' +
                  '<td><span class="badge badge-info">' + esc(p.lantai) + '</span></td>' +
                  '<td>' + esc(p.lokasi) + '</td>' +
                  '<td><span class="badge ' + (p.aktif ? "badge-ok" : "badge-danger") + '">' + (p.aktif ? "Aktif" : "Nonaktif") + '</span></td>' +
                  '<td><div class="action-strip">' +
                    actionIconBtn("edit", 'data-action="edit-meep-point" data-id="' + esc(p.id) + '"', "Edit") +
                    actionIconBtn(p.aktif ? "off" : "on", 'data-action="toggle-meep-point" data-id="' + esc(p.id) + '" data-aktif="' + (p.aktif ? "1" : "0") + '"', p.aktif ? "Off" : "On") +
                    actionIconBtn("del", 'data-action="open-hard-delete" data-entity="meep_titik_perangkat" data-id="' + esc(p.id) + '" data-label="' + esc(p.kode_barcode + ' - ' + p.nama_unit) + '"', "Hapus") +
                  '</div></td>' +
                '</tr>'
              ).join("") +
            '</tbody>' +
          '</table></div>'
        : '<div class="card empty-state"><p>Tidak ada titik MEEP yang sesuai dengan filter.</p></div>';

      const pointCardGrid = filteredPts.length
        ? '<div class="grid g2">' +
            filteredPts.map((p) =>
              '<div class="card" style="box-shadow:none">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<span class="mono" style="font-size:11.5px;font-weight:700;color:var(--accent)">' + esc(p.kode_barcode) + '</span>' +
                  '<div class="row-actions" style="gap:5px"><span class="badge badge-info">' + esc(p.lantai) + '</span><span class="badge ' + (p.aktif ? "badge-ok" : "badge-danger") + '">' + (p.aktif ? "Aktif" : "Nonaktif") + '</span></div>' +
                '</div>' +
                '<h3 style="margin:6px 0 4px;font-size:14px">' + esc(p.nama_unit) + '</h3>' +
                '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">' + esc(cleanLabel(p.kategori_kode)) + ' · ' + esc(p.lokasi) + '</p>' +
                '<div class="action-strip">' +
                  actionIconBtn("edit", 'data-action="edit-meep-point" data-id="' + esc(p.id) + '"', "Edit") +
                  actionIconBtn(p.aktif ? "off" : "on", 'data-action="toggle-meep-point" data-id="' + esc(p.id) + '" data-aktif="' + (p.aktif ? "1" : "0") + '"', p.aktif ? "Off" : "On") +
                  actionIconBtn("del", 'data-action="open-hard-delete" data-entity="meep_titik_perangkat" data-id="' + esc(p.id) + '" data-label="' + esc(p.kode_barcode + ' - ' + p.nama_unit) + '"', "Hapus") +
                '</div>' +
              '</div>'
            ).join("") +
          '</div>'
        : '<div class="card empty-state"><p>Tidak ada titik MEEP yang sesuai dengan filter.</p></div>';

      const pointCards = pointHead + (state.meepTitikViewMode === "card" ? pointCardGrid : pointTable);

      return (
        subTabs +
        collapseWrap("Kelola Formulir & Komponen Ceklis (SPV / Admin)", '<span class="badge badge-info">' + cats.length + ' formulir</span>', catCards, true) +
        collapseWrap("Kelola Titik & Perangkat MEEP", '<span class="badge badge-info">' + pts.length + ' titik</span>', pointCards, false)
      );
    }

    if (tab === "rencana") {
      const filteredIns = (state.meepInspections || []).filter((i) => {
        if (!matchDateRange(i.dibuat_pada, state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo)) return false;
        if (state.meepFilterStatus && i.status_hasil !== state.meepFilterStatus) return false;
        if (state.meepFilterCat && i.kategori_kode !== state.meepFilterCat) return false;
        return true;
      });
      const planMonth = Number(state.meepPlanMonth || (new Date().getMonth() + 1));
      const monthsId = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      const planMap = {};
      (state.meepRencana || []).forEach((r) => {
        if (Number(r.bulan) === planMonth) planMap[r.nomor_program + "_" + r.pekan] = r.status;
      });
      const canEditPlan = isMgr || state.user.peran === "teknisi_meep";

      const filterHtml =
        '<div class="filter-panel">' +
          renderDateFilterBar("meep", state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo) +
          '<div class="date-range-grid">' +
            '<label class="date-field"><span>Formulir Sheet</span><select id="meepFilterCatSelect" class="control">' +
              '<option value="">Semua Formulir (20 Sheet)</option>' +
              cats.map((c) => '<option value="' + esc(c.kode) + '"' + (state.meepFilterCat === c.kode ? " selected" : "") + '>' + esc(c.nama) + '</option>').join("") +
            '</select></label>' +
            '<label class="date-field"><span>Status Kondisi</span><select id="meepFilterStatusSelect" class="control">' +
              '<option value="">Semua Status</option>' +
              '<option value="B"' + (state.meepFilterStatus === "B" ? " selected" : "") + '>B · Baik</option>' +
              '<option value="N"' + (state.meepFilterStatus === "N" ? " selected" : "") + '>N · Normal</option>' +
              '<option value="R"' + (state.meepFilterStatus === "R" ? " selected" : "") + '>R · Rusak</option>' +
              '<option value="P"' + (state.meepFilterStatus === "P" ? " selected" : "") + '>P · Perbaikan</option>' +
              '<option value="-"' + (state.meepFilterStatus === "-" ? " selected" : "") + '>- · Strip / Nihil</option>' +
            '</select></label>' +
          '</div>' +
          '<div class="filter-bar-row">' +
            '<div class="pill-rail" style="flex:1;min-width:0">' +
              (isMgr
                ? '<button type="button" class="btn btn-primary btn-sm" data-action="open-meep-print-builder">Cetak Laporan</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-action="open-meep-akumulasi">Laporan Akumulasi</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-action="export-meep-excel">Excel</button>' +
                  '<button type="button" class="btn btn-soft btn-sm" data-action="open-meep-qr-gen">QR Titik</button>'
                : '<span style="font-size:12px;color:var(--ink-muted)">Cetak laporan hanya tersedia untuk Supervisor dan Admin.</span>') +
            '</div>' +
            '<div class="segmented-toggle" role="group" aria-label="Mode Tampilan">' +
              '<button type="button" class="seg-btn' + (state.meepRecapViewMode === "table" ? " active" : "") + '" data-action="meep-recap-mode" data-val="table">' + ICONS.dbr + '<span>Tabel</span></button>' +
              '<button type="button" class="seg-btn' + (state.meepRecapViewMode === "card" ? " active" : "") + '" data-action="meep-recap-mode" data-val="card">' + ICONS.catalog + '<span>Kartu</span></button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const insTableHtml = filteredIns.length
        ? '<div class="table-wrap"><table class="excel-table">' +
            '<thead><tr><th>No</th><th>Waktu</th><th>Formulir &amp; Unit</th><th>Lantai / Shift</th><th>Parameter Ukur</th><th>Status</th><th>Foto</th><th>Teknisi &amp; Catatan</th><th>Aksi</th></tr></thead>' +
            '<tbody>' +
              filteredIns.slice(0, 80).map((t, idx) => {
                const fotoCount = Array.isArray(t.foto_paths) ? t.foto_paths.length : 0;
                const paramSummary = formatNilaiUkurShort(t.nilai_ukur, t.kategori_kode);
                return (
                  '<tr>' +
                    '<td>' + (idx + 1) + '</td>' +
                    '<td>' + esc(localDateWib(t.dibuat_pada)) + (t.is_backdate ? '<br><span class="badge badge-warn" style="margin-top:3px" title="' + esc(t.alasan_backdate || "Pencatatan mundur") + '">Backdate</span>' : '') + '</td>' +
                    '<td><strong>' + esc(t.nama_unit) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(cleanLabel(t.kategori_kode)) + '</span></td>' +
                    '<td>' + esc(t.lantai) + '<br><span style="font-size:11px;color:var(--ink-muted)">Shift ' + esc(t.shift || "Harian") + '</span></td>' +
                    '<td style="font-size:11.5px;max-width:240px">' + esc(paramSummary) + '</td>' +
                    '<td><span class="badge ' + (t.status_hasil === "R" ? "badge-danger" : t.status_hasil === "P" ? "badge-warn" : t.status_hasil === "-" ? "badge-info" : "badge-ok") + '">' + esc(t.status_hasil) + '</span><br><span style="font-size:10.5px;color:var(--ink-muted)">' + esc(t.status_verifikasi) + '</span></td>' +
                    '<td>' + fotoCount + '</td>' +
                    '<td><strong>' + esc(t.teknisi_nama) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(t.catatan || "-") + '</span></td>' +
                    '<td><div class="action-strip">' +
                      (isMgr || (t.teknisi_id === state.user.id && t.status_verifikasi !== "Disetujui")
                        ? actionIconBtn("edit", 'data-action="edit-meep-inspeksi" data-id="' + esc(t.id) + '"', "Edit")
                        : '') +
                      (isMgr && t.status_verifikasi === "Menunggu"
                        ? actionIconBtn("ok", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Disetujui"', "ACC") +
                          actionIconBtn("revisi", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Tindak Lanjut"', "Revisi")
                        : '') +
                      (isMgr && t.status_verifikasi === "Disetujui"
                        ? actionIconBtn("revisi", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Tindak Lanjut"', "Revisi")
                        : '') +
                      (isMgr ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="meep_inspeksi" data-id="' + esc(t.id) + '" data-label="' + esc(t.kategori_kode + ' - ' + t.nama_unit) + '"', "Hapus") : '') +
                    '</div></td>' +
                  '</tr>'
                );
              }).join("") +
            '</tbody></table></div>'
        : '<div class="card empty-state"><p>Tidak ada laporan inspeksi MEEP pada rentang filter ini.</p></div>';

      const insCardHtml = filteredIns.length
        ? '<div class="grid g2">' + filteredIns.slice(0, 40).map((t) => {
            const fotoCount = Array.isArray(t.foto_paths) ? t.foto_paths.length : 0;
            const paramSummary = formatNilaiUkurShort(t.nilai_ukur, t.kategori_kode);
            return (
              '<div class="card">' +
                '<div class="row-actions" style="justify-content:space-between">' +
                  '<span class="badge ' + (t.status_hasil === "R" ? "badge-danger" : t.status_hasil === "P" ? "badge-warn" : t.status_hasil === "-" ? "badge-info" : "badge-ok") + '">Status ' + esc(t.status_hasil) + '</span>' +
                  '<span class="badge badge-info">' + fotoCount + ' Foto · ' + esc(t.status_verifikasi) + '</span>' +
                '</div>' +
                '<h3 style="margin:8px 0 4px;font-size:14px">' + esc(t.nama_unit) + '</h3>' +
                '<p style="margin:0 0 6px;font-size:12px;color:var(--ink-muted)">' + esc(cleanLabel(t.kategori_kode)) + ' · ' + esc(t.lantai) + ' · ' + esc(localDateWib(t.dibuat_pada)) + (t.is_backdate ? ' · <span class="badge badge-warn">Backdate</span>' : '') + '</p>' +
                '<p style="margin:0 0 6px;font-size:11.5px;color:var(--ink)">' + esc(paramSummary) + '</p>' +
                '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">' + esc(t.teknisi_nama) + ' · ' + esc(t.catatan || "Tidak ada catatan") + '</p>' +
                ((isMgr || (t.teknisi_id === state.user.id && t.status_verifikasi !== "Disetujui"))
                  ? '<div class="action-strip wrap">' +
                      actionIconBtn("edit", 'data-action="edit-meep-inspeksi" data-id="' + esc(t.id) + '"', "Edit") +
                      (isMgr && t.status_verifikasi === "Menunggu"
                        ? actionIconBtn("ok", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Disetujui"', "Setujui") +
                          actionIconBtn("revisi", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Tindak Lanjut"', "Revisi")
                        : '') +
                      (isMgr && t.status_verifikasi === "Disetujui"
                        ? actionIconBtn("revisi", 'data-action="verify-meep" data-id="' + esc(t.id) + '" data-status="Tindak Lanjut"', "Revisi")
                        : '') +
                      (isMgr ? actionIconBtn("del", 'data-action="open-hard-delete" data-entity="meep_inspeksi" data-id="' + esc(t.id) + '" data-label="' + esc(t.kategori_kode + ' - ' + t.nama_unit) + '"', "Hapus") : '') +
                    '</div>'
                  : '') +
              '</div>'
            );
          }).join("") + '</div>'
        : '<div class="card empty-state"><p>Tidak ada laporan patroli MEEP pada rentang filter ini.</p></div>';

      const planTableHtml =
        '<div class="toolbar" style="margin-bottom:10px;justify-content:space-between">' +
          '<select id="meepPlanMonthSelect" class="control" style="max-width:190px">' +
            monthsId.map((m, i) => '<option value="' + (i + 1) + '"' + (planMonth === i + 1 ? " selected" : "") + '>' + m + ' ' + new Date().getFullYear() + '</option>').join("") +
          '</select>' +
          '<span style="font-size:12px;color:var(--ink-muted)">Ketuk sel Pekan I-IV untuk mengubah status (Terjadwal / Selesai / Tertunda).</span>' +
        '</div>' +
        '<div class="table-wrap"><table class="excel-table">' +
          '<thead><tr><th>No</th><th>Program Kerja MEEP Non-Vendor</th><th>Pekan I</th><th>Pekan II</th><th>Pekan III</th><th>Pekan IV</th></tr></thead>' +
          '<tbody>' +
            MEEP_PROGRAMS_17.map((prog, idx) => {
              const no = idx + 1;
              return (
                '<tr>' +
                  '<td>' + no + '</td>' +
                  '<td><strong>' + esc(prog) + '</strong></td>' +
                  [1, 2, 3, 4].map((pk) => {
                    const st = planMap[no + "_" + pk] || "";
                    const cls = st === "Selesai" ? "badge-ok" : st === "Tertunda" ? "badge-warn" : st === "Terjadwal" ? "badge-info" : "";
                    const label = st || "-";
                    return (
                      '<td style="text-align:center">' +
                        (canEditPlan
                          ? '<button type="button" class="btn btn-soft btn-sm" style="min-height:30px;padding:2px 8px" data-action="toggle-meep-plan" data-no="' + no + '" data-pekan="' + pk + '" data-cur="' + esc(st) + '"><span class="badge ' + cls + '">' + esc(label) + '</span></button>'
                          : '<span class="badge ' + cls + '">' + esc(label) + '</span>') +
                      '</td>'
                    );
                  }).join("") +
                '</tr>'
              );
            }).join("") +
          '</tbody></table></div>';

      const arsipList = state.arsipPdfList || [];
      const arsipHtml = isMgr
        ? (arsipList.length
            ? '<div class="table-wrap"><table class="excel-table">' +
                '<thead><tr><th>No</th><th>Nomor Dokumen</th><th>Jenis</th><th>Judul Laporan</th><th>Periode</th><th>Ukuran</th><th>Dibuat</th><th>Aksi</th></tr></thead>' +
                '<tbody>' +
                  arsipList.map((a, idx) =>
                    '<tr>' +
                      '<td>' + (idx + 1) + '</td>' +
                      '<td class="mono" style="font-size:11px">' + esc(a.nomor_dokumen) + '</td>' +
                      '<td><span class="badge badge-info">' + esc(a.jenis_laporan) + '</span></td>' +
                      '<td><strong>' + esc(a.judul) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(a.dibuat_oleh_nama) + '</span></td>' +
                      '<td>' + esc(a.periode_label) + '</td>' +
                      '<td>' + Number(a.ukuran_kb || 0) + ' KB</td>' +
                      '<td>' + esc(localDateWib(a.dibuat_pada)) + '</td>' +
                      '<td><div class="action-strip">' +
                        actionIconBtn("download", 'data-action="download-arsip-pdf" data-path="' + esc(a.storage_path) + '" data-name="' + esc(a.nomor_dokumen + '.pdf') + '"', "Unduh PDF") +
                        actionIconBtn("del", 'data-action="open-hard-delete" data-entity="arsip_laporan_pdf" data-id="' + esc(a.id) + '" data-label="' + esc(a.nomor_dokumen) + '"', "Hapus") +
                      '</div></td>' +
                    '</tr>'
                  ).join("") +
                '</tbody></table></div>'
            : '<div class="card empty-state"><p>Belum ada arsip PDF tersimpan. Gunakan tombol <strong>Simpan PDF ke Supabase</strong> pada pratinjau laporan.</p></div>')
        : '';

      return (
        subTabs +
        collapseWrap("Rekap Ceklis & Ekspor Laporan Resmi OJK", '<span class="badge badge-info">' + filteredIns.length + ' data</span>', filterHtml + (state.meepRecapViewMode === "card" ? insCardHtml : insTableHtml), true) +
        (isMgr ? collapseWrap("Arsip PDF Tersimpan di Supabase", '<span class="badge badge-info">' + arsipList.length + ' berkas</span>', arsipHtml, false) : '') +
        collapseWrap("Rencana Kerja MEEP (17 Program x Pekan I-IV)", '<span class="badge badge-info">' + monthsId[planMonth - 1] + '</span>', planTableHtml, false)
      );
    }

    const checkMode = state.meepSubCheck || "perangkat";
    const tabCats = cats.filter((c) => c.sub_modul === checkMode);
    const activeCat = tabCats.find((c) => c.kode === state.meepSelectedCategory) || tabCats[0] || null;
    const catKode = activeCat ? activeCat.kode : "";
    const catPts = pts.filter((p) => p.aktif && p.kategori_kode === catKode);
    const selectedPt = state.meepSelectedPoint && state.meepSelectedPoint.kategori_kode === catKode
      ? state.meepSelectedPoint
      : (catPts[0] || null);
    const schema = activeCat && Array.isArray(activeCat.parameter_schema) ? activeCat.parameter_schema : [];
    const stChoice = state.meepStatusChoice || "B";

    let lastGroup = "";
    const paramFieldsHtml = schema.map((f) => {
      let groupHtml = "";
      if (f.group && f.group !== lastGroup) {
        lastGroup = f.group;
        groupHtml = '<div class="field span2" style="margin-top:6px;padding-top:8px;border-top:1px solid var(--border)"><strong style="font-size:12px;color:var(--accent)">' + esc(f.group) + '</strong></div>';
      }
      if (f.type === "bnrp") {
        const curVal = state.meepBnrpValues[f.key] || "B";
        return (
          groupHtml +
          '<div class="field span2" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
            '<span style="font-size:12.5px;font-weight:600">' + esc(f.label) + '</span>' +
            '<input type="hidden" id="mparam_' + esc(f.key) + '" data-meep-param="' + esc(f.key) + '" value="' + esc(curVal) + '">' +
            '<div class="chip-row" style="margin:0;gap:4px">' +
              ["B", "N", "R", "P", "-"].map((code) =>
                '<button type="button" class="chip-btn' + (curVal === code ? " active" : "") + '" style="min-height:32px;padding:2px 10px" data-action="meep-bnrp-item" data-key="' + esc(f.key) + '" data-val="' + code + '">' + code + '</button>'
              ).join("") +
            '</div>' +
          '</div>'
        );
      }
      if (f.type === "foto") {
        const pList = (state.meepParamPhotoStaging && state.meepParamPhotoStaging[f.key]) || [];
        return (
          groupHtml +
          '<div class="field span2" style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
            '<div class="row-actions" style="justify-content:space-between;margin-bottom:6px">' +
              '<label style="margin:0;font-weight:600">' + esc(f.label) + ' (Opsional, Maks. 4)</label>' +
              '<span style="font-size:11px;color:var(--ink-muted)">' + pList.length + ' foto</span>' +
            '</div>' +
            '<input id="mparamCam_' + esc(f.key) + '" data-mparam-photo="' + esc(f.key) + '" type="file" accept="image/*" capture="environment" class="hidden">' +
            '<input id="mparamGal_' + esc(f.key) + '" data-mparam-photo="' + esc(f.key) + '" type="file" accept="image/*" multiple class="hidden">' +
            '<div class="row-actions">' +
              '<label for="mparamCam_' + esc(f.key) + '" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Kamera</label>' +
              '<label for="mparamGal_' + esc(f.key) + '" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Galeri</label>' +
            '</div>' +
            (pList.length
              ? '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
                  pList.map((it, pidx) =>
                    '<div style="position:relative;width:54px;height:54px">' +
                      '<img src="' + esc(it.previewUrl) + '" alt="Foto komponen" style="width:54px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">' +
                      '<button type="button" data-action="mparam-photo-del" data-key="' + esc(f.key) + '" data-idx="' + pidx + '" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;border:0;border-radius:50%;background:var(--danger);color:#fff;font-size:11px;line-height:1">&times;</button>' +
                    '</div>'
                  ).join("") +
                '</div>'
              : '') +
          '</div>'
        );
      }
      if (f.type === "select" && Array.isArray(f.options)) {
        return (
          groupHtml +
          '<div class="field"><label for="mparam_' + esc(f.key) + '">' + esc(f.label) + '</label>' +
            '<select id="mparam_' + esc(f.key) + '" data-meep-param="' + esc(f.key) + '" class="control">' +
              f.options.map((opt) => '<option value="' + esc(opt) + '">' + esc(opt) + '</option>').join("") +
            '</select>' +
          '</div>'
        );
      }
      return (
        groupHtml +
        '<div class="field"><label for="mparam_' + esc(f.key) + '">' + esc(f.label) + (f.satuan ? ' (' + esc(f.satuan) + ')' : '') + (f.min !== undefined ? ' [' + f.min + '-' + f.max + ']' : '') + '</label>' +
          '<input id="mparam_' + esc(f.key) + '" data-meep-param="' + esc(f.key) + '" class="control" type="' + (f.type === "number" ? "number" : "text") + '" step="any" placeholder="Isi nilai...">' +
        '</div>'
      );
    }).join("");

    const meepPhotosHtml = state.meepPhotoStaging.length
      ? '<div style="display:grid;gap:8px;margin-top:8px">' +
          state.meepPhotoStaging.map((it, idx) =>
            '<div style="display:flex;align-items:center;gap:10px;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
              '<img src="' + esc(it.previewUrl) + '" alt="Foto ' + (idx + 1) + '" style="width:52px;height:52px;object-fit:cover;border-radius:6px">' +
              '<div style="flex:1;min-width:0"><strong style="font-size:12px;display:block">Foto Patroli #' + (idx + 1) + '</strong><span style="font-size:11px;color:var(--ok)">Terkompresi ' + it.sizeKb + ' KB</span></div>' +
              '<button type="button" class="btn btn-soft btn-sm" data-action="meep-stage-del" data-idx="' + idx + '" aria-label="Hapus foto">&times;</button>' +
            '</div>'
          ).join("") +
        '</div>'
      : '<p style="margin:6px 0 0;font-size:11.5px;color:var(--ink-muted)">Belum ada foto patroli di antrean. Foto otomatis dikompresi sebelum dikirim.</p>';

    return (
      subTabs +
      '<div class="scroll-tabs" role="tablist" aria-label="Jenis Formulir Ceklis MEEP">' +
        '<button type="button" class="scroll-tab' + (checkMode === "perangkat" ? " active" : "") + '" data-action="meep-subcheck" data-val="perangkat">' +
          ICONS.meep + '<div class="scroll-tab-text"><strong>Perangkat Teknis</strong><span>AC, Fire Alarm, Pompa, CCTV</span></div>' +
        '</button>' +
        '<button type="button" class="scroll-tab' + (checkMode === "fasilitas" ? " active" : "") + '" data-action="meep-subcheck" data-val="fasilitas">' +
          ICONS.rooms + '<div class="scroll-tab-text"><strong>Fasilitas Harian</strong><span>Toilet, Bilas, Pantry, Simolek</span></div>' +
        '</button>' +
        '<button type="button" class="scroll-tab' + (checkMode === "logsheet" ? " active" : "") + '" data-action="meep-subcheck" data-val="logsheet">' +
          ICONS.activity + '<div class="scroll-tab-text"><strong>Logsheet &amp; Meter</strong><span>4 Shift, STP, PDAM, PLN, Suhu</span></div>' +
        '</button>' +
      '</div>' +
      '<div class="grid g2">' +
        '<div class="card">' +
          '<h3 style="margin:0 0 10px;font-size:15px">Pilih Formulir &amp; Titik Patroli</h3>' +
          '<div class="row-actions" style="margin-bottom:10px">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-meep-qr-scan">Scan QR Kamera</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="open-meep-qr-gen">Cetak QR Titik</button>' +
          '</div>' +
          '<form id="meepBarcodeForm" class="row-actions" style="margin-bottom:10px">' +
            '<input id="meepBarcodeInput" class="control mono" placeholder="Ketik kode titik (cth: MEEP-VRF-D)" style="flex:1">' +
            '<button type="submit" class="btn btn-soft btn-sm">Cari</button>' +
          '</form>' +
          '<div class="field"><label for="meepCatSelect">Formulir Sheet MEEP (' + tabCats.length + ')</label>' +
            '<select id="meepCatSelect" class="control">' +
              tabCats.map((c) => '<option value="' + esc(c.kode) + '"' + (c.kode === catKode ? " selected" : "") + '>' + esc(c.nama) + ' (' + esc(c.frekuensi) + ')</option>').join("") +
            '</select>' +
          '</div>' +
          '<div class="field"><label for="meepPointSelect">Titik Perangkat / Zona</label>' +
            '<select id="meepPointSelect" class="control">' +
              (catPts.length
                ? catPts.map((p) => '<option value="' + esc(p.id) + '"' + (selectedPt && selectedPt.id === p.id ? " selected" : "") + '>' + esc(p.kode_barcode) + ' · ' + esc(p.nama_unit) + ' (' + esc(p.lantai) + ')</option>').join("")
                : '<option value="">Input manual unit</option>') +
            '</select>' +
          '</div>' +
          (checkMode === "fasilitas"
            ? '<div style="margin-top:8px;padding:10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--ink-muted)"><strong>Kode Ceklis:</strong> <strong>B</strong> Baik · <strong>N</strong> Normal · <strong>R</strong> Rusak · <strong>P</strong> Perbaikan · <strong>-</strong> Strip / Nihil</div>'
            : '') +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin:0 0 10px;font-size:15px">Lembar Inspeksi &amp; Bukti Foto (Maks. 6)</h3>' +
          '<form id="meepSubmitForm">' +
            '<input type="hidden" id="meepHiddenCat" value="' + esc(catKode) + '">' +
            '<input type="hidden" id="meepHiddenSub" value="' + esc(checkMode) + '">' +
            '<div class="form-grid">' +
              '<div class="field"><label for="meepUnitName">Nama Unit / Area</label><input id="meepUnitName" class="control" value="' + esc(selectedPt ? selectedPt.nama_unit : (activeCat ? activeCat.nama : "")) + '" required></div>' +
              '<div class="field"><label for="meepLantai">Lantai / Zona</label><input id="meepLantai" class="control" value="' + esc(selectedPt ? selectedPt.lantai : "Lt. 1") + '"></div>' +
              '<div class="field span2"><label for="meepLokasi">Lokasi Spesifik</label><input id="meepLokasi" class="control" value="' + esc(selectedPt ? selectedPt.lokasi : "-") + '"></div>' +
              '<div class="field span2">' +
                '<label for="meepWaktuInspeksi">Tanggal &amp; Jam Inspeksi (Isi mundur jika Backdate)</label>' +
                '<input id="meepWaktuInspeksi" class="control" type="datetime-local" value="' + esc(toLocalDateTimeInput()) + '" max="' + esc(toLocalDateTimeInput()) + '">' +
              '</div>' +
              '<div id="meepBackdateBox" class="field span2 hidden">' +
                '<label for="meepAlasanBackdate">Alasan Backdate <span class="badge badge-warn" style="margin-left:4px">Wajib Reviu Supervisor</span></label>' +
                '<input id="meepAlasanBackdate" class="control" placeholder="Contoh: Kegiatan padat saat jam shift, input susulan sesuai catatan kertas...">' +
              '</div>' +
              (checkMode === "logsheet"
                ? '<div class="field span2"><label for="meepShiftSelect">Shift Pencatatan</label><select id="meepShiftSelect" class="control">' +
                    ["08.00", "13.00", "16.00", "21.00"].map((sh) => '<option value="' + sh + '"' + (state.meepShift === sh ? " selected" : "") + '>Shift ' + sh + '</option>').join("") +
                  '</select></div>'
                : '') +
              paramFieldsHtml +
              '<div class="field span2"><label>Status Ringkasan Unit (B / N / R / P / -)</label>' +
                '<div id="meepStatusGroup" class="chip-row" style="margin:0">' +
                  [["B", "B · Baik"], ["N", "N · Normal"], ["R", "R · Rusak"], ["P", "P · Perbaikan"], ["-", "- · Strip"]].map((pair) =>
                    '<button type="button" class="chip-btn' + (stChoice === pair[0] ? " active" : "") + '" data-action="meep-status" data-val="' + pair[0] + '">' + pair[1] + '</button>'
                  ).join("") +
                '</div>' +
              '</div>' +
              '<div class="field span2"><label>Bukti Foto Patroli / Perbaikan (Opsional, Maks. 6)</label>' +
                '<input id="meepCamInput" type="file" accept="image/*" capture="environment" style="display:none">' +
                '<input id="meepGalInput" type="file" accept="image/*" multiple style="display:none">' +
                '<div class="row-actions">' +
                  '<label for="meepCamInput" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Ambil Foto (Kamera)</label>' +
                  '<label for="meepGalInput" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Pilih dari Galeri</label>' +
                '</div>' +
                '<div id="meepStageList">' + meepPhotosHtml + '</div>' +
              '</div>' +
              '<div class="field span2"><label for="meepCatatan">Catatan Lapangan</label><textarea id="meepCatatan" class="control" placeholder="Wajib diisi jika ada status R atau P..."></textarea></div>' +
            '</div>' +
            '<div class="row-actions" style="margin-top:10px">' +
              '<button id="meepSubmitBtn" type="submit" class="btn btn-primary btn-block">Simpan Ceklis &amp; Logbook (' + state.meepPhotoStaging.length + ' Foto)</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>'
    );
  }

  function viewLogbook() {
    const q = state.logbookQuery.toLowerCase();
    const cat = state.logbookCategory;
    const list = (state.logbookList || []).filter((l) => {
      if (!matchDateRange(l.dibuat_pada, state.logbookFilterPreset, state.logbookFilterFrom, state.logbookFilterTo)) return false;
      if (cat && !String(l.kategori_kerja || "").includes(cat)) return false;
      if (q && !(l.pegawai_nama + " " + l.kategori_kerja + " " + (l.lokasi || "") + " " + (l.kode_target || "") + " " + l.ringkasan).toLowerCase().includes(q)) return false;
      return true;
    });

    const isMgr = state.user.peran === "super_admin" || state.user.peran === "supervisor";
    return (
      '<div class="section-head">' +
        '<div><h2>Logbook Pekerjaan Otomatis</h2><p>' + (isMgr ? "Rekap seluruh petugas & teknisi (" + list.length + " entri)" : "Riwayat pekerjaan Anda (" + list.length + " entri)") + '</p></div>' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="refresh-logbook">Segarkan</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="export-table" data-table="logbook_pegawai">Unduh CSV</button>' +
        '</div>' +
      '</div>' +
      renderDateFilterBar("logbook", state.logbookFilterPreset, state.logbookFilterFrom, state.logbookFilterTo) +
      '<div class="toolbar" style="margin-bottom:10px">' +
        '<input id="logbookSearchInput" class="control" type="search" placeholder="Cari nama pegawai, lokasi, atau ringkasan..." value="' + esc(state.logbookQuery) + '">' +
        '<select id="logbookCatSelect" class="control" style="max-width:190px">' +
          '<option value="">Semua Pekerjaan</option>' +
          '<option value="Scan Aset"' + (cat === "Scan Aset" ? " selected" : "") + '>Scan Aset BMN</option>' +
          '<option value="MEEP"' + (cat === "MEEP" ? " selected" : "") + '>Inspeksi MEEP</option>' +
          '<option value="Cetak DBR"' + (cat === "Cetak DBR" ? " selected" : "") + '>Cetak DBR A4</option>' +
        '</select>' +
      '</div>' +
      (list.length
        ? '<div class="grid g2">' + list.slice(0, 60).map((l) =>
            '<div class="card">' +
              '<div class="row-actions" style="justify-content:space-between">' +
                '<span class="badge badge-info">' + esc(l.kategori_kerja) + '</span>' +
                '<span style="font-size:11px;color:var(--ink-muted)">' + esc(localDateWib(l.dibuat_pada)) + '</span>' +
              '</div>' +
              '<h3 style="margin:8px 0 4px;font-size:14px">' + esc(l.pegawai_nama) + '</h3>' +
              '<p style="margin:0 0 6px;font-size:12px;color:var(--ink-muted)">' + esc(l.lokasi || "-") + ' · ' + esc(l.kode_target || "-") + '</p>' +
              '<p style="margin:0 0 8px;font-size:12.5px">' + esc(l.ringkasan) + '</p>' +
              (isMgr ? '<div class="action-strip wrap">' + actionIconBtn("del", 'data-action="open-hard-delete" data-entity="logbook_pegawai" data-id="' + esc(l.id) + '" data-label="' + esc(l.pegawai_nama + ' - ' + l.kategori_kerja) + '"', "Hapus") + '</div>' : '') +
            '</div>'
          ).join("") + '</div>'
        : '<div class="card empty-state"><p>Belum ada entri logbook pada rentang waktu ini.</p></div>')
    );
  }

  function code128Svg(text) {
    const P = [
      "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
      "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
      "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
      "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
      "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
      "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
      "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
      "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
      "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
      "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
      "114131","311141","411131","211412","211214","211232","2331112"
    ];
    const s = String(text || "SIMETRI").replace(/[^\x20-\x7e]/g, "") || "SIMETRI";
    const codes = [104];
    for (let i = 0; i < s.length; i++) codes.push(s.charCodeAt(i) - 32);
    let chk = codes[0];
    for (let i = 1; i < codes.length; i++) chk += codes[i] * i;
    codes.push(chk % 103, 106);
    let x = 0;
    const bars = [];
    codes.forEach((c) => {
      const pat = P[c] || P[0];
      for (let i = 0; i < pat.length; i++) {
        const w = Number(pat[i]);
        if (i % 2 === 0) bars.push('<rect x="' + x + '" y="0" width="' + w + '" height="42"/>');
        x += w;
      }
    });
    return '<svg viewBox="0 0 ' + x + ' 42" preserveAspectRatio="none" fill="#111827" aria-label="Barcode ' + esc(s) + '">' + bars.join("") + '</svg>';
  }

  function renderIdCardHtml(u, idSim, tema, cardNote) {
    return (
      '<div class="id-card-simetri theme-' + esc(tema) + '">' +
        '<div class="id-card-head">' +
          '<div class="id-card-brand">' +
            '<img class="id-card-ojk-white" src="./logo-ojk.png" alt="Logo OJK">' +
          '</div>' +
          '<span class="badge" style="background:rgba(255,255,255,0.2);color:#fff">' + esc(u.status || "aktif") + '</span>' +
        '</div>' +
        '<div class="id-card-body">' +
          '<div class="id-card-photo">' +
            (state.profilePhotoUrl ? '<img src="' + esc(state.profilePhotoUrl) + '" alt="Foto Profil">' : esc(initials(u.nama))) +
          '</div>' +
          '<h2 class="id-card-name">' + esc(u.nama) + '</h2>' +
          '<div class="id-card-pill">' + esc(cardNote) + '</div>' +
          '<div class="id-card-meta-list">' +
            '<div class="id-card-meta-row"><strong>ID No</strong><span>:</span><span class="mono">' + esc(idSim) + '</span></div>' +
            '<div class="id-card-meta-row"><strong>Jabatan</strong><span>:</span><span>' + esc(u.jabatan || ROLE_LABELS[u.peran] || "Petugas") + '</span></div>' +
            '<div class="id-card-meta-row"><strong>Email</strong><span>:</span><span>' + esc(u.email) + '</span></div>' +
            '<div class="id-card-meta-row"><strong>Telepon</strong><span>:</span><span>' + esc(u.nomor_hp || "-") + '</span></div>' +
          '</div>' +
          '<div class="id-card-barcode">' +
            code128Svg(idSim) +
            '<div class="id-card-addr">Jl. Jend. Sudirman No. 22, Yogyakarta</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function viewProfile() {
    const u = state.user;
    const idSim = u.id_simetri || u.nip || ("SIM-" + String(u.id || "").slice(0, 8).toUpperCase());
    const tema = ["maroon", "navy", "emerald", "slate"].includes(u.id_card_tema) ? u.id_card_tema : "maroon";
    const cardNote = u.id_card_catatan || "OJK Daerah Istimewa Yogyakarta";
    const temaLabels = { maroon: "Merah OJK", navy: "Biru Korporat", emerald: "Hijau Teknik", slate: "Abu Eksekutif" };
    return (
      renderGreetingBanner("Kelola profil akun, sesuaikan tampilan ID Card, dan atur foto resmi Anda.") +
      '<div class="grid g2" style="align-items:start">' +
        '<div>' + renderIdCardHtml(u, idSim, tema, cardNote) + '</div>' +
        '<div class="card">' +
          '<div class="row-actions" style="justify-content:space-between;margin-bottom:12px">' +
            '<h3 style="margin:0;font-size:15px">Informasi Akun &amp; Kustomisasi ID Card</h3>' +
            '<span class="badge badge-info">Tema: ' + esc(temaLabels[tema] || tema) + '</span>' +
          '</div>' +
          '<div class="grid g2" style="margin-bottom:14px">' +
            '<div class="kpi-box"><span>ID SIMETRI</span><strong class="mono" style="font-size:13px">' + esc(idSim) + '</strong></div>' +
            '<div class="kpi-box"><span>Peran Sistem</span><strong style="font-size:13px">' + esc(ROLE_LABELS[u.peran] || u.peran) + '</strong></div>' +
            '<div class="kpi-box"><span>Jabatan</span><strong style="font-size:13px">' + esc(u.jabatan || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Unit Kerja</span><strong style="font-size:13px">' + esc(u.unit_kerja || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Nomor HP</span><strong style="font-size:13px">' + esc(u.nomor_hp || "-") + '</strong></div>' +
            '<div class="kpi-box"><span>Email Terdaftar</span><strong style="font-size:12px;word-break:break-all">' + esc(u.email) + '</strong></div>' +
          '</div>' +
          '<div class="action-strip wrap">' +
            actionIconBtn("edit", 'data-action="open-edit-profile"', "Edit Profil & ID Card") +
            actionIconBtn("review", 'data-action="open-upload-profile-photo"', "Upload & Crop Foto") +
            actionIconBtn("on", 'data-action="open-change-password"', "Ubah Sandi") +
            actionIconBtn("download", 'data-action="print-id-card"', "Cetak ID Card") +
            actionIconBtn("del", 'data-action="logout"', "Keluar") +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // --------------------------------------------------------------------------
  // SCANNER & OFFLINE SYNC
  // --------------------------------------------------------------------------
  async function startRoomScan(kodeRuangan) {
    setLoading(true, "Menyiapkan ruangan", "");
    try {
      const room = state.rooms.find((r) => r.kode === kodeRuangan) || { kode: kodeRuangan, nama: kodeRuangan, id: null };
      const assets = await loadRoomAssets(kodeRuangan);
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;

      if (state.activeSession && state.activeSession.kode_ruangan !== kodeRuangan) {
        await state.sb.from("sesi_scan").update({ status: "dijeda" }).eq("id", state.activeSession.id);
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
      state.scanMode = "ruangan";
      route("scan");
    } catch (err) {
      toast("Gagal memulai sesi", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function pickBestCameraId(cams) {
    if (!Array.isArray(cams) || !cams.length) return null;
    const isRear = (c) => /back|rear|environment|belakang/i.test(c.label || "");
    const isSecondary = (c) => /ultra|wide-angle|0\.5|macro|tele|depth|bokeh|mono|dual/i.test(c.label || "");
    const primaryRear = cams.find((c) => isRear(c) && !isSecondary(c));
    if (primaryRear) return primaryRear.id;
    const anyRear = cams.find(isRear);
    if (anyRear) return anyRear.id;
    return cams[cams.length - 1].id;
  }

  async function syncCameraCapabilities() {
    scanner.hasZoom = false;
    scanner.maxZoom = 1;
    scanner.zoom = 1;
    try {
      const video = document.querySelector("#qrReader video");
      const stream = video && video.srcObject;
      const track = stream && stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
      if (!track || !track.getCapabilities) return;
      const caps = track.getCapabilities();
      if (caps && caps.zoom && Number(caps.zoom.max) > 1) {
        scanner.hasZoom = true;
        scanner.maxZoom = Math.min(3.5, Number(caps.zoom.max));
        scanner.zoom = Number(caps.zoom.min || 1);
      }
      if (caps && Array.isArray(caps.focusMode) && caps.focusMode.includes("continuous")) {
        await track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {});
      }
      await track.applyConstraints({ width: { ideal: 1280 }, height: { ideal: 720 } }).catch(() => {});
    } catch (_) {}
  }

  function updateScannerControlsDom() {
    const tTitle = $("scanToggleTitle");
    const tSub = $("scanToggleSub");
    if (tTitle) tTitle.textContent = scanner.active ? "Stop" : "Kamera";
    if (tSub) tSub.textContent = scanner.active ? "Matikan" : "Mulai scan";
    const torchBtn = $("scanTorchBtn");
    if (torchBtn) torchBtn.classList.toggle("is-on", Boolean(scanner.active && scanner.torchOn));
    const st = $("scanLiveStatus");
    if (st) st.innerHTML = scanner.active ? '<span class="live-dot">Kamera Aktif</span>' : 'Siap memindai · QR &amp; Barcode 1D/2D';
    const lens = $("scanLensLabel");
    if (lens) {
      const curCam = scanner.cameras && scanner.cameras[scanner.cameraIdx];
      lens.textContent = curCam && curCam.label ? curCam.label.slice(0, 22) : (scanner.facingMode === "user" ? "Kamera Depan" : "Kamera Belakang");
    }
    const ph = $("cameraPlaceholder");
    if (ph) ph.classList.toggle("hidden", scanner.active);
    const zw = $("scanZoomWrap");
    if (zw) {
      zw.innerHTML = scanner.active && scanner.hasZoom
        ? '<div class="scan-zoom-row"><span>Zoom</span><input id="scanZoomSlider" type="range" min="1" max="' + scanner.maxZoom + '" step="0.1" value="' + scanner.zoom + '"><strong id="scanZoomVal">' + Number(scanner.zoom).toFixed(1) + 'x</strong></div>'
        : '';
    }
  }

  async function refocusCamera() {
    if (!scanner.active) return;
    try {
      const video = document.querySelector("#qrReader video");
      const stream = video && video.srcObject;
      const track = stream && stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
      if (track && track.applyConstraints) {
        const caps = track.getCapabilities ? track.getCapabilities() : {};
        if (Array.isArray(caps.focusMode) && caps.focusMode.includes("continuous")) {
          await track.applyConstraints({ advanced: [{ focusMode: "continuous" }] });
        } else if (Array.isArray(caps.focusMode) && caps.focusMode.includes("single-shot")) {
          await track.applyConstraints({ advanced: [{ focusMode: "single-shot" }] });
        }
        toast("Fokus kamera diperbarui", "", "info");
      }
    } catch (_) {}
  }

  async function applyScannerZoom(val) {
    const z = Number(val || 1);
    scanner.zoom = z;
    const lbl = $("scanZoomVal");
    if (lbl) lbl.textContent = z.toFixed(1) + "x";
    if (!scanner.instance || !scanner.active) return;
    try {
      await scanner.instance.applyVideoConstraints({ advanced: [{ zoom: z }] });
    } catch (_) {}
  }

  async function toggleCamera() {
    if (scanner.active) {
      await stopScanner();
      updateScannerControlsDom();
      return;
    }
    if (!window.Html5Qrcode) return toast("Kamera belum siap", "Muat ulang halaman.", "warn");
    try {
      const placeholder = $("cameraPlaceholder");
      if (placeholder) placeholder.classList.add("hidden");
      let chosenId = null;
      try {
        if (window.Html5Qrcode.getCameras) {
          const cams = await window.Html5Qrcode.getCameras();
          if (Array.isArray(cams) && cams.length) {
            scanner.cameras = cams;
            if (!scanner.cameraIdx && cams.length > 1) {
              const best = pickBestCameraId(cams);
              const idx = cams.findIndex((c) => c.id === best);
              scanner.cameraIdx = idx >= 0 ? idx : 0;
            }
            if (cams[scanner.cameraIdx]) chosenId = cams[scanner.cameraIdx].id;
          }
        }
      } catch (_) {}

      const fmt = window.Html5QrcodeSupportedFormats;
      const supportedFormats = fmt
        ? [fmt.QR_CODE, fmt.CODE_128, fmt.CODE_39, fmt.EAN_13, fmt.EAN_8, fmt.ITF, fmt.CODABAR, fmt.DATA_MATRIX].filter((x) => x !== undefined)
        : undefined;
      scanner.instance = new window.Html5Qrcode("qrReader", {
        formatsToSupport: supportedFormats,
        experimentalFeatures: { useBarCodeDetectorIfSupported: true }
      });
      const scanCfg = {
        fps: 12,
        qrbox: (vw, vh) => ({
          width: Math.max(170, Math.min(280, Math.round(vw * 0.78))),
          height: Math.max(125, Math.min(195, Math.round(vh * 0.58)))
        }),
        aspectRatio: 1.333,
        disableFlip: false
      };
      const targets = [];
      if (chosenId) targets.push(chosenId);
      targets.push({ facingMode: scanner.facingMode });
      targets.push({ facingMode: scanner.facingMode === "environment" ? "user" : "environment" });

      let started = false;
      let lastErr = null;
      for (let i = 0; i < targets.length; i++) {
        try {
          await scanner.instance.start(targets[i], scanCfg, (decodedText) => handleDecodedBarcode(decodedText, "Kamera"), () => {});
          started = true;
          break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (!started) throw lastErr || new Error("Kamera tidak tersedia.");

      const vid = document.querySelector("#qrReader video");
      if (vid) {
        vid.setAttribute("playsinline", "true");
        vid.muted = true;
      }

      scanner.active = true;
      await syncCameraCapabilities();
      updateScannerControlsDom();
      if ((!scanner.cameras || !scanner.cameras.length) && window.Html5Qrcode.getCameras) {
        window.Html5Qrcode.getCameras().then((cams) => {
          if (Array.isArray(cams) && cams.length) scanner.cameras = cams;
        }).catch(() => {});
      }
    } catch (err) {
      scanner.active = false;
      updateScannerControlsDom();
      const msg = String(err && (err.name || err.message || err) || "");
      let desc = "Pastikan akses HTTPS dan izin kamera aktif.";
      if (/NotAllowed|Permission|denied/i.test(msg)) desc = "Izin kamera ditolak browser. Aktifkan izin kamera pada ikon gembok/pengaturan situs.";
      else if (/NotFound|Requested device not found/i.test(msg)) desc = "Perangkat kamera tidak ditemukan.";
      else if (/NotReadable|TrackStartError|in use/i.test(msg)) desc = "Kamera sedang digunakan aplikasi atau tab lain.";
      toast("Kamera gagal aktif", desc, "danger");
    }
  }

  async function stopScanner() {
    if (scanner.instance && scanner.active) {
      try { await scanner.instance.stop(); scanner.instance.clear(); } catch (_) {}
    }
    scanner.active = false;
    scanner.torchOn = false;
    scanner.hasZoom = false;
    scanner.instance = null;
  }

  async function switchCamera() {
    if (Array.isArray(scanner.cameras) && scanner.cameras.length > 1) {
      scanner.cameraIdx = (scanner.cameraIdx + 1) % scanner.cameras.length;
      const lbl = (scanner.cameras[scanner.cameraIdx].label || ("Lensa " + (scanner.cameraIdx + 1))).slice(0, 32);
      toast("Beralih kamera", lbl, "info");
    } else {
      scanner.facingMode = scanner.facingMode === "environment" ? "user" : "environment";
    }
    if (scanner.active) { await stopScanner(); await toggleCamera(); }
  }

  async function toggleTorch() {
    if (!scanner.instance || !scanner.active) return toast("Kamera belum aktif", "", "warn");
    try {
      scanner.torchOn = !scanner.torchOn;
      await scanner.instance.applyVideoConstraints({ advanced: [{ torch: scanner.torchOn }] });
      updateScannerControlsDom();
    } catch (_) {
      scanner.torchOn = false;
      updateScannerControlsDom();
      toast("Senter tidak didukung", "", "warn");
    }
  }

  async function handleDecodedBarcode(rawCode, source) {
    const code = String(rawCode || "").trim();
    const now = Date.now();
    if (!code || scanner.busy) return;
    if (source === "Kamera" && now - scanner.lastAnyAt < 1800) return;
    if (code === scanner.lastCode && now - scanner.lastAt < 8000) return;

    scanner.busy = true;
    scanner.lastCode = code;
    scanner.lastAt = now;
    scanner.lastAnyAt = now;
    if (source === "Kamera" && scanner.instance && scanner.active) {
      try { scanner.instance.pause(true); scanner.pausedForModal = true; } catch (_) {}
    }

    const idempotencyKey = makeUuid();
    const isLocked = state.scanMode === "ruangan" && state.activeSession;
    const roomCode = isLocked ? state.activeSession.kode_ruangan : null;
    const sesId = isLocked ? state.activeSession.id : null;

    if (!navigator.onLine) {
      pushOfflineQueue({
        idempotency_key: idempotencyKey,
        kode_scan: code,
        kode_ruangan: roomCode,
        sesi_id: sesId,
        kondisi: "Baik",
        waktu_perangkat: new Date().toISOString()
      });
      playFeedback(true);
      state.recentScans.unshift({ code, message: "Disimpan offline", ok: true, time: new Date().toLocaleTimeString("id-ID") });
      toast("Tersimpan Offline", code, "warn");
      scanner.busy = false;
      return;
    }

    try {
      const { data, error } = await state.sb.rpc("simpan_scan_idempoten", {
        p_idempotency_key: idempotencyKey,
        p_kode_scan: code,
        p_kode_ruangan: roomCode,
        p_sesi_id: sesId,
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

      if (data && data.found && data.already_scanned) {
        await openDuplicateScanModal(data);
      } else {
        await showFloatingScanCard(data, code);
      }

      const tasks = [loadSummary(), loadRooms()];
      if (roomCode) tasks.push(loadRoomAssets(roomCode));
      await Promise.allSettled(tasks);
      if (scanner.active) updateScanSessionDom();
      else render(false);
    } catch (err) {
      playFeedback(false);
      toast("Scan gagal", err.message, "danger");
    } finally {
      setTimeout(() => { scanner.busy = false; }, 500);
    }
  }

  function updateScanSessionDom() {
    if (state.page !== "scan") return;
    const ses = state.activeSession;
    const isRoomLocked = state.scanMode === "ruangan" && Boolean(ses);
    const assets = isRoomLocked ? (state.roomAssets[ses.kode_ruangan] || []) : [];
    const doneCount = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
    const total = assets.length || (ses ? Number(ses.total_aset || 0) : 0);
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const ptEl = $("scanProgressText");
    if (ptEl) ptEl.textContent = doneCount + " dari " + total + " aset (" + pct + "%)";
    const pbEl = $("scanProgressBar");
    if (pbEl) pbEl.style.width = Math.min(pct, 100) + "%";

    const rb = $("scanRecentBox");
    if (rb) {
      rb.innerHTML = state.recentScans.length
        ? '<div class="grid" style="gap:8px">' + state.recentScans.slice(0, 5).map((item) =>
            '<div class="asset-item ' + (item.ok ? "verified" : "mutasi") + '">' +
              '<div><h4>' + esc(item.code) + '</h4><p>' + esc(item.message) + '</p></div>' +
              '<span style="font-size:11px;color:var(--ink-muted)">' + esc(item.time) + '</span>' +
            '</div>'
          ).join("") + '</div>'
        : '<p style="font-size:12px;color:var(--ink-muted);margin:0">Belum ada barcode dipindai.</p>';
    }

    const rc = $("scanRightCard");
    if (rc && isRoomLocked) {
      const filteredAssets = assets.filter((a) => {
        const ok = a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi";
        if (state.scanFilter === "done") return ok;
        if (state.scanFilter === "pending") return !ok;
        return true;
      });
      rc.innerHTML =
        '<div class="row-actions" style="justify-content:space-between;margin-bottom:10px">' +
          '<h3 style="margin:0;font-size:15px">Daftar Aset Ruangan</h3>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="open-new-asset" data-room="' + esc(ses.kode_ruangan) + '">+ Aset Baru</button>' +
        '</div>' +
        '<div class="row-actions" style="margin-bottom:10px">' +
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
        '</div>';
    }
  }

  async function getSignedPhotoUrls(paths) {
    const list = Array.isArray(paths) ? paths.slice(0, 3) : [];
    const urls = [];
    for (const p of list) {
      try {
        const { data } = await state.sb.storage.from("media-aset").createSignedUrl(p, 3600);
        if (data && data.signedUrl) urls.push(data.signedUrl);
      } catch (_) {}
    }
    return urls;
  }

  async function openDuplicateScanModal(res) {
    const a = res.aset || {};
    const urls = await getSignedPhotoUrls(res.foto_paths);
    const photoHtml = urls.length
      ? '<div class="scan-photo-strip">' + urls.map((u) => '<img src="' + esc(u) + '" alt="Foto aset">').join("") + '</div>'
      : '<div class="m-card" style="background:var(--warn-bg);border-color:#f3d79e;margin:10px 0"><p class="m-card-sub" style="color:var(--warn)">Aset ini belum memiliki foto. Anda dapat menambahkan 1–3 foto (opsional).</p></div>';

    openModal(
      "Aset Sudah Pernah Discan",
      a.kode_inventaris + " · " + a.nama_ruangan,
      '<span class="badge badge-ok" style="margin-bottom:8px">Sudah Terverifikasi Sebelumnya</span>' +
      '<h3 style="margin:4px 0">' + esc(a.nama_aset) + '</h3>' +
      '<p style="margin:0 0 8px;font-size:12px;color:var(--ink-muted)">Petugas: <strong>' + esc(res.prev_scan_user || "-") + '</strong> · Waktu: ' + esc(localDateWib(res.prev_scan_time)) + '</p>' +
      photoHtml,
      '<button type="button" class="btn btn-outline" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">' + (urls.length ? "Kelola Foto" : "Tambah Foto (1–3)") + '</button>' +
      '<button type="button" class="btn btn-warn" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Lapor Kendala</button>' +
      '<button type="button" class="btn btn-primary" data-action="close-modal">Lanjut Scan</button>'
    );
  }

  async function showFloatingScanCard(res, rawCode) {
    const root = $("floatingRoot");
    if (!root) return;
    const found = Boolean(res && res.found && res.aset);
    const badgeCls = !found ? "badge-danger" : res.status_validasi === "Sesuai" ? "badge-ok" : "badge-warn";
    const urls = found ? await getSignedPhotoUrls(res.foto_paths) : [];
    const noPhoto = found && urls.length === 0;

    root.innerHTML =
      '<div class="floating-card">' +
        '<div class="row-actions" style="justify-content:space-between;margin-bottom:8px">' +
          '<span class="badge ' + badgeCls + '">' + esc(res.status_validasi || "Hasil Scan") + '</span>' +
          '<button type="button" class="close-btn" style="width:34px;height:34px" data-action="close-floating" aria-label="Tutup">&times;</button>' +
        '</div>' +
        '<h3 style="margin:0 0 4px;font-size:15px">' + esc(found ? res.aset.nama_aset : "Aset Tidak Terdaftar") + '</h3>' +
        '<p style="margin:0 0 10px;font-size:12px;color:var(--ink-muted)">Kode: ' + esc(found ? res.aset.kode_inventaris : rawCode) + (found ? " · " + esc(res.aset.nama_ruangan) : "") + '</p>' +
        (urls.length ? '<div class="scan-photo-strip">' + urls.map((u) => '<img src="' + esc(u) + '" alt="Foto aset">').join("") + '</div>' : '') +
        (noPhoto ? '<div class="m-card" style="background:var(--accent-soft);border-color:var(--accent-border);margin-bottom:10px;padding:10px"><p style="margin:0;font-size:12px;color:var(--accent)"><strong>Belum ada foto.</strong> Tambah 1–3 foto aset sekarang? (Opsional)</p></div>' : '') +
        '<div class="row-actions">' +
          (found
            ? '<button type="button" class="btn ' + (noPhoto ? "btn-primary" : "btn-outline") + ' btn-sm" data-action="open-media-asset" data-code="' + esc(res.aset.kode_inventaris) + '">' + (noPhoto ? "Tambah Foto (1–3)" : "Foto") + '</button>' +
              (res.status_validasi === "Mutasi" && state.activeSession
                ? '<button type="button" class="btn btn-primary btn-sm" data-action="open-move-form" data-code="' + esc(res.aset.kode_inventaris) + '" data-room="' + esc(state.activeSession.kode_ruangan) + '">Ajukan Pindah</button>'
                : '') +
              '<button type="button" class="btn btn-warn btn-sm" data-action="open-issue-form" data-code="' + esc(res.aset.kode_inventaris) + '">Kendala</button>' +
              (state.scanMode === "bebas" ? '<button type="button" class="btn btn-soft btn-sm" data-action="start-scan-room" data-code="' + esc(res.aset.kode_ruangan) + '">Kunci Ruang</button>' : '')
            : '<button type="button" class="btn btn-primary btn-sm" data-action="open-new-asset" data-room="" data-code="' + esc(rawCode) + '">Daftar Aset Baru</button>') +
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
      if (showToast) toast("Perangkat offline", "Sinkronisasi menunggu sinyal.", "warn");
      return;
    }
    if (!q.length) {
      if (showToast) toast("Antrean kosong", "", "ok");
      return;
    }
    if (!state.sb || !state.user) return;

    const remaining = [];
    let okCount = 0;
    for (const item of q) {
      const { error } = await state.sb.rpc("simpan_scan_idempoten", {
        p_idempotency_key: item.idempotency_key,
        p_kode_scan: item.kode_scan,
        p_kode_ruangan: item.kode_ruangan || null,
        p_sesi_id: item.sesi_id || null,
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
    setLoading(true, "Memperbarui sesi", "");
    try {
      const ses = state.activeSession;
      const assets = state.roomAssets[ses.kode_ruangan] || [];
      const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;

      const { error } = await state.sb
        .from("sesi_scan")
        .update({ status: newStatus, aset_terverifikasi: done, waktu_selesai: newStatus === "selesai" ? new Date().toISOString() : null })
        .eq("id", ses.id);
      if (error) throw error;

      if (newStatus === "selesai") {
        await notifyAdminSupervisor(
          "Opname Ruangan Selesai: " + ses.nama_ruangan,
          ses.nama_ruangan + " (" + ses.kode_ruangan + "): " + done + " dari " + assets.length + " aset terverifikasi."
        );
        state.activeSession = null;
        state.scanMode = "bebas";
        stopScanner();
        toast("Ruangan selesai", "", "ok");
        route("home");
      } else {
        state.activeSession.status = newStatus;
        toast("Sesi dijeda", "", "warn");
        render();
      }
      await loadInitialData();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // MODALS: ASET RUANGAN (DUAL VIEW), EDIT RUANGAN, USER, PERIODE, MEDIA, DBR
  // --------------------------------------------------------------------------
  async function openRoomAssetsModal(kodeRuangan) {
    setLoading(true, "Memuat aset", "");
    try {
      const assets = await loadRoomAssets(kodeRuangan);
      const room = state.rooms.find((r) => r.kode === kodeRuangan) || { nama: kodeRuangan };

      const desktopTable =
        '<div class="desktop-only-table table-wrap"><table class="table"><thead><tr><th>Nama Aset</th><th>Kode</th><th>Kondisi</th><th>Opname</th><th>Aksi</th></tr></thead><tbody>' +
        (assets.length
          ? assets.map((a) =>
              '<tr>' +
                '<td><strong>' + esc(a.nama_aset) + '</strong><br><span style="font-size:11px;color:var(--ink-muted)">' + esc(a.deskripsi_1 || "-") + '</span></td>' +
                '<td>' + esc(a.kode_inventaris) + '</td>' +
                '<td>' + esc(a.kondisi) + '</td>' +
                '<td><span class="badge ' + (a.status_opname === "Terverifikasi" ? "badge-ok" : a.status_opname === "Mutasi" ? "badge-warn" : "") + '">' + esc(a.status_opname) + '</span></td>' +
                '<td><div class="row-actions"><button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button><button type="button" class="btn btn-soft btn-sm" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Kendala</button></div></td>' +
              '</tr>'
            ).join("")
          : '<tr><td colspan="5" class="empty-state">Belum ada aset.</td></tr>') +
        '</tbody></table></div>';

      const mobileCards =
        '<div class="mobile-card-list">' +
          (assets.length
            ? assets.map((a) =>
                '<div class="m-card">' +
                  '<div class="m-card-top">' +
                    '<div><p class="m-card-title">' + esc(a.nama_aset) + '</p><p class="m-card-sub">' + esc(a.kode_inventaris) + ' · ' + esc(a.kondisi) + '</p></div>' +
                    '<span class="badge ' + (a.status_opname === "Terverifikasi" ? "badge-ok" : a.status_opname === "Mutasi" ? "badge-warn" : "") + '">' + esc(a.status_opname) + '</span>' +
                  '</div>' +
                  '<div class="row-actions">' +
                    '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
                    '<button type="button" class="btn btn-soft btn-sm" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Kendala</button>' +
                  '</div>' +
                '</div>'
              ).join("")
            : '<div class="empty-state"><p>Belum ada aset.</p></div>') +
        '</div>';

      openModal(
        room.nama,
        kodeRuangan + " · " + assets.length + " aset",
        desktopTable + mobileCards,
        '<button type="button" class="btn btn-primary" data-action="open-new-asset" data-room="' + esc(kodeRuangan) + '">+ Aset Baru</button>' +
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>',
        true
      );
    } catch (err) {
      toast("Gagal memuat", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openCategoryAssetsModal(kategori) {
    setLoading(true, "Memuat kategori", kategori);
    try {
      const { data, error } = await state.sb
        .from("aset")
        .select("kode_inventaris, nama_aset, merek, nama_ruangan, kondisi, status_opname")
        .eq("status_data", "aktif")
        .eq("kategori", kategori)
        .order("nama_aset", { ascending: true })
        .limit(100);
      if (error) throw error;

      const html = (data || []).length
        ? '<div class="grid" style="gap:8px">' + data.map((a) =>
            '<div class="m-card">' +
              '<div class="m-card-top">' +
                '<div><p class="m-card-title">' + esc(a.nama_aset) + '</p><p class="m-card-sub">' + esc(a.kode_inventaris) + ' · ' + esc(a.nama_ruangan) + ' · ' + esc(a.merek || "-") + '</p></div>' +
                '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
              '</div>' +
            '</div>'
          ).join("") + '</div>'
        : '<div class="empty-state"><p>Tidak ada data.</p></div>';

      openModal(kategori, "Menampilkan hingga 100 aset teratas", html, '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>', true);
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openEditRoomModal(kodeRuangan) {
    const r = state.rooms.find((x) => x.kode === kodeRuangan);
    if (!r) return;
    openModal(
      "Edit Ruangan",
      "Kode: " + r.kode,
      '<form id="editRoomForm" data-id="' + esc(r.id) + '">' +
        '<div class="form-grid">' +
          '<div class="field span2"><label for="erNama">Nama Ruangan</label><input id="erNama" class="control" value="' + esc(r.nama) + '" required></div>' +
          '<div class="field"><label for="erLokasi">Lokasi / Gedung</label><input id="erLokasi" class="control" value="' + esc(r.lokasi || "") + '"></div>' +
          '<div class="field"><label for="erLantai">Lantai</label><input id="erLantai" class="control" value="' + esc(r.lantai || "") + '"></div>' +
          '<div class="field span2"><label for="erPj">Penanggung Jawab (untuk TTD DBR)</label><input id="erPj" class="control" value="' + esc(r.penanggung_jawab || "") + '" placeholder="Nama pejabat penanggung jawab"></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Simpan</button></div>' +
      '</form>'
    );
  }

  async function handleEditRoomSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    setLoading(true, "Menyimpan ruangan", "");
    try {
      const { error } = await state.sb.from("ruangan").update({
        nama: $("erNama").value.trim(),
        lokasi: $("erLokasi").value.trim(),
        lantai: $("erLantai").value.trim(),
        penanggung_jawab: $("erPj").value.trim()
      }).eq("id", id);
      if (error) throw error;
      closeModal();
      toast("Ruangan diperbarui", "", "ok");
      await loadRooms();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openEditUserModal(uid) {
    const u = state.usersList.find((x) => x.id === uid);
    if (!u) return;
    const isAdmin = state.user.peran === "super_admin";
    const activeMods = Array.isArray(u.akses_modul) && u.akses_modul.length ? u.akses_modul : (ACCESS[u.peran] || []);
    const aksesHtml = isAdmin
      ? '<div class="field span2"><label>Hak Akses Modul (Kosong = Default Peran)</label><div class="akses-grid">' +
          MENU_ITEMS.filter((m) => m[0] !== "profile").map((m) =>
            '<label class="akses-item"><input type="checkbox" name="euAkses" value="' + esc(m[0]) + '"' + (activeMods.includes(m[0]) ? " checked" : "") + '><span>' + esc(m[1]) + '</span></label>'
          ).join("") +
        '</div></div>'
      : '';
    openModal(
      "Edit Data & Akses Pegawai",
      u.email,
      '<form id="editUserAccessForm" data-id="' + esc(u.id) + '">' +
        '<div class="form-grid">' +
          '<div class="field span2"><label for="euNama">Nama Lengkap</label><input id="euNama" class="control" value="' + esc(u.nama || "") + '" required></div>' +
          '<div class="field"><label for="euNip">ID SIMETRI</label><input id="euNip" class="control mono" value="' + esc(u.id_simetri || u.nip || "") + '"></div>' +
          '<div class="field"><label for="euHp">Nomor HP</label><input id="euHp" class="control" value="' + esc(u.nomor_hp || "") + '"></div>' +
          '<div class="field"><label for="euJab">Jabatan</label><input id="euJab" class="control" value="' + esc(u.jabatan || "") + '"></div>' +
          '<div class="field"><label for="euUnit">Unit Kerja</label><input id="euUnit" class="control" value="' + esc(u.unit_kerja || "") + '"></div>' +
          (isAdmin ? '<div class="field"><label for="euEmail">Email Akun</label><input id="euEmail" class="control" type="email" value="' + esc(u.email || "") + '"></div>' : '') +
          (isAdmin ? '<div class="field"><label for="euPassword">Sandi Baru (Opsional)</label><input id="euPassword" class="control" type="password" minlength="8" placeholder="Kosongkan jika tetap"></div>' : '') +
          '<div class="field"><label for="euPeran">Peran</label><select id="euPeran" class="control">' +
            '<option value="petugas"' + (u.peran === "petugas" ? " selected" : "") + '>Petugas Lapangan</option>' +
            '<option value="teknisi_meep"' + (u.peran === "teknisi_meep" ? " selected" : "") + '>Teknisi MEEP</option>' +
            '<option value="viewer"' + (u.peran === "viewer" ? " selected" : "") + '>Viewer</option>' +
            (isAdmin ? '<option value="supervisor"' + (u.peran === "supervisor" ? " selected" : "") + '>Supervisor</option>' : '') +
            (isAdmin ? '<option value="super_admin"' + (u.peran === "super_admin" ? " selected" : "") + '>Super Admin</option>' : '') +
          '</select></div>' +
          '<div class="field"><label for="euStatus">Status</label><select id="euStatus" class="control">' +
            '<option value="aktif"' + (u.status === "aktif" ? " selected" : "") + '>Aktif</option>' +
            '<option value="menunggu"' + (u.status === "menunggu" ? " selected" : "") + '>Menunggu</option>' +
            '<option value="nonaktif"' + (u.status === "nonaktif" ? " selected" : "") + '>Nonaktif</option>' +
          '</select></div>' +
          aksesHtml +
        '</div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-outline" data-action="open-upload-profile-photo" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '" style="margin-right:auto">Upload &amp; Crop Foto</button>' +
          '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
          '<button type="submit" class="btn btn-primary">Simpan Perubahan</button>' +
        '</div>' +
      '</form>'
    );
  }

  async function handleEditUserAccessSubmit(e) {
    e.preventDefault();
    const uid = e.target.getAttribute("data-id");
    const isAdmin = state.user.peran === "super_admin";
    const checkedMods = isAdmin
      ? Array.from(document.querySelectorAll('input[name="euAkses"]:checked')).map((c) => c.value).concat(["profile"])
      : null;
    setLoading(true, "Menyimpan data petugas", "");
    try {
      const { error } = await state.sb.rpc("kelola_pegawai_simetri", {
        p_user_id: uid,
        p_nama: $("euNama").value.trim(),
        p_nip: $("euNip").value.trim() || null,
        p_jabatan: $("euJab").value.trim() || null,
        p_unit_kerja: $("euUnit").value.trim() || null,
        p_nomor_hp: $("euHp").value.trim() || null,
        p_peran: $("euPeran").value,
        p_status: $("euStatus").value,
        p_akses_modul: checkedMods,
        p_email: isAdmin && $("euEmail") ? $("euEmail").value.trim() : null,
        p_password: isAdmin && $("euPassword") ? ($("euPassword").value || null) : null
      });
      if (error) throw error;
      closeModal();
      toast("Data pegawai diperbarui", "", "ok");
      await loadUsersList();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openNotificationsModal() {
    openModal(
      "Pusat Notifikasi",
      "Memuat pembaruan laporan & aktivitas...",
      '<div class="inline-loader"><div class="spinner"></div><span>Mengambil notifikasi terbaru...</span></div>'
    );
    try {
      const { data, error } = await state.sb
        .from("notifikasi_sistem")
        .select("*")
        .order("dibuat_pada", { ascending: false })
        .limit(25);
      if (error) throw error;
      state.notifications = Array.isArray(data) ? data : [];
      const body = state.notifications.length
        ? '<div class="notif-list">' + state.notifications.map((n) =>
            '<div class="notif-item' + (!n.dibaca ? " unread" : "") + '">' +
              '<div class="notif-item-head">' +
                '<span class="badge ' + (!n.dibaca ? "badge-warn" : "badge-info") + '">' + esc(n.jenis || "info") + '</span>' +
                '<span style="font-size:11px;color:var(--ink-muted)">' + esc(localDateWib(n.dibuat_pada)) + '</span>' +
              '</div>' +
              '<h4>' + esc(n.judul) + '</h4>' +
              '<p>' + esc(n.pesan || "-") + '</p>' +
              (!n.dibaca ? '<div style="margin-top:8px"><button type="button" class="btn btn-outline btn-sm" data-action="mark-notif-read" data-id="' + esc(n.id) + '">Tandai Dibaca</button></div>' : '') +
            '</div>'
          ).join("") + '</div>'
        : '<div class="empty-state"><p>Belum ada notifikasi sistem.</p></div>';
      const foot = state.notifications.some((n) => !n.dibaca)
        ? '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button><button type="button" class="btn btn-primary" data-action="mark-all-notifs-read">Tandai Semua Dibaca</button>'
        : '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>';
      openModal("Pusat Notifikasi", state.notifications.length + " notifikasi terbaru", body, foot);
    } catch (err) {
      openModal("Pusat Notifikasi", "Gagal memuat", '<p style="color:var(--danger)">' + esc(err.message) + '</p>', '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>');
    }
  }

  async function markNotifRead(id, all) {
    setLoading(true, "Memperbarui notifikasi", "");
    try {
      let q = state.sb.from("notifikasi_sistem").update({ dibaca: true });
      if (all) q = q.eq("dibaca", false);
      else q = q.eq("id", id);
      const { error } = await q;
      if (error) throw error;
      await loadUnreadNotifCount();
      render();
      await openNotificationsModal();
      toast("Notifikasi diperbarui", "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openNewPeriodModal() {
    openModal(
      "Mulai Periode Opname Baru",
      "Periode aktif sebelumnya akan diarsipkan otomatis.",
      '<form id="newPeriodForm">' +
        '<div class="field"><label for="npNama">Nama Periode</label><input id="npNama" class="control" placeholder="Contoh: Opname Semester 1 2027" required></div>' +
        '<div class="field"><label><input id="npReset" type="checkbox"> Reset status seluruh aset menjadi Belum Dipindai</label></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Aktifkan Periode</button></div>' +
      '</form>'
    );
  }

  async function handleNewPeriodSubmit(e) {
    e.preventDefault();
    setLoading(true, "Membuat periode baru", "");
    try {
      const { error } = await state.sb.rpc("mulai_periode_opname_baru", {
        p_nama: $("npNama").value.trim(),
        p_reset_status: $("npReset").checked
      });
      if (error) throw error;
      closeModal();
      toast("Periode baru aktif", "", "ok");
      await loadInitialData();
      await loadActivePeriod();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openManualScanModal() {
    openModal(
      "Input Kode Manual",
      "Masukkan kode inventaris atau nomor aset.",
      '<form id="manualScanForm">' +
        '<div class="field"><label for="manualBarcodeInput">Kode Inventaris</label>' +
        '<input id="manualBarcodeInput" class="control" placeholder="Contoh: 7420200309010021" required></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Verifikasi</button></div>' +
      '</form>'
    );
  }

  function openGlobalSearchModal() {
    openModal(
      "Cari Aset",
      "Ketik nama aset, kode inventaris, atau ruangan.",
      '<form id="globalSearchForm" class="toolbar" style="margin-bottom:12px">' +
        '<input id="globalSearchInput" class="control" placeholder="Minimal 2 karakter..." required>' +
        '<button type="submit" class="btn btn-primary">Cari</button>' +
      '</form>' +
      '<div id="globalSearchResult" class="empty-state"><p>Hasil pencarian tampil di sini.</p></div>',
      "", true
    );
  }

  async function handleGlobalSearchSubmit(e) {
    e.preventDefault();
    const q = $("globalSearchInput").value.trim();
    if (q.length < 2) return;
    const box = $("globalSearchResult");
    box.innerHTML = "<p>Mencari...</p>";
    const { data, error } = await state.sb
      .from("aset")
      .select("kode_inventaris, nama_aset, nama_ruangan, kondisi, status_opname")
      .eq("status_data", "aktif")
      .or("kode_inventaris.ilike.%" + q + "%,nama_aset.ilike.%" + q + "%,nama_ruangan.ilike.%" + q + "%")
      .limit(30);

    if (error) { box.innerHTML = "<p>" + esc(error.message) + "</p>"; return; }
    if (!data || !data.length) { box.innerHTML = "<p>Aset tidak ditemukan.</p>"; return; }
    box.className = "grid";
    box.style.gap = "8px";
    box.innerHTML = data.map((a) =>
      '<div class="m-card">' +
        '<div class="m-card-top">' +
          '<div><p class="m-card-title">' + esc(a.nama_aset) + '</p><p class="m-card-sub">' + esc(a.kode_inventaris) + ' · ' + esc(a.nama_ruangan) + '</p></div>' +
          '<span class="badge">' + esc(a.status_opname) + '</span>' +
        '</div>' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="open-media-asset" data-code="' + esc(a.kode_inventaris) + '">Foto</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="open-issue-form" data-code="' + esc(a.kode_inventaris) + '">Kendala</button>' +
        '</div>' +
      '</div>'
    ).join("");
  }

  function openIssueModal(kodeInv, presetJenis, presetRoom) {
    const jenisOpts = ["Aset Rusak", "Perpindahan Aset", "Aset Tidak Ditemukan", "Koreksi Data", "Penghapusan"];
    const chosenJenis = presetJenis || "Aset Rusak";
    const roomOpts = state.rooms.map((r) => '<option value="' + esc(r.kode) + '"' + (presetRoom && r.kode === presetRoom ? " selected" : "") + '>' + esc(r.nama) + '</option>').join("");
    openModal(
      chosenJenis === "Perpindahan Aset" ? "Ajukan Perpindahan Ruangan Aset" : "Lapor Kendala / Mutasi",
      chosenJenis === "Perpindahan Aset" ? "Setelah disetujui Supervisor/Admin, aset dan DBR ruangan otomatis berpindah." : "",
      '<form id="issueForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="issJenis">Jenis</label><select id="issJenis" class="control">' +
            jenisOpts.map((j) => '<option' + (j === chosenJenis ? " selected" : "") + '>' + j + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="issKode">Kode Inventaris</label><input id="issKode" class="control" value="' + esc(kodeInv || "") + '" required></div>' +
          '<div class="field"><label for="issRuang">Ruang Tujuan (jika pindah)</label><select id="issRuang" class="control"><option value="">-- Tetap --</option>' + roomOpts + '</select></div>' +
          '<div class="field"><label for="issKondisi">Kondisi</label><select id="issKondisi" class="control"><option>Baik</option><option>Rusak Ringan</option><option>Rusak Berat</option><option>Tidak Ditemukan</option></select></div>' +
          '<div class="field span2"><label for="issCatatan">Catatan</label><textarea id="issCatatan" class="control" required placeholder="Jelaskan alasan perpindahan / temuan..."></textarea></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Kirim</button></div>' +
      '</form>'
    );
  }

  async function handleIssueSubmit(e) {
    e.preventDefault();
    const kode = $("issKode").value.trim();
    const jenis = $("issJenis").value;
    const tujuan = $("issRuang").value;
    const catatan = $("issCatatan").value.trim();
    if (jenis === "Perpindahan Aset" && !tujuan) {
      return toast("Ruang tujuan wajib", "Pilih Ruang Tujuan untuk pengajuan perpindahan aset.", "warn");
    }
    setLoading(true, "Mengirim pengajuan", "");
    try {
      const { data: aset } = await state.sb.from("aset").select("id, nama_aset, kode_ruangan").eq("kode_inventaris", kode).maybeSingle();

      const { error } = await state.sb.from("pengajuan").insert({
        jenis, aset_id: aset ? aset.id : null, kode_inventaris: kode,
        nama_aset: aset ? aset.nama_aset : "Aset " + kode,
        kode_ruangan_asal: aset ? aset.kode_ruangan : "",
        kode_ruangan_tujuan: tujuan,
        kondisi_aktual: $("issKondisi").value,
        catatan, diajukan_oleh_id: state.user.id, diajukan_oleh_nama: state.user.nama
      });
      if (error) throw error;

      await notifyAdminSupervisor(
        "Pengajuan Baru: " + jenis,
        (aset ? aset.nama_aset : kode) + (tujuan ? " -> Ruang " + tujuan : "") + " - " + catatan
      );

      closeModal();
      toast("Pengajuan terkirim", "Menunggu persetujuan Supervisor atau Admin di menu Aktivitas.", "ok");
      await loadIssues();
      await loadSummary();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openNewAssetModal(roomCode, barcode) {
    const roomOpts = state.rooms.map((r) => '<option value="' + esc(r.kode) + '"' + (r.kode === roomCode ? " selected" : "") + '>' + esc(r.nama) + '</option>').join("");
    openModal(
      "Daftar Aset Baru",
      "",
      '<form id="newAssetForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="naNama">Nama Aset</label><input id="naNama" class="control" required></div>' +
          '<div class="field"><label for="naKode">Kode (opsional)</label><input id="naKode" class="control" value="' + esc(barcode || "") + '"></div>' +
          '<div class="field"><label for="naRuang">Ruangan</label><select id="naRuang" class="control" required>' + roomOpts + '</select></div>' +
          '<div class="field"><label for="naKondisi">Kondisi</label><select id="naKondisi" class="control"><option>Baik</option><option>Rusak Ringan</option><option>Rusak Berat</option></select></div>' +
          '<div class="field"><label for="naTahun">Tahun</label><input id="naTahun" class="control" type="number" min="1990" max="2035" value="' + new Date().getFullYear() + '"></div>' +
          '<div class="field"><label for="naUser">Pengguna</label><input id="naUser" class="control" value="KOYK"></div>' +
          '<div class="field span2"><label for="naDesc">Spesifikasi</label><textarea id="naDesc" class="control" placeholder="Merek, tipe, nomor seri..."></textarea></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
        '<button type="submit" class="btn btn-primary">Simpan</button></div>' +
      '</form>'
    );
  }

  async function handleNewAssetSubmit(e) {
    e.preventDefault();
    setLoading(true, "Mengirim aset baru", "");
    try {
      const nama = $("naNama").value.trim();
      const kode = $("naKode").value.trim();
      const ruang = $("naRuang").value;
      const { error } = await state.sb.from("pengajuan").insert({
        jenis: "Aset Baru", kode_inventaris: kode, nama_aset: nama,
        kode_ruangan_tujuan: ruang, kondisi_aktual: $("naKondisi").value,
        detail_json: { tahun: $("naTahun").value, pengguna: $("naUser").value.trim(), deskripsi: $("naDesc").value.trim() },
        catatan: $("naDesc").value.trim(), diajukan_oleh_id: state.user.id, diajukan_oleh_nama: state.user.nama
      });
      if (error) throw error;

      await notifyAdminSupervisor(
        "Pendaftaran Aset Baru: " + nama,
        "Ruangan " + ruang + (kode ? " (" + kode + ")" : "")
      );

      closeModal();
      toast("Aset baru diajukan", "", "ok");
      await loadIssues();
      await loadSummary();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openValidateIssueModal(id, decision) {
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    if (!req) return;
    const isApprove = decision === "disetujui";
    const moveInfo = req.kode_ruangan_tujuan && req.kode_ruangan_tujuan !== req.kode_ruangan_asal
      ? (req.kode_ruangan_asal || "-") + " -> " + req.kode_ruangan_tujuan
      : (req.kode_ruangan_tujuan || req.kode_ruangan_asal || "-");
    openModal(
      isApprove ? "Konfirmasi Persetujuan Pengajuan" : "Konfirmasi Penolakan Pengajuan",
      req.jenis + " · " + req.nama_aset,
      '<form id="validateIssueForm" data-id="' + esc(id) + '" data-decision="' + esc(decision) + '">' +
        '<div class="m-card" style="margin-bottom:12px">' +
          '<p class="m-card-title">' + esc(req.nama_aset) + ' (' + esc(req.kode_inventaris || "-") + ')</p>' +
          '<p class="m-card-sub">Ruangan: <strong>' + esc(moveInfo) + '</strong> · Pengaju: ' + esc(req.diajukan_oleh_nama) + '</p>' +
          (req.catatan ? '<p class="m-card-sub">Catatan: ' + esc(req.catatan) + '</p>' : '') +
        '</div>' +
        (isApprove && req.jenis === "Perpindahan Aset"
          ? '<p style="font-size:12px;color:var(--ok);margin:0 0 10px">Menyetujui akan langsung memindahkan aset dan memperbarui DBR ruangan asal &amp; tujuan.</p>'
          : '') +
        '<div class="field"><label for="viCatatan">' + (isApprove ? "Catatan Validator (Opsional)" : "Alasan Penolakan (Wajib)") + '</label>' +
          '<textarea id="viCatatan" class="control"' + (isApprove ? "" : " required") + ' placeholder="' + (isApprove ? "Catatan persetujuan..." : "Jelaskan alasan penolakan...") + '"></textarea>' +
        '</div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
          '<button type="submit" class="btn ' + (isApprove ? "btn-ok" : "btn-danger") + '">' + (isApprove ? "Setujui &amp; Perbarui Aset" : "Tolak Pengajuan") + '</button>' +
        '</div>' +
      '</form>'
    );
  }

  async function handleValidateIssueSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const decision = e.target.getAttribute("data-decision");
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    const catatan = ($("viCatatan").value || "").trim() || ("Divalidasi oleh " + state.user.nama);
    if (decision === "ditolak" && !($("viCatatan").value || "").trim()) {
      return toast("Alasan wajib diisi", "Masukkan alasan penolakan.", "warn");
    }
    setLoading(true, "Memvalidasi & menyinkronkan DBR", "");
    try {
      const { error } = await state.sb.rpc("validasi_pengajuan_simetri", {
        p_pengajuan_id: id, p_status: decision, p_catatan_validator: catatan
      });
      if (error) throw error;
      closeModal();

      const tasks = [loadIssues(), loadSummary(), loadRooms()];
      if (req && req.kode_ruangan_asal) tasks.push(loadRoomAssets(req.kode_ruangan_asal));
      if (req && req.kode_ruangan_tujuan && req.kode_ruangan_tujuan !== req.kode_ruangan_asal) {
        tasks.push(loadRoomAssets(req.kode_ruangan_tujuan));
      }
      await Promise.allSettled(tasks);
      if (state.dbrActiveRoom) {
        state.dbrAssets = state.roomAssets[state.dbrActiveRoom] || await loadRoomAssets(state.dbrActiveRoom);
      }
      render(false);
      toast("Pengajuan " + decision, decision === "disetujui" ? "Data aset & DBR ruangan telah diperbarui." : "", decision === "disetujui" ? "ok" : "warn");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openEditIssueModal(id) {
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    if (!req) return;
    const jenisOpts = ["Aset Rusak", "Perpindahan Aset", "Aset Tidak Ditemukan", "Koreksi Data", "Penghapusan", "Aset Baru"];
    const roomOpts = state.rooms.map((r) => '<option value="' + esc(r.kode) + '"' + (r.kode === req.kode_ruangan_tujuan ? " selected" : "") + '>' + esc(r.nama) + ' (' + esc(r.kode) + ')</option>').join("");
    openModal(
      "Edit Pengajuan / Mutasi Aset",
      req.nama_aset + " (" + (req.kode_inventaris || "-") + ") · Status: " + req.status,
      '<form id="editIssueForm" data-id="' + esc(id) + '">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="eiJenis">Jenis Pengajuan</label><select id="eiJenis" class="control">' +
            jenisOpts.map((j) => '<option' + (j === req.jenis ? " selected" : "") + '>' + j + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="eiKondisi">Kondisi Aktual</label><select id="eiKondisi" class="control">' +
            ["Baik", "Rusak Ringan", "Rusak Berat", "Tidak Ditemukan"].map((k) => '<option' + (k === req.kondisi_aktual ? " selected" : "") + '>' + k + '</option>').join("") +
          '</select></div>' +
          '<div class="field span2"><label for="eiRuang">Ruang Tujuan (jika Perpindahan Aset)</label><select id="eiRuang" class="control"><option value="">-- Tetap / Tidak Pindah --</option>' + roomOpts + '</select></div>' +
          '<div class="field span2"><label for="eiCatatan">Catatan</label><textarea id="eiCatatan" class="control" required>' + esc(req.catatan || "") + '</textarea></div>' +
        '</div>' +
        (req.status === "disetujui" ? '<p style="font-size:12px;color:var(--warn);margin:8px 0 0">Pengajuan ini sudah disetujui. Mengubah ruang tujuan atau kondisi akan langsung menyinkronkan master aset dan DBR.</p>' : '') +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Perubahan</button></div>' +
      '</form>'
    );
  }

  async function handleEditIssueSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    const jenis = $("eiJenis").value;
    const tujuan = $("eiRuang").value;
    const kondisi = $("eiKondisi").value;
    const catatan = $("eiCatatan").value.trim();
    if (jenis === "Perpindahan Aset" && !tujuan) return toast("Ruang tujuan wajib", "Pilih Ruang Tujuan.", "warn");
    setLoading(true, "Menyimpan perubahan pengajuan", "");
    try {
      const { error } = await state.sb.rpc("ubah_pengajuan_simetri", {
        p_pengajuan_id: id,
        p_jenis: jenis,
        p_kode_ruangan_tujuan: tujuan,
        p_kondisi_aktual: kondisi,
        p_catatan: catatan
      });
      if (error) throw error;
      closeModal();
      const tasks = [loadIssues(), loadSummary(), loadRooms()];
      if (req && req.kode_ruangan_asal) tasks.push(loadRoomAssets(req.kode_ruangan_asal));
      if (req && req.kode_ruangan_tujuan) tasks.push(loadRoomAssets(req.kode_ruangan_tujuan));
      if (tujuan && tujuan !== (req && req.kode_ruangan_tujuan)) tasks.push(loadRoomAssets(tujuan));
      await Promise.allSettled(tasks);
      if (state.dbrActiveRoom) state.dbrAssets = state.roomAssets[state.dbrActiveRoom] || await loadRoomAssets(state.dbrActiveRoom);
      render(false);
      toast("Pengajuan diperbarui", req && req.status === "disetujui" ? "Master aset & DBR disinkronkan." : "", "ok");
    } catch (err) {
      toast("Gagal ubah pengajuan", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openCancelIssueModal(id) {
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    if (!req) return;
    const isApproved = req.status === "disetujui";
    openModal(
      isApproved ? "Batalkan & Kembalikan Aset ke Semula" : "Batalkan Pengajuan",
      req.jenis + " · " + req.nama_aset,
      '<form id="cancelIssueForm" data-id="' + esc(id) + '">' +
        '<div class="m-card" style="margin-bottom:12px">' +
          '<p class="m-card-title">' + esc(req.nama_aset) + ' (' + esc(req.kode_inventaris || "-") + ')</p>' +
          '<p class="m-card-sub">Ruang Asal: <strong>' + esc(req.kode_ruangan_asal || "-") + '</strong> · Tujuan: <strong>' + esc(req.kode_ruangan_tujuan || "-") + '</strong></p>' +
        '</div>' +
        (isApproved
          ? '<p style="font-size:12px;color:var(--danger);margin:0 0 10px"><strong>Perhatian:</strong> Membatalkan pengajuan yang sudah disetujui akan otomatis mengembalikan ruangan/kondisi aset ke keadaan semula dan menyesuaikan DBR kedua ruangan.</p>'
          : '') +
        '<div class="field"><label for="ciAlasan">Alasan Pembatalan (Wajib)</label><textarea id="ciAlasan" class="control" required placeholder="Contoh: Salah pilih ruangan / aset tetap di ruangan semula..."></textarea></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button><button type="submit" class="btn btn-danger">' + (isApproved ? "Batalkan &amp; Kembalikan Aset" : "Batalkan Pengajuan") + '</button></div>' +
      '</form>'
    );
  }

  async function handleCancelIssueSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const req = (state.issues || []).find((x) => String(x.id) === String(id));
    const alasan = ($("ciAlasan").value || "").trim();
    if (!alasan) return toast("Alasan wajib", "Isi alasan pembatalan.", "warn");
    setLoading(true, "Membatalkan & menyinkronkan DBR", "");
    try {
      const { data, error } = await state.sb.rpc("batalkan_pengajuan_simetri", {
        p_pengajuan_id: id,
        p_alasan: alasan
      });
      if (error) throw error;
      closeModal();
      const tasks = [loadIssues(), loadSummary(), loadRooms()];
      if (req && req.kode_ruangan_asal) tasks.push(loadRoomAssets(req.kode_ruangan_asal));
      if (req && req.kode_ruangan_tujuan) tasks.push(loadRoomAssets(req.kode_ruangan_tujuan));
      await Promise.allSettled(tasks);
      if (state.dbrActiveRoom) state.dbrAssets = state.roomAssets[state.dbrActiveRoom] || await loadRoomAssets(state.dbrActiveRoom);
      render(false);
      toast("Pengajuan dibatalkan", data && data.reverted ? "Aset dan DBR telah dikembalikan ke posisi semula." : "", "ok");
    } catch (err) {
      toast("Gagal membatalkan", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openMediaAssetModal(kodeInv) {
    setLoading(true, "Memuat foto", "");
    try {
      const [{ data: list, error }, { data: histRows }] = await Promise.all([
        state.sb.from("media_aset").select("*").eq("kode_inventaris", kodeInv).order("dibuat_pada", { ascending: false }),
        state.sb.from("riwayat_lokasi_aset").select("*").eq("kode_inventaris", kodeInv).order("waktu_pindah", { ascending: false }).limit(25)
      ]);
      if (error) throw error;

      const items = await Promise.all((list || []).map(async (m) => {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrl(m.storage_path, 3600);
        return { ...m, signedUrl: signed ? signed.signedUrl : "" };
      }));

      const histHtml = Array.isArray(histRows) && histRows.length
        ? collapseWrap(
            "Jejak Lokasi & Riwayat Perpindahan Aset",
            '<span class="badge badge-info">' + histRows.length + ' catatan</span>',
            '<div class="table-wrap"><table class="excel-table">' +
              '<thead><tr><th>Waktu</th><th>Dari Ruangan</th><th>Ke Ruangan</th><th>Sumber &amp; Aktor</th><th>Keterangan</th></tr></thead>' +
              '<tbody>' +
                histRows.map((h) =>
                  '<tr>' +
                    '<td>' + esc(localDateWib(h.waktu_pindah)) + '</td>' +
                    '<td>' + esc(h.kode_ruangan_lama ? (h.kode_ruangan_lama + " · " + (h.nama_ruangan_lama || "")) : "-") + '</td>' +
                    '<td><strong>' + esc(h.kode_ruangan_baru + " · " + h.nama_ruangan_baru) + '</strong></td>' +
                    '<td>' + esc(h.sumber_perubahan) + '<br><span style="font-size:11px;color:var(--ink-muted)">' + esc(h.aktor_nama || "-") + '</span></td>' +
                    '<td>' + esc(h.keterangan || "-") + '</td>' +
                  '</tr>'
                ).join("") +
              '</tbody>' +
            '</table></div>',
            false
          )
        : '';

      const gridHtml = items.length
        ? '<div class="media-grid">' + items.map((m) =>
            '<div class="media-card">' +
              (m.signedUrl ? '<img src="' + esc(m.signedUrl) + '" alt="Foto ' + esc(kodeInv) + '">' : '<div style="height:100px;background:var(--surface-subtle)"></div>') +
              '<p style="margin:6px 0;font-size:11.5px"><strong>' + esc(m.kategori) + '</strong><br>' + esc(m.keterangan || "-") + '</p>' +
              (m.foto_utama
                ? '<span class="badge badge-ok">Foto Utama</span>'
                : '<button type="button" class="btn btn-outline btn-sm btn-block" data-action="set-main-photo" data-id="' + esc(m.id) + '" data-code="' + esc(kodeInv) + '">Jadikan Utama</button>') +
            '</div>'
          ).join("") + '</div>'
        : '<div class="empty-state"><p>Belum ada foto.</p></div>';

      state.mediaStaging = [];
      openModal(
        "Foto Aset (Maks. 6 Foto)",
        kodeInv + " · Tersimpan: " + items.length + " foto",
        '<form id="uploadMediaForm" data-code="' + esc(kodeInv) + '" style="margin-bottom:14px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-subtle)">' +
          '<div class="photo-picker-row">' +
            '<label class="photo-picker-btn" for="mediaCamInput">' + ICONS.media + '<span>Ambil Foto (Kamera)</span></label>' +
            '<label class="photo-picker-btn" for="mediaGalInput">' + ICONS.catalog + '<span>Pilih dari Galeri</span></label>' +
          '</div>' +
          '<input id="mediaCamInput" type="file" accept="image/*" capture="environment" class="hidden">' +
          '<input id="mediaGalInput" type="file" accept="image/*" multiple class="hidden">' +
          '<div id="mediaSelectedList"></div>' +
          '<button id="mediaUploadBtn" type="submit" class="btn btn-primary btn-block" style="margin-top:10px" disabled>Unggah Foto (<span id="mediaStageCount">0</span>)</button>' +
        '</form>' + gridHtml + (histHtml ? '<div style="margin-top:14px">' + histHtml + '</div>' : ''),
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>',
        true
      );
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function addMediaStagingFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const room = 6 - state.mediaStaging.length;
    if (room <= 0) return toast("Batas tercapai", "Maksimal 6 foto per unggahan.", "warn");
    const picked = files.slice(0, room);
    setLoading(true, "Mengompres " + picked.length + " foto", "Menyiapkan pratinjau...");
    try {
      const defaults = ["Foto Utama", "Foto Barcode", "Tampak Depan", "Tampak Belakang", "Tampak Samping", "Kondisi Fisik"];
      for (const f of picked) {
        const comp = await compressImage(f, 1200, 0.78);
        const idx = state.mediaStaging.length;
        state.mediaStaging.push({
          blob: comp.blob,
          previewUrl: URL.createObjectURL(comp.blob),
          sizeKb: comp.sizeKb,
          width: comp.width,
          height: comp.height,
          kategori: defaults[idx] || "Kondisi Fisik",
          keterangan: ""
        });
      }
      renderMediaSelectedPreview();
    } catch (err) {
      toast("Gagal kompres foto", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function renderMediaSelectedPreview() {
    const box = $("mediaSelectedList");
    const cnt = $("mediaStageCount");
    const btn = $("mediaUploadBtn");
    if (cnt) cnt.textContent = String(state.mediaStaging.length);
    if (btn) btn.disabled = state.mediaStaging.length === 0;
    if (!box) return;
    const opts = ["Foto Utama", "Foto Barcode", "Tampak Depan", "Tampak Belakang", "Tampak Samping", "Kondisi Fisik", "Kerusakan", "Lainnya"];
    box.innerHTML = state.mediaStaging.map((item, i) =>
      '<div class="media-batch-row">' +
        '<div style="position:relative">' +
          '<img src="' + item.previewUrl + '" alt="Preview ' + (i + 1) + '">' +
          '<span class="badge badge-ok" style="position:absolute;bottom:2px;left:2px;font-size:9px;padding:1px 4px">' + item.sizeKb + ' KB</span>' +
        '</div>' +
        '<div style="display:grid;gap:6px;flex:1">' +
          '<select class="control" data-media-kat="' + i + '">' +
            opts.map((o) => '<option value="' + o + '"' + (item.kategori === o ? " selected" : "") + '>' + o + '</option>').join("") +
          '</select>' +
          '<input class="control" data-media-ket="' + i + '" value="' + esc(item.keterangan) + '" placeholder="Keterangan foto ' + (i + 1) + ' (opsional)">' +
        '</div>' +
        '<button type="button" class="btn btn-soft btn-sm" data-action="media-stage-del" data-idx="' + i + '" aria-label="Hapus">&times;</button>' +
      '</div>'
    ).join("");
  }

  async function compressImage(file, maxDim = 960, quality = 0.68) {
    if (!file) throw new Error("Berkas foto tidak ditemukan.");
    if (file.size > 15 * 1024 * 1024) throw new Error("Ukuran foto maksimal 15 MB.");

    let source = null;
    let srcW = 0, srcH = 0;
    let objUrl = "";
    try {
      if (typeof window.createImageBitmap === "function") {
        try {
          const bmp = await window.createImageBitmap(file);
          source = bmp;
          srcW = bmp.width;
          srcH = bmp.height;
        } catch (_) {}
      }
      if (!source && typeof window.heic2any === "function") {
        try {
          const conv = await window.heic2any({ blob: file, toType: "image/jpeg", quality: 0.8 });
          const jBlob = Array.isArray(conv) ? conv[0] : conv;
          if (jBlob) {
            objUrl = URL.createObjectURL(jBlob);
            const img = await new Promise((resolve, reject) => {
              const im = new Image();
              im.onload = () => resolve(im);
              im.onerror = () => reject(new Error("decode fail"));
              im.src = objUrl;
            });
            source = img;
            srcW = img.naturalWidth || img.width;
            srcH = img.naturalHeight || img.height;
          }
        } catch (_) {}
      }
      if (!source) {
        const extMatch = String(file.name || "").match(/\.([a-z0-9]+)$/i);
        const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
        return {
          blob: file,
          width: 0,
          height: 0,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
          ext,
          mime: file.type || "image/jpeg"
        };
      }

      const encodeAt = (dim, q) => new Promise((res, rej) => {
        let w = srcW, h = srcH;
        if (Math.max(w, h) > dim) {
          if (w > h) { h = Math.round((h * dim) / w); w = dim; }
          else { w = Math.round((w * dim) / h); h = dim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.drawImage(source, 0, 0, w, h);
        canvas.toBlob((blob) => {
          if (!blob) return rej(new Error("Kompresi gagal."));
          res({ blob, width: w, height: h, sizeKb: Math.round(blob.size / 1024), ext: "jpg", mime: "image/jpeg" });
        }, "image/jpeg", q);
      });

      let out = await encodeAt(maxDim, quality);
      if (out.blob.size > 85 * 1024) out = await encodeAt(Math.min(maxDim, 860), 0.52);
      if (out.blob.size > 85 * 1024) out = await encodeAt(Math.min(maxDim, 720), 0.44);
      return out;
    } finally {
      if (objUrl) URL.revokeObjectURL(objUrl);
      if (source && typeof source.close === "function") { try { source.close(); } catch (_) {} }
    }
  }

  async function handleUploadMediaSubmit(e) {
    e.preventDefault();
    const kodeInv = e.target.getAttribute("data-code");
    const staged = state.mediaStaging || [];
    if (!staged.length) return toast("Belum ada foto", "Ambil dari kamera atau pilih dari galeri.", "warn");

    setLoading(true, "Mengunggah " + staged.length + " foto", "");
    try {
      const { data: aset } = await state.sb.from("aset").select("id, foto_utama_path").eq("kode_inventaris", kodeInv).maybeSingle();
      const safeKode = kodeInv.replace(/[^a-zA-Z0-9-]/g, "");

      let totalKb = 0;
      for (let i = 0; i < staged.length; i++) {
        const item = staged[i];
        totalKb += item.sizeKb;
        const path = safeKode + "/" + Date.now() + "-" + makeUuid().slice(0, 6) + ".jpg";

        const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, item.blob, { contentType: "image/jpeg", upsert: false });
        if (upErr) throw upErr;

        const isMain = (item.kategori === "Foto Utama" || (!aset?.foto_utama_path && i === 0));
        const { data: inserted, error: dbErr } = await state.sb.from("media_aset").insert({
          aset_id: aset ? aset.id : null, kode_inventaris: kodeInv, storage_path: path,
          kategori: item.kategori, keterangan: item.keterangan || item.kategori,
          ukuran_kb: item.sizeKb, lebar: item.width, tinggi: item.height,
          foto_utama: isMain,
          diunggah_oleh_id: state.user.id, diunggah_oleh_nama: state.user.nama
        }).select().single();
        if (dbErr) throw dbErr;

        if (isMain && inserted) {
          await state.sb.rpc("tetapkan_foto_utama", { p_media_id: inserted.id });
        }
      }

      state.mediaStaging = [];
      toast(staged.length + " foto tersimpan", totalKb + " KB total", "ok");
      await loadSummary();
      await openMediaAssetModal(kodeInv);
    } catch (err) {
      toast("Upload gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openDbrRoom(kodeRuangan) {
    setLoading(true, "Menyusun DBR A4", "");
    try {
      const room = state.rooms.find((r) => r.kode === kodeRuangan) || { kode: kodeRuangan, nama: kodeRuangan };
      const cfg = getDbrAdminConfig();
      state.dbrActiveRoom = kodeRuangan;
      state.dbrFullZoom = false;
      state.dbrSigners = {
        leftLabel: cfg.leftLabel,
        leftName: cfg.leftName,
        leftJabatan: cfg.leftJabatan,
        rightLabel: cfg.rightLabel,
        rightName: cfg.rightName || (room.penanggung_jawab && room.penanggung_jawab !== "-" ? room.penanggung_jawab : "..........................."),
        rightJabatan: cfg.rightJabatan || room.jabatan_pj || ""
      };
      state.dbrAssets = await loadRoomAssets(kodeRuangan);
      const previewNo = "DBR-" + room.kode + "-" + new Date().getFullYear();
      registerDocVerification({
        kode: previewNo,
        jenis: "DBR",
        nomor: previewNo,
        judul: "Daftar Barang Ruangan - " + room.nama,
        periode: room.kode + " · " + room.nama,
        totalItem: state.dbrAssets.length,
        signers: state.dbrSigners,
        ringkasan: "Total " + state.dbrAssets.length + " barang"
      });
      if (state.page !== "dbr") route("dbr");
      else render();
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openEditDbrSignersModal() {
    const sig = state.dbrSigners || {};
    openModal(
      "Edit Penandatangan DBR",
      "Sesuaikan 2 penandatangan yang tampil pada footer DBR A4.",
      '<form id="editDbrSignersForm">' +
        '<div class="form-grid">' +
          '<div class="field span2"><label for="sigLeftLabel">Judul Pihak 1 (Kiri)</label><input id="sigLeftLabel" class="control" value="' + esc(sig.leftLabel || "Petugas Verifikasi") + '" required></div>' +
          '<div class="field"><label for="sigLeftName">Nama Pihak 1</label><input id="sigLeftName" class="control" value="' + esc(sig.leftName || "") + '" required></div>' +
          '<div class="field"><label for="sigLeftJab">Jabatan Pihak 1</label><input id="sigLeftJab" class="control" value="' + esc(sig.leftJabatan || "") + '"></div>' +
          '<div class="field span2"><label for="sigRightLabel">Judul Pihak 2 (Kanan)</label><input id="sigRightLabel" class="control" value="' + esc(sig.rightLabel || "Penanggung Jawab Ruangan") + '" required></div>' +
          '<div class="field"><label for="sigRightName">Nama Pihak 2</label><input id="sigRightName" class="control" value="' + esc(sig.rightName || "") + '" required></div>' +
          '<div class="field"><label for="sigRightJab">Jabatan Pihak 2</label><input id="sigRightJab" class="control" value="' + esc(sig.rightJabatan || "") + '"></div>' +
          '<div class="field span2"><label><input id="sigSaveDefault" type="checkbox"> Simpan Penanggung Jawab (Pihak 2) sebagai default ruangan ini</label></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Terapkan</button></div>' +
      '</form>'
    );
  }

  async function handleEditDbrSignersSubmit(e) {
    e.preventDefault();
    state.dbrSigners = {
      leftLabel: $("sigLeftLabel").value.trim(),
      leftName: $("sigLeftName").value.trim(),
      leftJabatan: $("sigLeftJab").value.trim(),
      rightLabel: $("sigRightLabel").value.trim(),
      rightName: $("sigRightName").value.trim(),
      rightJabatan: $("sigRightJab").value.trim()
    };
    if ($("sigSaveDefault").checked && state.dbrActiveRoom) {
      const room = state.rooms.find((r) => r.kode === state.dbrActiveRoom);
      if (room && room.id) {
        try {
          await state.sb.from("ruangan").update({
            penanggung_jawab: state.dbrSigners.rightName,
            jabatan_pj: state.dbrSigners.rightJabatan
          }).eq("id", room.id);
          await loadRooms();
        } catch (_) {}
      }
    }
    closeModal();
    render();
    toast("Penandatangan diperbarui", "", "ok");
  }

  function openAdminDbrSignersModal() {
    const cfg = getDbrAdminConfig();
    openModal(
      "Pengaturan Penandatangan DBR",
      "Atur default 2 penandatangan DBR untuk seluruh kantor.",
      '<form id="adminDbrSignersForm">' +
        '<div class="form-grid">' +
          '<div class="field span2"><label for="admLeftLabel">Judul Pihak 1 (Kiri)</label><input id="admLeftLabel" class="control" value="' + esc(cfg.leftLabel || "Petugas Verifikasi") + '" required></div>' +
          '<div class="field"><label for="admLeftName">Nama Default Pihak 1 (Opsional)</label><input id="admLeftName" class="control" value="' + esc(cfg.leftName || "") + '" placeholder="Kosongkan = nama petugas cetak"></div>' +
          '<div class="field"><label for="admLeftJab">Jabatan Default Pihak 1</label><input id="admLeftJab" class="control" value="' + esc(cfg.leftJabatan || "") + '" placeholder="Kosongkan = jabatan petugas"></div>' +
          '<div class="field span2"><label for="admRightLabel">Judul Pihak 2 (Kanan)</label><input id="admRightLabel" class="control" value="' + esc(cfg.rightLabel || "Penanggung Jawab Ruangan") + '" required></div>' +
          '<div class="field"><label for="admRightName">Nama Default Pihak 2 (Opsional)</label><input id="admRightName" class="control" value="' + esc(cfg.rightName || "") + '" placeholder="Kosongkan = sesuai PJ ruangan"></div>' +
          '<div class="field"><label for="admRightJab">Jabatan Default Pihak 2</label><input id="admRightJab" class="control" value="' + esc(cfg.rightJabatan || "") + '" placeholder="Contoh: Kepala Subbagian Logistik"></div>' +
          '<div class="field span2"><label><input id="admApplyAllRooms" type="checkbox"> Terapkan Nama &amp; Jabatan Pihak 2 ke semua ruangan di database</label></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Pengaturan</button></div>' +
      '</form>'
    );
  }

  async function handleAdminDbrSignersSubmit(e) {
    e.preventDefault();
    const cfg = {
      leftLabel: $("admLeftLabel").value.trim() || "Petugas Verifikasi",
      leftName: $("admLeftName").value.trim(),
      leftJabatan: $("admLeftJab").value.trim(),
      rightLabel: $("admRightLabel").value.trim() || "Penanggung Jawab Ruangan",
      rightName: $("admRightName").value.trim(),
      rightJabatan: $("admRightJab").value.trim()
    };
    saveDbrAdminConfig(cfg);
    if ($("admApplyAllRooms").checked && (cfg.rightName || cfg.rightJabatan)) {
      setLoading(true, "Memperbarui semua ruangan", "");
      try {
        const patch = {};
        if (cfg.rightName) patch.penanggung_jawab = cfg.rightName;
        if (cfg.rightJabatan) patch.jabatan_pj = cfg.rightJabatan;
        await state.sb.from("ruangan").update(patch).neq("kode", "");
        await loadRooms();
      } catch (err) {
        toast("Peringatan", err.message, "warn");
      } finally {
        setLoading(false);
      }
    }
    closeModal();
    toast("Pengaturan DBR disimpan", "Format 2 penandatangan aktif.", "ok");
  }

  async function printAreaNow() {
    const area = $("printArea");
    if (area) {
      const imgs = Array.from(area.querySelectorAll("img"));
      await Promise.all(imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((res) => {
          const t = setTimeout(res, 3500);
          img.addEventListener("load", () => { clearTimeout(t); res(); }, { once: true });
          img.addEventListener("error", () => { clearTimeout(t); res(); }, { once: true });
        });
      }));
    }
    window.print();
  }

  async function printDbrDocument(kodeRuangan) {
    const room = state.rooms.find((r) => r.kode === kodeRuangan) || { kode: kodeRuangan, nama: kodeRuangan, id: null };
    const assets = state.dbrAssets || [];
    const done = assets.filter((a) => a.status_opname === "Terverifikasi" || a.status_opname === "Mutasi").length;
    const pct = assets.length ? Math.round((done / assets.length) * 100) : 0;
    const nomorDbr = "DBR-" + room.kode + "-" + Date.now().toString().slice(-6);
    const sig = state.dbrSigners || {};

    if (state.user.peran === "super_admin" || state.user.peran === "supervisor") {
      try {
        await state.sb.from("dokumen_dbr").insert({
          nomor_dbr: nomorDbr, ruangan_id: room.id || null, kode_ruangan: room.kode, nama_ruangan: room.nama,
          jenis: pct >= 100 ? "FINAL" : "DRAFT", total_aset: assets.length, aset_terverifikasi: done,
          persentase: pct, kode_verifikasi_qr: makeUuid(), dibuat_oleh_id: state.user.id, dibuat_oleh_nama: state.user.nama,
          petugas_nama: sig.leftName || state.user.nama, pj_nama: sig.rightName || "", pj_jabatan: sig.rightJabatan || ""
        });
      } catch (_) {}
    }

    const dbrHtml = buildDbrPaperHtml(room, assets, nomorDbr, pct);
    await registerDocVerification({
      kode: nomorDbr,
      jenis: "DBR",
      nomor: nomorDbr,
      judul: "Daftar Barang Ruangan - " + room.nama,
      periode: room.kode + " · " + room.nama,
      totalItem: assets.length,
      signers: sig,
      ringkasan: "Total " + assets.length + " barang (" + pct + "% terverifikasi)",
      salinanHtml: dbrHtml
    });

    $("printArea").innerHTML = dbrHtml;
    await printAreaNow();
  }

  function formatNilaiUkurShort(nilai, katKode) {
    if (!nilai || typeof nilai !== "object") return "-";
    const entries = Object.entries(nilai).filter((kv) => kv[1] !== "" && kv[1] !== null && kv[1] !== undefined && (!Array.isArray(kv[1]) || kv[1].length > 0));
    if (!entries.length) return "-";
    const cat = (state.meepCategories || []).find((c) => c.kode === katKode);
    const labelMap = {};
    if (cat && Array.isArray(cat.parameter_schema)) {
      cat.parameter_schema.forEach((f) => { labelMap[f.key] = f.label; });
    }
    return entries.map((kv) => (labelMap[kv[0]] || cleanLabel(kv[0])) + ": " + (Array.isArray(kv[1]) ? (kv[1].length + " foto") : kv[1])).join(" · ");
  }

  function renderMeepStageHtml() {
    if (!state.meepPhotoStaging.length) {
      return '<p style="margin:6px 0 0;font-size:11.5px;color:var(--ink-muted)">Belum ada foto patroli di antrean. Foto otomatis dikompresi sebelum dikirim.</p>';
    }
    return '<div style="display:grid;gap:8px;margin-top:8px">' +
      state.meepPhotoStaging.map((it, idx) =>
        '<div style="display:flex;align-items:center;gap:10px;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
          '<img src="' + esc(it.previewUrl) + '" alt="Foto ' + (idx + 1) + '" style="width:52px;height:52px;object-fit:cover;border-radius:6px">' +
          '<div style="flex:1;min-width:0"><strong style="font-size:12px;display:block">Foto Patroli #' + (idx + 1) + '</strong><span style="font-size:11px;color:var(--ok)">Terkompresi ' + it.sizeKb + ' KB</span></div>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="meep-stage-del" data-idx="' + idx + '" aria-label="Hapus foto">&times;</button>' +
        '</div>'
      ).join("") +
    '</div>';
  }

  function updateMeepStageUi() {
    const box = $("meepStageList");
    if (box) box.innerHTML = renderMeepStageHtml();
    const btn = $("meepSubmitBtn");
    if (btn) btn.textContent = "Simpan Ceklis & Logbook (" + state.meepPhotoStaging.length + " Foto)";
  }

  async function addMeepStagingFiles(fileList) {
    const raw = Array.from(fileList || []);
    if (!raw.length) return;
    const sisa = Math.max(0, 6 - state.meepPhotoStaging.length);
    if (sisa <= 0) return toast("Batas foto tercapai", "Maksimal 6 foto patroli per inspeksi.", "warn");
    setLoading(true, "Mengompresi foto patroli", "");
    try {
      for (let i = 0; i < Math.min(raw.length, sisa); i++) {
        const comp = await compressImage(raw[i], 1200, 0.78);
        const previewUrl = URL.createObjectURL(comp.blob);
        state.meepPhotoStaging.push({
          blob: comp.blob,
          ext: comp.ext,
          mime: comp.mime,
          previewUrl,
          sizeKb: Math.max(1, Math.round(comp.blob.size / 1024))
        });
      }
      updateMeepStageUi();
    } catch (err) {
      toast("Gagal proses foto", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleMeepSubmit(e) {
    e.preventDefault();
    const catKode = $("meepHiddenCat").value;
    const subModul = $("meepHiddenSub").value || "perangkat";
    const statusHasil = state.meepStatusChoice || "B";
    const catatan = ($("meepCatatan").value || "").trim();

    const nilaiUkur = {};
    let hasBadItem = false;
    document.querySelectorAll("#meepSubmitForm [data-meep-param]").forEach((inp) => {
      const k = inp.getAttribute("data-meep-param");
      if (!k) return;
      const val = inp.type === "number" ? (inp.value !== "" ? Number(inp.value) : null) : String(inp.value ?? "").trim();
      if (val !== null && val !== "") {
        nilaiUkur[k] = val;
        if (val === "R" || val === "P") hasBadItem = true;
      }
    });

    const finalStatus = (statusHasil === "B" || statusHasil === "N") && hasBadItem ? "P" : statusHasil;
    if ((finalStatus === "R" || finalStatus === "P") && !catatan) {
      return toast("Lengkapi catatan", "Temuan status R atau P wajib disertai catatan.", "warn");
    }

    const waktuVal = $("meepWaktuInspeksi") ? $("meepWaktuInspeksi").value : "";
    const isBack = isBackdateTime(waktuVal);
    const alasanBackdate = $("meepAlasanBackdate") ? $("meepAlasanBackdate").value.trim() : "";
    if (isBack && !alasanBackdate) {
      if ($("meepBackdateBox")) $("meepBackdateBox").classList.remove("hidden");
      if ($("meepAlasanBackdate")) $("meepAlasanBackdate").focus();
      return toast("Lengkapi alasan backdate", "Pencatatan mundur wajib diisi alasannya untuk reviu supervisor.", "warn");
    }

    const pt = state.meepSelectedPoint;
    const staged = state.meepPhotoStaging.slice(0, 6);
    const paramPhotos = state.meepParamPhotoStaging || {};
    const paramPhotoKeys = Object.keys(paramPhotos).filter((k) => Array.isArray(paramPhotos[k]) && paramPhotos[k].length > 0);
    setLoading(true, (staged.length || paramPhotoKeys.length) ? "Mengunggah foto & menyimpan ceklis" : "Menyimpan ceklis MEEP", "");
    try {
      const uploadedPaths = [];
      for (let i = 0; i < staged.length; i++) {
        const st = staged[i];
        const path = "meep/" + catKode + "/" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 6) + "." + (st.ext || "jpg");
        const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, st.blob, { contentType: st.mime || "image/jpeg", upsert: false });
        if (upErr) throw upErr;
        uploadedPaths.push(path);
      }
      for (const pk of paramPhotoKeys) {
        const list = paramPhotos[pk].slice(0, 4);
        const pkPaths = [];
        for (let i = 0; i < list.length; i++) {
          const st = list[i];
          if (st.storage_path) {
            pkPaths.push(st.storage_path);
          } else if (st.blob) {
            const path = "meep/" + catKode + "/kolom_" + pk + "_" + Date.now() + "_" + i + "." + (st.ext || "jpg");
            const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, st.blob, { contentType: st.mime || "image/jpeg", upsert: false });
            if (upErr) throw upErr;
            pkPaths.push(path);
          }
        }
        if (pkPaths.length) nilaiUkur[pk] = pkPaths;
      }
      const { error } = await state.sb.rpc("simpan_inspeksi_meep", {
        p_kategori_kode: catKode,
        p_titik_id: pt && pt.kategori_kode === catKode ? pt.id : null,
        p_kode_barcode: pt && pt.kategori_kode === catKode ? pt.kode_barcode : null,
        p_nama_unit: $("meepUnitName").value.trim(),
        p_lantai: $("meepLantai").value.trim() || "-",
        p_lokasi: $("meepLokasi").value.trim() || "-",
        p_sub_modul: subModul,
        p_shift: $("meepShiftSelect") ? $("meepShiftSelect").value : "Harian",
        p_status_hasil: finalStatus,
        p_nilai_ukur: nilaiUkur,
        p_catatan: catatan || null,
        p_foto_paths: uploadedPaths,
        p_waktu_inspeksi: parseLocalDateTimeWib(waktuVal),
        p_alasan_backdate: isBack ? alasanBackdate : null
      });
      if (error) throw error;
      state.meepPhotoStaging = [];
      state.meepParamPhotoStaging = {};
      state.meepBnrpValues = {};
      await loadMeepData();
      toast("Ceklis tersimpan", uploadedPaths.length ? uploadedPaths.length + " foto & logbook tercatat." : "Data masuk penuh & tercatat di Logbook.", "ok");
    } catch (err) {
      toast("Gagal simpan ceklis", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openMeepQrScannerModal() {
    openModal(
      "Scan QR Titik Patroli MEEP",
      "Arahkan kamera ke label QR perangkat atau zona MEEP.",
      '<div id="meepQrReaderBox" style="width:100%;min-height:260px;border-radius:8px;overflow:hidden;background:#18181b"></div>',
      '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>'
    );
    if (!window.Html5Qrcode) return;
    let bestId = null;
    try {
      if (window.Html5Qrcode.getCameras) {
        const cams = await window.Html5Qrcode.getCameras();
        bestId = pickBestCameraId(cams);
      }
    } catch (_) {}
    const qr = new window.Html5Qrcode("meepQrReaderBox", { experimentalFeatures: { useBarCodeDetectorIfSupported: true } });
    const onOk = (decoded) => {
      qr.stop().catch(() => {});
      const code = String(decoded || "").trim().toUpperCase();
      const found = state.meepPoints.find((p) => String(p.kode_barcode || "").toUpperCase() === code);
      closeModal();
      if (!found) return toast("QR tidak dikenal", "Kode " + code + " belum terdaftar di daftar titik MEEP.", "warn");
      const foundCat = (state.meepCategories || []).find((c) => c.kode === found.kategori_kode);
      state.meepTab = "ceklist";
      state.meepSubCheck = foundCat ? foundCat.sub_modul : "perangkat";
      state.meepSelectedCategory = found.kategori_kode;
      state.meepSelectedPoint = found;
      state.meepBnrpValues = {};
      render(false);
      toast("Titik ditemukan", found.nama_unit, "ok");
    };
    const targets = [];
    if (bestId) targets.push(bestId);
    targets.push({ facingMode: "environment" });
    targets.push({ facingMode: "user" });
    (async () => {
      for (let i = 0; i < targets.length; i++) {
        try {
          await qr.start(targets[i], { fps: 12, qrbox: 220 }, onOk, () => {});
          const video = document.querySelector("#meepQrReaderBox video");
          const track = video && video.srcObject && video.srcObject.getVideoTracks ? video.srcObject.getVideoTracks()[0] : null;
          if (track && track.applyConstraints) {
            const caps = track.getCapabilities ? track.getCapabilities() : {};
            if (caps && Array.isArray(caps.focusMode) && caps.focusMode.includes("continuous")) {
              track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {});
            }
            track.applyConstraints({ width: { ideal: 1280 }, height: { ideal: 720 } }).catch(() => {});
          }
          return;
        } catch (_) {}
      }
      toast("Kamera gagal aktif", "Pastikan izin kamera aktif pada browser/HP.", "danger");
    })();
  }

  function buildQrLabelCardHtml(p, selectable, isPicked) {
    const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=110x110&ecc=M&margin=2&color=2b050c&data=" + encodeURIComponent(p.kode_barcode || "");
    const techSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>';
    const selCls = selectable ? (" selectable " + (isPicked ? "is-picked" : "is-unpicked")) : "";
    const selAttr = selectable ? (' data-action="toggle-qr-pick" data-id="' + esc(p.id) + '"') : "";
    return (
      '<div class="qr-label-card' + selCls + '"' + selAttr + '>' +
        '<div class="qr-sticker-head">' +
          '<div class="qr-sticker-brand">' +
            '<img class="qr-sticker-logo" src="https://ik.imagekit.io/logojkdiy/SIMETRI%20(2).png" alt="Logo SIMETRI">' +
            '<div class="qr-sticker-brand-txt"><strong>SIMETRI</strong><span>Kantor OJK DIY</span></div>' +
          '</div>' +
          (selectable
            ? '<input type="checkbox" class="qr-pick-check" aria-label="Pilih ' + esc(p.kode_barcode) + '"' + (isPicked ? " checked" : "") + ' data-action="toggle-qr-pick" data-id="' + esc(p.id) + '">'
            : '<span class="qr-sticker-role">' + techSvg + '<span>MEEP</span></span>') +
        '</div>' +
        '<div class="qr-sticker-body">' +
          '<div class="qr-sticker-frame">' +
            '<img src="' + qrUrl + '" alt="QR ' + esc(p.kode_barcode) + '" width="90" height="90">' +
          '</div>' +
          '<span class="qr-sticker-scan-tag">Pindai QR Ceklis MEEP</span>' +
          '<table class="qr-sticker-table">' +
            '<tbody>' +
              '<tr><th>Kode Titik</th><td class="mono">' + esc(p.kode_barcode) + '</td></tr>' +
              '<tr><th>Nama Unit</th><td>' + esc(p.nama_unit) + '</td></tr>' +
              '<tr><th>Lantai / Zona</th><td>' + esc((p.lantai || "-") + " · " + (p.lokasi || "-")) + '</td></tr>' +
              '<tr><th>Formulir</th><td>' + esc(cleanLabel(p.kategori_kode || "-")) + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>'
    );
  }

  function getQrPickerFilteredPoints() {
    const pts = state.meepPoints || [];
    const q = String(state.qrPickQuery || "").trim().toLowerCase();
    const fl = String(state.qrPickLantai || "");
    const cat = String(state.qrPickCat || "");
    return pts.filter((p) => {
      if (fl && String(p.lantai || "-") !== fl) return false;
      if (cat && p.kategori_kode !== cat) return false;
      if (q && !(String(p.kode_barcode || "") + " " + String(p.nama_unit || "") + " " + String(p.lokasi || "") + " " + String(p.lantai || "")).toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => (floorRank(a.lantai) - floorRank(b.lantai)) || String(a.nama_unit || "").localeCompare(String(b.nama_unit || ""), "id"));
  }

  function refreshQrGeneratorGrid() {
    const grid = $("qrPickerGrid");
    if (!grid) return;
    const pts = state.meepPoints || [];
    const filtered = getQrPickerFilteredPoints();
    const sel = state.qrPickIds || {};
    grid.innerHTML = filtered.length
      ? filtered.map((p) => buildQrLabelCardHtml(p, true, Boolean(sel[p.id]))).join("")
      : '<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--ink-muted)">Tidak ada titik MEEP pada filter ini.</div>';
    const pickedCount = pts.filter((p) => Boolean(sel[p.id])).length;
    if ($("qrPickedCountBadge")) $("qrPickedCountBadge").textContent = pickedCount + " / " + pts.length + " dipilih";
    if ($("qrPrintBtn")) $("qrPrintBtn").textContent = "Cetak Stiker Terpilih (" + pickedCount + ")";
  }

  function openMeepQrGeneratorModal() {
    const pts = state.meepPoints || [];
    if (!state.qrPickIds) {
      state.qrPickIds = {};
      pts.forEach((p) => { state.qrPickIds[p.id] = true; });
    }
    const floors = Array.from(new Set(pts.map((p) => String(p.lantai || "-").trim()).filter(Boolean)))
      .sort((a, b) => floorRank(a) - floorRank(b) || a.localeCompare(b, "id"));
    const cats = state.meepCategories || [];
    const filtered = getQrPickerFilteredPoints();
    const sel = state.qrPickIds || {};
    const pickedCount = pts.filter((p) => Boolean(sel[p.id])).length;

    openModal(
      "Pilih & Cetak Stiker QR Titik MEEP",
      "Centang stiker yang ingin dicetak agar hemat kertas.",
      '<div class="qr-picker-toolbar">' +
        '<input id="qrPickSearch" class="control" type="search" placeholder="Cari kode, unit, lokasi..." value="' + esc(state.qrPickQuery || "") + '">' +
        '<select id="qrPickLantaiSel" class="control">' +
          '<option value="">Semua Lantai</option>' +
          floors.map((f) => '<option value="' + esc(f) + '"' + (state.qrPickLantai === f ? " selected" : "") + '>' + esc(f) + '</option>').join("") +
        '</select>' +
        '<select id="qrPickCatSel" class="control">' +
          '<option value="">Semua Formulir</option>' +
          cats.map((c) => '<option value="' + esc(c.kode) + '"' + (state.qrPickCat === c.kode ? " selected" : "") + '>' + esc(c.nama) + '</option>').join("") +
        '</select>' +
      '</div>' +
      '<div class="qr-picker-actions">' +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="qr-pick-filtered">Pilih Hasil Filter</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="qr-pick-all">Pilih Semua</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="qr-pick-none">Kosongkan</button>' +
        '</div>' +
        '<span id="qrPickedCountBadge" class="badge badge-info">' + pickedCount + ' / ' + pts.length + ' dipilih</span>' +
      '</div>' +
      '<div id="qrPickerGrid" class="qr-label-grid">' +
        (filtered.length
          ? filtered.map((p) => buildQrLabelCardHtml(p, true, Boolean(sel[p.id]))).join("")
          : '<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--ink-muted)">Tidak ada titik MEEP pada filter ini.</div>') +
      '</div>',
      '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>' +
      '<button id="qrPrintBtn" type="button" class="btn btn-primary" data-action="print-qr-labels">Cetak Stiker Terpilih (' + pickedCount + ')</button>',
      true
    );
    if ($("qrPickSearch")) $("qrPickSearch").addEventListener("input", (e) => { state.qrPickQuery = e.target.value; refreshQrGeneratorGrid(); });
    if ($("qrPickLantaiSel")) $("qrPickLantaiSel").addEventListener("change", (e) => { state.qrPickLantai = e.target.value; refreshQrGeneratorGrid(); });
    if ($("qrPickCatSel")) $("qrPickCatSel").addEventListener("change", (e) => { state.qrPickCat = e.target.value; refreshQrGeneratorGrid(); });
  }

  async function printQrLabels() {
    const sel = state.qrPickIds || {};
    const pts = (state.meepPoints || []).filter((p) => Boolean(sel[p.id]))
      .sort((a, b) => (floorRank(a.lantai) - floorRank(b.lantai)) || String(a.nama_unit || "").localeCompare(String(b.nama_unit || ""), "id"));
    if (!pts.length) return toast("Belum ada stiker dipilih", "Centang minimal 1 stiker QR sebelum mencetak.", "warn");
    const html =
      '<article class="dbr-paper">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #7d1022;padding-bottom:8px;margin-bottom:10px">' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<img src="./logo-ojk.png" alt="Logo OJK" width="84" height="38" style="object-fit:contain">' +
            '<div>' +
              '<div style="font-size:10px;font-weight:700;color:#7d1022;letter-spacing:0.06em">SIMETRI · KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</div>' +
              '<h2 style="text-align:left;margin:2px 0 0;font-size:14px">STIKER QR TITIK PATROLI &amp; CEKLIS MEEP</h2>' +
            '</div>' +
          '</div>' +
          '<span style="font-size:10px;color:#52525b;font-weight:600">' + pts.length + ' Stiker Terpilih</span>' +
        '</div>' +
        '<div class="qr-label-grid">' + pts.map((p) => buildQrLabelCardHtml(p, false, false)).join("") + '</div>' +
      '</article>';
    await waitAndPrint(html);
  }

  async function verifyMeepInspection(id, status) {
    if (!id || !status) return;
    setLoading(true, "Memperbarui verifikasi", "");
    try {
      const { error } = await state.sb
        .from("meep_inspeksi")
        .update({ status_verifikasi: status, diverifikasi_oleh: state.user.nama, waktu_verifikasi: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
      await loadMeepData();
      toast("Status MEEP diperbarui", status, "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function getFilteredMeepInspections() {
    return (state.meepInspections || []).filter((i) => {
      if (!matchDateRange(i.dibuat_pada, state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo)) return false;
      if (state.meepFilterStatus && i.status_hasil !== state.meepFilterStatus) return false;
      if (state.meepFilterCat && i.kategori_kode !== state.meepFilterCat) return false;
      return true;
    });
  }

  async function buildMeepOfficialDoc() {
    const filteredIns = sortChronoAsc(getFilteredMeepInspections(), "dibuat_pada");
    const allPhotoEntries = [];
    filteredIns.forEach((ins) => {
      if (Array.isArray(ins.foto_paths)) {
        ins.foto_paths.slice(0, 6).forEach((path) => {
          if (path) {
            allPhotoEntries.push({
              path,
              unit: ins.nama_unit,
              kat: cleanLabel(ins.kategori_kode),
              lokasi: (ins.lantai || "-") + " · " + (ins.lokasi || "-"),
              waktu: localDateWib(ins.dibuat_pada),
              teknisi: ins.teknisi_nama || "-",
              status: ins.status_hasil || "-",
              cat: ins.catatan || ""
            });
          }
        });
      }
    });
    const signedMap = await resolveSignedMap(allPhotoEntries.map((e) => e.path));
    const periodeLabel = state.meepFilterFrom || state.meepFilterTo
      ? (state.meepFilterFrom || "...") + " s.d. " + (state.meepFilterTo || "...")
      : (state.meepFilterPreset === "hari" ? "Hari Ini" : state.meepFilterPreset === "minggu" ? "7 Hari Terakhir" : state.meepFilterPreset === "bulan" ? "Bulan Berjalan" : "Semua Periode");
    const activeCatObj = state.meepFilterCat ? (state.meepCategories || []).find((c) => c.kode === state.meepFilterCat) : null;
    const titleText = activeCatObj ? ("FORMULIR " + activeCatObj.nama.toUpperCase()) : "LAPORAN RESMI PATROLI, CEKLIS & LOGSHEET MEEP";
    const verifyUrl = window.location.origin + window.location.pathname.replace(/index\.html$/, "") + "verifikasi.html?doc=MEEP-" + Date.now();
    const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=84x84&margin=2&data=" + encodeURIComponent(verifyUrl);

    const kopBlock = (sub) =>
      '<div style="display:flex;align-items:center;gap:14px;border-bottom:2px solid #7d1022;padding-bottom:10px;margin-bottom:12px">' +
        '<img src="./logo-ojk.png" alt="Logo OJK" width="96" height="44" style="object-fit:contain">' +
        '<div>' +
          '<div style="font-size:11px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
          '<h2 style="text-align:left;margin:2px 0;font-size:15px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
          '<div style="font-size:11px;color:#52525b">' + esc(sub) + '</div>' +
        '</div>' +
      '</div>';

    const footerBlock =
      '<div class="dbr-sign-block">' +
        '<div class="dbr-sign-grid" style="grid-template-columns:repeat(4,1fr);gap:10px;font-size:10px">' +
          '<div class="dbr-sign-box"><div>Pelaksana</div><div class="dbr-sign-space"></div><strong>' + esc(state.user.nama) + '</strong></div>' +
          '<div class="dbr-sign-box"><div>Diperiksa</div><div class="dbr-sign-space"></div><strong>Penyelia MEEP</strong></div>' +
          '<div class="dbr-sign-box"><div>Diketahui</div><div class="dbr-sign-space"></div><strong>Ka. Perawatan Gedung / BM</strong></div>' +
          '<div class="dbr-sign-box"><div>Disetujui</div><div class="dbr-sign-space"></div><strong>OJK DIY</strong></div>' +
        '</div>' +
        '<div style="margin-top:12px;padding-top:8px;border-top:1px solid #e4e4e7;display:flex;justify-content:flex-end;align-items:center;gap:10px">' +
          '<div style="text-align:right;font-size:9px;color:#52525b"><strong>Verifikasi Digital SIMETRI OJK DIY</strong><br>Pindai QR untuk validasi keaslian dokumen</div>' +
          '<img src="' + esc(qrUrl) + '" alt="QR Verifikasi" width="60" height="60" style="display:block;border:1px solid #e4e4e7;padding:2px;background:#fff">' +
        '</div>' +
      '</div>';

    const rowsPerPage = 16;
    const insChunks = [];
    if (!filteredIns.length) insChunks.push([]);
    else for (let i = 0; i < filteredIns.length; i += rowsPerPage) insChunks.push(filteredIns.slice(i, i + rowsPerPage));

    const validPhotos = allPhotoEntries.filter((e) => Boolean(signedMap[e.path]));
    const photoChunks = [];
    for (let i = 0; i < validPhotos.length; i += 32) photoChunks.push(validPhotos.slice(i, i + 32));

    const pagesHtml = insChunks.map((chunk, cIdx) => {
      const isLastTable = cIdx === insChunks.length - 1;
      const startNo = cIdx * rowsPerPage;
      return (
        '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Manrope,Arial,sans-serif">' +
          kopBlock(titleText + (insChunks.length > 1 ? " · HAL. " + (cIdx + 1) + "/" + insChunks.length : "")) +
          (cIdx === 0
            ? '<div class="dbr-meta"><div>' +
                '<div><strong>Periode Laporan:</strong> ' + esc(periodeLabel) + '</div>' +
                '<div><strong>Total Inspeksi:</strong> ' + filteredIns.length + ' titik · <strong>Bukti Foto:</strong> ' + validPhotos.length + ' lampiran</div>' +
                '<div><strong>Dicetak oleh:</strong> ' + esc(state.user.nama) + ' (' + esc(localDateWib(new Date())) + ')</div>' +
              '</div></div>'
            : '') +
          '<table class="dbr-table">' +
            '<thead><tr><th style="width:5%">No</th><th style="width:12%">Waktu</th><th style="width:16%">Unit / Titik</th><th style="width:12%">Lantai &amp; Shift</th><th>Parameter Ukur &amp; Ceklis</th><th style="width:7%">Status</th><th style="width:12%">Teknisi</th><th style="width:13%">Keterangan</th></tr></thead>' +
            '<tbody>' +
              (chunk.length
                ? chunk.map((r, idx) =>
                    '<tr><td style="text-align:center">' + (startNo + idx + 1) + '</td><td>' + esc(localDateWib(r.dibuat_pada)) + '</td><td><strong>' + esc(r.nama_unit) + '</strong><br><span style="font-size:8.5px;color:#52525b">' + esc(r.kategori_kode) + '</span></td><td>' + esc(r.lantai + ' · ' + (r.shift || "Harian")) + '</td><td style="font-size:9px">' + esc(formatNilaiUkurShort(r.nilai_ukur, r.kategori_kode)) + '</td><td style="text-align:center"><strong>' + esc(r.status_hasil) + '</strong></td><td>' + esc(r.teknisi_nama) + '</td><td>' + esc(r.catatan || "-") + '</td></tr>'
                  ).join("")
                : '<tr><td colspan="8" style="text-align:center">Tidak ada data inspeksi pada rentang filter.</td></tr>') +
            '</tbody>' +
          '</table>' +
          (isLastTable
            ? '<div style="margin-top:6px;font-size:9px;color:#52525b"><strong>Keterangan Kode:</strong> B = Baik · N = Normal · R = Rusak · P = Perbaikan · - = Strip</div>' +
              (!photoChunks.length ? footerBlock : '')
            : '') +
        '</article>'
      );
    });

    photoChunks.forEach((pChunk, pIdx) => {
      const isLastPhotoPage = pIdx === photoChunks.length - 1;
      pagesHtml.push(
        '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Manrope,Arial,sans-serif">' +
          kopBlock("LAMPIRAN FOTO BUKTI DUKUNG MEEP (" + (pIdx + 1) + "/" + photoChunks.length + ")") +
          '<div class="report-thumb-grid">' +
            pChunk.map((e) =>
              '<div class="report-thumb-card">' +
                '<img src="' + esc(signedMap[e.path]) + '" alt="Foto MEEP">' +
                '<div class="report-thumb-cap">' +
                  '<strong>' + esc(e.unit) + '</strong> [' + esc(e.status) + ']<br>' +
                  esc(e.kat + ' · ' + e.lokasi) + '<br>' +
                  esc(e.waktu + ' · ' + e.teknisi) + (e.cat ? '<br><em>' + esc(e.cat) + '</em>' : '') +
                '</div>' +
              '</div>'
            ).join("") +
          '</div>' +
          (isLastPhotoPage ? footerBlock : '') +
        '</article>'
      );
    });

    return { html: pagesHtml.join(""), filteredIns };
  }

  async function openMeepOjkPreview() {
    setLoading(true, "Menyiapkan pratinjau laporan MEEP", "");
    try {
      const { html } = await buildMeepOfficialDoc();
      openModal(
        "Pratinjau Laporan Resmi MEEP OJK",
        "Format siap cetak A4 dengan bukti foto dan QR verifikasi di pojok kanan bawah.",
        '<div style="max-height:62vh;overflow:auto;background:#f4f4f5;padding:12px;border-radius:8px">' + html + '</div>',
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>' +
        '<button type="button" class="btn btn-outline" data-action="export-meep-word">Unduh Word</button>' +
        '<button type="button" class="btn btn-primary" data-action="print-meep-report">Cetak PDF A4</button>'
      );
    } finally {
      setLoading(false);
    }
  }

  async function printMeepReport() {
    setLoading(true, "Menyusun Laporan Resmi OJK", "");
    try {
      const { html } = await buildMeepOfficialDoc();
      $("printArea").innerHTML = html;
      setTimeout(() => window.print(), 250);
    } finally {
      setLoading(false);
    }
  }

  async function exportMeepWord() {
    setLoading(true, "Menyiapkan dokumen Word", "");
    try {
      const { html } = await buildMeepOfficialDoc();
      const doc = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;font-size:11px;color:#111}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:5px;text-align:left;vertical-align:top}th{background:#7d1022;color:#fff}</style></head><body>' + html + '</body></html>';
      const blob = new Blob(["\ufeff", doc], { type: "application/msword;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Laporan_MEEP_OJK_DIY_" + toLocalIso() + ".doc";
      a.click();
      URL.revokeObjectURL(url);
      toast("Word diunduh", "Dokumen siap dibuka di Microsoft Word.", "ok");
    } finally {
      setLoading(false);
    }
  }

  function exportMeepExcel() {
    const rows = sortChronoAsc(getFilteredMeepInspections(), "dibuat_pada");
    const header = ["No", "Waktu", "Formulir", "Unit / Titik", "Lantai", "Lokasi", "Shift", "Parameter Ukur", "Status", "Verifikasi", "Teknisi", "Catatan"];
    const lines = [header.map(csvCell).join(",")];
    rows.forEach((r, idx) => {
      lines.push([
        idx + 1,
        localDateWib(r.dibuat_pada),
        cleanLabel(r.kategori_kode),
        r.nama_unit,
        r.lantai,
        r.lokasi,
        r.shift || "Harian",
        formatNilaiUkurShort(r.nilai_ukur, r.kategori_kode),
        r.status_hasil,
        r.status_verifikasi,
        r.teknisi_nama,
        r.catatan || "-"
      ].map(csvCell).join(","));
    });
    const blob = new Blob(["\ufeff", lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Rekap_MEEP_OJK_DIY_" + toLocalIso() + ".csv";
    a.click();
    URL.revokeObjectURL(url);
    toast("Excel/CSV diunduh", rows.length + " baris data MEEP.", "ok");
  }

  async function toggleMeepPlanCell(no, pekan, curStatus) {
    const order = ["", "Terjadwal", "Selesai", "Tertunda"];
    const next = order[(order.indexOf(curStatus || "") + 1) % order.length] || "Kosong";
    const progName = MEEP_PROGRAMS_17[no - 1] || ("Program " + no);
    const yr = new Date().getFullYear();
    const mo = Number(state.meepPlanMonth || (new Date().getMonth() + 1));
    setLoading(true, "Memperbarui Rencana Kerja", "");
    try {
      const { error } = await state.sb.rpc("toggle_rencana_meep_simetri", {
        p_tahun: yr,
        p_bulan: mo,
        p_pekan: pekan,
        p_nomor_program: no,
        p_nama_program: progName,
        p_status: next,
        p_catatan: ""
      });
      if (error) throw error;
      await loadMeepData();
      toast("Rencana diperbarui", progName + " · Pekan " + pekan + " -> " + (next === "Kosong" ? "Kosong" : next), "ok");
    } catch (err) {
      toast("Gagal ubah rencana", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openHardDeleteModal(entitas, targetId, label) {
    openModal(
      "Hapus Permanen (Hard Delete)",
      "Data akan dihapus permanen dari database, namun salinan snapshot tetap tercatat di Log Audit.",
      '<form id="hardDeleteForm">' +
        '<input type="hidden" id="hdEntity" value="' + esc(entitas) + '">' +
        '<input type="hidden" id="hdTargetId" value="' + esc(targetId) + '">' +
        '<div style="padding:10px 12px;border-radius:8px;background:var(--danger-bg);color:var(--danger);font-size:12.5px;margin-bottom:12px">' +
          '<strong>Target:</strong> ' + esc(label || targetId) + '<br>' +
          '<span>Entitas: ' + esc(entitas) + '</span>' +
        '</div>' +
        '<div class="field"><label for="hdAlasan">Alasan Penghapusan (Wajib, min. 3 karakter)</label>' +
          '<textarea id="hdAlasan" class="control" minlength="3" required placeholder="Contoh: Data duplikat uji coba / akun tidak aktif..."></textarea>' +
        '</div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
          '<button type="submit" class="btn btn-danger">Hapus Permanen</button>' +
        '</div>' +
      '</form>'
    );
  }

  async function handleHardDeleteSubmit(e) {
    e.preventDefault();
    const entitas = $("hdEntity").value;
    const targetId = $("hdTargetId").value;
    const alasan = ($("hdAlasan").value || "").trim();
    if (alasan.length < 3) return toast("Alasan terlalu singkat", "Isi minimal 3 karakter.", "warn");
    setLoading(true, "Menghapus permanen & mencatat audit", "");
    try {
      const { data, error } = await state.sb.rpc("hapus_permanen_simetri", {
        p_entitas: entitas,
        p_target_id: targetId,
        p_alasan: alasan
      });
      if (error) throw error;
      const paths = data && Array.isArray(data.deleted_paths) ? data.deleted_paths.filter(Boolean) : [];
      if (paths.length) {
        await state.sb.storage.from("media-aset").remove(paths).catch(() => {});
      }
      closeModal();
      if (entitas === "pengguna") await loadUsersList();
      else if (entitas === "pengajuan") await loadIssues();
      else if (entitas === "meep_inspeksi" || entitas === "meep_titik_perangkat" || entitas === "laporan_kerja" || entitas === "arsip_laporan_pdf") await loadMeepData();
      else if (entitas === "logbook_pegawai") await loadLogbookData();
      await loadAuditLogs();
      render(false);
      toast("Data dihapus permanen", "Jejak & snapshot tersimpan di Log Audit.", "ok");
    } catch (err) {
      toast("Gagal hapus permanen", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openAuditSnapshotModal(logId) {
    const log = (state.auditLogs || []).find((l) => String(l.id) === String(logId));
    if (!log) return;
    const snap = log.metadata && log.metadata.snapshot ? JSON.stringify(log.metadata.snapshot, null, 2) : "{}";
    openModal(
      "Snapshot Audit (" + esc(log.aksi) + ")",
      esc(log.entitas + " · " + localDateWib(log.dibuat_pada)),
      '<p style="margin:0 0 8px;font-size:12.5px"><strong>Ringkasan:</strong> ' + esc(log.ringkasan || "-") + '</p>' +
      '<pre style="max-height:50vh;overflow:auto;background:#18181b;color:#f4f4f5;padding:12px;border-radius:8px;font-size:11px;line-height:1.45">' + esc(snap) + '</pre>',
      '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
    );
  }

  async function approveUserQuick(uid) {
    const u = (state.usersList || []).find((x) => x.id === uid);
    if (!u) return;
    setLoading(true, "Menyetujui akun petugas", "");
    try {
      const { error } = await state.sb.rpc("kelola_pegawai_simetri", {
        p_user_id: uid,
        p_nama: u.nama,
        p_nip: u.id_simetri || u.nip || null,
        p_jabatan: u.jabatan || null,
        p_unit_kerja: u.unit_kerja || null,
        p_nomor_hp: u.nomor_hp || null,
        p_peran: u.peran === "super_admin" ? "petugas" : (u.peran || "petugas"),
        p_status: "aktif"
      });
      if (error) throw error;
      toast("Akun disetujui", u.nama + " sekarang aktif.", "ok");
      await loadUsersList();
    } catch (err) {
      toast("Gagal menyetujui", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function renderLkPhotoPreview() {
    const box = $("lkPhotoPreviewGrid");
    const cnt = $("lkPhotoCount");
    if (cnt) cnt.textContent = state.lkDraftPhotos.length + " / 10 foto";
    if (!box) return;
    box.innerHTML = state.lkDraftPhotos.map((p, idx) =>
      '<div class="photo-thumb-item">' +
        '<img src="' + esc(p.previewUrl) + '" alt="Foto ' + (idx + 1) + '">' +
        '<button type="button" class="photo-thumb-del" data-action="lk-del-photo" data-idx="' + idx + '" aria-label="Hapus foto">&times;</button>' +
      '</div>'
    ).join("");
  }

  function renderLkBiayaList() {
    const box = $("lkBiayaList");
    if (!box) return;
    box.innerHTML = state.lkDraftBiaya.map((b, idx) =>
      '<div class="biaya-row">' +
        '<input class="control" data-biaya-uraian="' + idx + '" placeholder="Uraian pembelian (cth: Kapasitor AC)" value="' + esc(b.uraian || "") + '">' +
        '<input class="control" type="number" data-biaya-rp="' + idx + '" placeholder="Rp" value="' + esc(b.jumlah_rp || "") + '">' +
        '<button type="button" class="btn btn-soft btn-sm" data-action="lk-del-biaya" data-idx="' + idx + '">Hapus</button>' +
      '</div>'
    ).join("");
  }

  async function openLaporanKerjaModal(editId) {
    const now = new Date();
    const wibTime = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
    const todayStr = now.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
    const existing = editId ? (state.laporanList || []).find((l) => l.id === editId) : null;

    state.lkEditId = existing ? existing.id : null;
    state.lkDraftPhotos = [];
    state.lkRemovedPaths = [];
    state.lkDraftBiaya = existing && Array.isArray(existing.laporan_kerja_biaya)
      ? existing.laporan_kerja_biaya.map((b) => ({ uraian: b.uraian, jumlah_rp: b.jumlah_rp, kwitansi_path: b.kwitansi_path || "" }))
      : [];

    if (existing && Array.isArray(existing.laporan_kerja_foto) && existing.laporan_kerja_foto.length) {
      const paths = existing.laporan_kerja_foto.map((f) => f.storage_path);
      try {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrls(paths, 3600);
        state.lkDraftPhotos = paths.map((p, i) => ({
          storage_path: p,
          previewUrl: signed && signed[i] && signed[i].signedUrl ? signed[i].signedUrl : ""
        }));
      } catch (_) {}
    }

    const pts = state.meepPoints || [];
    openModal(
      existing ? "Edit Laporan Kerja (" + existing.nomor_laporan + ")" : "Buat Laporan Kerja Baru",
      "Jam mulai otomatis terisi WIB. Maksimal 10 foto, biaya opsional.",
      '<form id="laporanKerjaForm">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="lkTanggal">Tanggal</label><input id="lkTanggal" class="control" type="date" value="' + esc(existing ? existing.tanggal : todayStr) + '" required></div>' +
          '<div class="field"><label for="lkJamMulai">Jam Mulai (Otomatis)</label><input id="lkJamMulai" class="control mono" value="' + esc(existing ? existing.jam_mulai : wibTime) + '" required></div>' +
          '<div class="field"><label for="lkJamSelesai">Jam Selesai (Opsional)</label><input id="lkJamSelesai" class="control mono" value="' + esc(existing && existing.jam_selesai ? existing.jam_selesai : "") + '" placeholder="cth: 11:30"></div>' +
          '<div class="field"><label for="lkJenis">Jenis Pekerjaan</label><select id="lkJenis" class="control">' +
            ["Perbaikan", "Perawatan", "Patroli", "Pembersihan", "Lainnya"].map((j) => '<option value="' + j + '"' + ((existing ? existing.jenis_pekerjaan : "Perawatan") === j ? " selected" : "") + '>' + j + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="lkTitik">Titik MEEP (Opsional)</label><select id="lkTitik" class="control"><option value="">Umum / Non-Titik</option>' +
            pts.map((p) => '<option value="' + esc(p.id) + '"' + (existing && existing.titik_id === p.id ? " selected" : "") + '>' + esc(p.kode_barcode) + ' · ' + esc(p.nama_unit) + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="lkLokasi">Lokasi</label><input id="lkLokasi" class="control" value="' + esc(existing ? existing.lokasi : "") + '" placeholder="cth: Lt. 2 Ruang Rapat" required></div>' +
          '<div class="field span2"><label for="lkUraian">Uraian Kegiatan</label><textarea id="lkUraian" class="control" required placeholder="Jelaskan pekerjaan yang dilakukan...">' + esc(existing ? existing.uraian_kegiatan : "") + '</textarea></div>' +
          '<div class="field span2"><label for="lkHasil">Hasil / Status Akhir</label><input id="lkHasil" class="control" value="' + esc(existing && existing.hasil ? existing.hasil : "") + '" placeholder="cth: Berfungsi normal kembali"></div>' +
          '<div class="field span2">' +
            '<label>Dokumentasi Foto (<span id="lkPhotoCount">0 / 10 foto</span>)</label>' +
            '<div class="photo-picker-row">' +
              '<label class="photo-picker-btn" for="lkCamInput">Ambil Foto (Kamera)</label>' +
              '<label class="photo-picker-btn" for="lkGalInput">Pilih dari Galeri</label>' +
            '</div>' +
            '<input id="lkCamInput" type="file" accept="image/*" capture="environment" class="hidden">' +
            '<input id="lkGalInput" type="file" accept="image/*" multiple class="hidden">' +
            '<div id="lkPhotoPreviewGrid" class="photo-thumb-grid"></div>' +
          '</div>' +
          '<div class="field span2">' +
            '<div class="row-actions" style="justify-content:space-between;margin-bottom:6px"><label style="margin:0">Pengeluaran / Anggaran (Opsional)</label><button type="button" class="btn btn-soft btn-sm" data-action="lk-add-biaya">+ Tambah Biaya</button></div>' +
            '<div id="lkBiayaList"></div>' +
          '</div>' +
        '</div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
          '<button type="submit" class="btn btn-outline" data-submit-mode="draf">Simpan Draf</button>' +
          '<button type="submit" class="btn btn-primary" data-submit-mode="ajukan">Ajukan ke Supervisor</button>' +
        '</div>' +
      '</form>'
    );
    renderLkPhotoPreview();
    renderLkBiayaList();
  }

  async function addLkPhotosFromFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const room = 10 - state.lkDraftPhotos.length;
    if (room <= 0) return toast("Batas tercapai", "Maksimal 10 foto per laporan.", "warn");
    const picked = files.slice(0, room);
    setLoading(true, "Mengompres & mengunggah foto", "");
    try {
      for (const f of picked) {
        const comp = await compressImage(f);
        const path = "laporan/" + state.user.id + "/" + Date.now() + "_" + Math.random().toString(36).slice(2, 6) + "." + comp.ext;
        const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, comp.blob, { contentType: comp.mime, upsert: false });
        if (upErr) throw upErr;
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrl(path, 3600);
        state.lkDraftPhotos.push({ storage_path: path, previewUrl: signed && signed.signedUrl ? signed.signedUrl : "" });
      }
      renderLkPhotoPreview();
    } catch (err) {
      toast("Gagal unggah foto", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleLaporanKerjaSubmit(e) {
    e.preventDefault();
    const submitter = e.submitter;
    const isAjukan = submitter && submitter.getAttribute("data-submit-mode") === "ajukan";
    setLoading(true, isAjukan ? "Mengajukan laporan kerja" : "Menyimpan draf", "");
    try {
      const { error } = await state.sb.rpc("simpan_laporan_kerja_simetri", {
        p_id: state.lkEditId || null,
        p_tanggal: $("lkTanggal").value,
        p_jam_mulai: $("lkJamMulai").value.trim(),
        p_jam_selesai: $("lkJamSelesai").value.trim() || null,
        p_jenis_pekerjaan: $("lkJenis").value,
        p_titik_id: $("lkTitik").value || null,
        p_lokasi: $("lkLokasi").value.trim(),
        p_uraian_kegiatan: $("lkUraian").value.trim(),
        p_hasil: $("lkHasil").value.trim() || null,
        p_ajukan: Boolean(isAjukan),
        p_foto_paths: state.lkDraftPhotos.map((p) => p.storage_path),
        p_biaya_items: state.lkDraftBiaya.filter((b) => String(b.uraian || "").trim() !== "")
      });
      if (error) throw error;
      if (state.lkRemovedPaths.length) {
        await state.sb.storage.from("media-aset").remove(state.lkRemovedPaths).catch(() => {});
        state.lkRemovedPaths = [];
      }
      closeModal();
      await loadMeepData();
      toast(isAjukan ? "Laporan diajukan" : "Draf tersimpan", isAjukan ? "Menunggu persetujuan Supervisor." : "Masih bisa diedit.", "ok");
    } catch (err) {
      toast("Gagal simpan laporan", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openReviewLaporanModal(id, mode) {
    const l = (state.laporanList || []).find((x) => x.id === id);
    if (!l) return;
    const isRevisiMode = mode === "revisi" || l.status === "Disetujui";
    openModal(
      isRevisiMode ? "Revisi Laporan Kerja" : "Review Laporan Kerja",
      l.nomor_laporan + " · " + l.petugas_nama,
      '<form id="reviewLaporanForm" data-id="' + esc(l.id) + '">' +
        '<p style="margin:0 0 10px;font-size:13px"><strong>Kegiatan:</strong> ' + esc(l.uraian_kegiatan) + '</p>' +
        '<div class="field"><label for="rlStatus">Keputusan</label><select id="rlStatus" class="control">' +
          '<option value="Disetujui"' + (!isRevisiMode ? " selected" : "") + '>Setujui Laporan</option>' +
          '<option value="Revisi"' + (isRevisiMode ? " selected" : "") + '>Kembalikan untuk Revisi</option>' +
        '</select></div>' +
        '<div class="field"><label for="rlCatatan">Catatan Reviewer</label><textarea id="rlCatatan" class="control" placeholder="Wajib diisi jika dikembalikan untuk revisi...">' + esc(l.catatan_reviewer || "") + '</textarea></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Keputusan</button></div>' +
      '</form>'
    );
  }

  function renderEmPhotoPreview() {
    const box = $("emPhotoGrid");
    const cnt = $("emPhotoCount");
    if (cnt) cnt.textContent = state.emDraftPhotos.length + " / 6 foto";
    if (!box) return;
    box.innerHTML = state.emDraftPhotos.length
      ? state.emDraftPhotos.map((p, idx) =>
          '<div class="photo-thumb-item">' +
            '<img src="' + esc(p.previewUrl) + '" alt="Foto ' + (idx + 1) + '">' +
            '<button type="button" class="photo-thumb-del" data-action="em-del-photo" data-idx="' + idx + '" aria-label="Hapus foto">&times;</button>' +
          '</div>'
        ).join("")
      : '<p style="margin:4px 0;font-size:11.5px;color:var(--ink-muted);grid-column:1/-1">Belum ada foto tersimpan.</p>';
  }

  async function addEmPhotosFromFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const sisa = Math.max(0, 6 - state.emDraftPhotos.length);
    if (sisa <= 0) return toast("Batas foto tercapai", "Maksimal 6 foto per ceklis MEEP.", "warn");
    setLoading(true, "Mengompresi foto", "");
    try {
      for (const f of files.slice(0, sisa)) {
        const comp = await compressImage(f, 1200, 0.78);
        const previewUrl = URL.createObjectURL(comp.blob);
        state.emDraftPhotos.push({ blob: comp.blob, ext: comp.ext, mime: comp.mime, storage_path: "", previewUrl });
      }
      renderEmPhotoPreview();
    } catch (err) {
      toast("Gagal proses foto", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function openEditMeepInspeksiModal(id) {
    const ins = (state.meepInspections || []).find((x) => x.id === id);
    if (!ins) return;
    const isMgr = isManagerRole();
    const cat = (state.meepCategories || []).find((c) => c.kode === ins.kategori_kode);
    const schema = cat && Array.isArray(cat.parameter_schema) ? cat.parameter_schema : [];
    const curVals = ins.nilai_ukur && typeof ins.nilai_ukur === "object" ? ins.nilai_ukur : {};
    const existingPaths = Array.isArray(ins.foto_paths) ? ins.foto_paths.filter(Boolean) : [];
    const paramPhotoFields = schema.filter((f) => f.type === "foto");
    const extraParamPaths = [];
    state.emParamPhotos = {};
    paramPhotoFields.forEach((f) => {
      const arr = Array.isArray(curVals[f.key]) ? curVals[f.key].filter(Boolean) : [];
      state.emParamPhotos[f.key] = arr.map((p) => ({ storage_path: String(p).trim().replace(/^\/+/, ""), previewUrl: "" }));
      arr.forEach((p) => extraParamPaths.push(String(p).trim().replace(/^\/+/, "")));
    });
    const signedMap = (existingPaths.length || extraParamPaths.length) ? await resolveSignedMap(existingPaths.concat(extraParamPaths)) : {};
    paramPhotoFields.forEach((f) => {
      state.emParamPhotos[f.key].forEach((it) => { it.previewUrl = signedMap[it.storage_path] || ""; });
    });
    state.emDraftPhotos = existingPaths.map((p) => ({
      storage_path: String(p).trim().replace(/^\/+/, ""),
      previewUrl: signedMap[String(p).trim().replace(/^\/+/, "")] || signedMap[p] || ""
    }));
    state.emRemovedPaths = [];

    const paramInputs = schema.map((f) => {
      const v = curVals[f.key] !== undefined && curVals[f.key] !== null ? String(curVals[f.key]) : "";
      if (f.type === "bnrp") {
        return '<div class="field"><label for="em_' + esc(f.key) + '">' + esc(f.label) + '</label><select id="em_' + esc(f.key) + '" data-em-param="' + esc(f.key) + '" class="control">' +
          ["B", "N", "R", "P", "-"].map((c) => '<option value="' + c + '"' + ((v || "B") === c ? " selected" : "") + '>' + c + '</option>').join("") +
        '</select></div>';
      }
      if (f.type === "foto") {
        const pList = (state.emParamPhotos && state.emParamPhotos[f.key]) || [];
        return (
          '<div class="field span2" style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface)">' +
            '<div class="row-actions" style="justify-content:space-between;margin-bottom:6px">' +
              '<label style="margin:0;font-weight:600">' + esc(f.label) + ' (Maks. 4)</label>' +
              '<span style="font-size:11px;color:var(--ink-muted)">' + pList.length + ' foto</span>' +
            '</div>' +
            '<input id="emParamCam_' + esc(f.key) + '" data-em-photo="' + esc(f.key) + '" type="file" accept="image/*" capture="environment" class="hidden">' +
            '<input id="emParamGal_' + esc(f.key) + '" data-em-photo="' + esc(f.key) + '" type="file" accept="image/*" multiple class="hidden">' +
            '<div class="row-actions">' +
              '<label for="emParamCam_' + esc(f.key) + '" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Kamera</label>' +
              '<label for="emParamGal_' + esc(f.key) + '" class="btn btn-outline btn-sm" style="cursor:pointer;flex:1">Galeri</label>' +
            '</div>' +
            '<div id="emParamGrid_' + esc(f.key) + '" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
              pList.map((it, pidx) =>
                '<div style="position:relative;width:54px;height:54px">' +
                  '<img src="' + esc(it.previewUrl) + '" alt="Foto komponen" style="width:54px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">' +
                  '<button type="button" data-action="emparam-photo-del" data-key="' + esc(f.key) + '" data-idx="' + pidx + '" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;border:0;border-radius:50%;background:var(--danger);color:#fff;font-size:11px;line-height:1">&times;</button>' +
                '</div>'
              ).join("") +
            '</div>' +
          '</div>'
        );
      }
      if (f.type === "select" && Array.isArray(f.options)) {
        return '<div class="field"><label for="em_' + esc(f.key) + '">' + esc(f.label) + '</label><select id="em_' + esc(f.key) + '" data-em-param="' + esc(f.key) + '" class="control">' +
          f.options.map((o) => '<option value="' + esc(o) + '"' + (v === o ? " selected" : "") + '>' + esc(o) + '</option>').join("") +
        '</select></div>';
      }
      return '<div class="field"><label for="em_' + esc(f.key) + '">' + esc(f.label) + '</label><input id="em_' + esc(f.key) + '" data-em-param="' + esc(f.key) + '" class="control" type="' + (f.type === "number" ? "number" : "text") + '" step="any" value="' + esc(v) + '"></div>';
    }).join("");

    openModal(
      "Edit Ceklis MEEP",
      esc(cleanLabel(ins.kategori_kode) + " · " + localDateWib(ins.dibuat_pada)),
      '<form id="editMeepInspeksiForm" data-id="' + esc(ins.id) + '" data-kat="' + esc(ins.kategori_kode) + '">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="emUnit">Nama Unit</label><input id="emUnit" class="control" value="' + esc(ins.nama_unit) + '" required></div>' +
          '<div class="field"><label for="emLantai">Lantai / Zona</label><input id="emLantai" class="control" value="' + esc(ins.lantai || "-") + '"></div>' +
          '<div class="field"><label for="emLokasi">Lokasi</label><input id="emLokasi" class="control" value="' + esc(ins.lokasi || "-") + '"></div>' +
          '<div class="field"><label for="emShift">Shift</label><select id="emShift" class="control">' +
            ["Harian", "08.00", "13.00", "16.00", "21.00"].map((s) => '<option value="' + s + '"' + ((ins.shift || "Harian") === s ? " selected" : "") + '>' + s + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="emWaktuInspeksi">Tanggal &amp; Jam Inspeksi</label><input id="emWaktuInspeksi" class="control" type="datetime-local" value="' + esc(toLocalDateTimeInput(ins.dibuat_pada)) + '"></div>' +
          '<div class="field"><label for="emAlasanBackdate">Alasan Backdate (Jika Mundur)</label><input id="emAlasanBackdate" class="control" value="' + esc(ins.alasan_backdate || "") + '" placeholder="Opsional jika waktu saat ini"></div>' +
          '<div class="field"><label for="emStatus">Status Kondisi</label><select id="emStatus" class="control">' +
            [["B", "B · Baik"], ["N", "N · Normal"], ["R", "R · Rusak"], ["P", "P · Perbaikan"], ["-", "- · Strip"]].map((p) => '<option value="' + p[0] + '"' + (ins.status_hasil === p[0] ? " selected" : "") + '>' + p[1] + '</option>').join("") +
          '</select></div>' +
          (isMgr
            ? '<div class="field"><label for="emVerif">Status Verifikasi</label><select id="emVerif" class="control">' +
                ["Menunggu", "Disetujui", "Tindak Lanjut"].map((s) => '<option value="' + s + '"' + (ins.status_verifikasi === s ? " selected" : "") + '>' + s + '</option>').join("") +
              '</select></div>'
            : '') +
          paramInputs +
          '<div class="field span2">' +
            '<label>Dokumentasi Foto (<span id="emPhotoCount">0 / 6 foto</span>)</label>' +
            '<div class="photo-picker-row">' +
              '<label class="photo-picker-btn" for="emCamInput">Ambil Foto (Kamera)</label>' +
              '<label class="photo-picker-btn" for="emGalInput">Pilih dari Galeri</label>' +
            '</div>' +
            '<input id="emCamInput" type="file" accept="image/*" capture="environment" class="hidden">' +
            '<input id="emGalInput" type="file" accept="image/*" multiple class="hidden">' +
            '<div id="emPhotoGrid" class="photo-thumb-grid"></div>' +
          '</div>' +
          '<div class="field span2"><label for="emCatatan">Catatan</label><textarea id="emCatatan" class="control">' + esc(ins.catatan || "") + '</textarea></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Perubahan</button></div>' +
      '</form>'
    );
    renderEmPhotoPreview();
  }

  async function handleEditMeepInspeksiSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const katKode = e.target.getAttribute("data-kat") || "MEEP";
    const nilaiUkur = {};
    e.target.querySelectorAll("[data-em-param]").forEach((el) => {
      const k = el.getAttribute("data-em-param");
      if (k && el.value !== "") nilaiUkur[k] = el.type === "number" ? Number(el.value) : el.value.trim();
    });
    setLoading(true, "Menyimpan perubahan & foto", "");
    try {
      const finalPaths = [];
      for (let i = 0; i < state.emDraftPhotos.length; i++) {
        const item = state.emDraftPhotos[i];
        if (item.storage_path) {
          finalPaths.push(item.storage_path);
        } else if (item.blob) {
          const path = "meep/" + katKode + "/" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 6) + "." + (item.ext || "jpg");
          const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, item.blob, { contentType: item.mime || "image/jpeg", upsert: false });
          if (upErr) throw upErr;
          finalPaths.push(path);
        }
      }
      const emParamMap = state.emParamPhotos || {};
      for (const pk of Object.keys(emParamMap)) {
        const list = (emParamMap[pk] || []).slice(0, 4);
        const pkPaths = [];
        for (let i = 0; i < list.length; i++) {
          const it = list[i];
          if (it.storage_path) {
            pkPaths.push(it.storage_path);
          } else if (it.blob) {
            const path = "meep/" + katKode + "/kolom_" + pk + "_" + Date.now() + "_" + i + "." + (it.ext || "jpg");
            const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, it.blob, { contentType: it.mime || "image/jpeg", upsert: false });
            if (upErr) throw upErr;
            pkPaths.push(path);
          }
        }
        if (pkPaths.length) nilaiUkur[pk] = pkPaths;
      }

      const { error } = await state.sb.rpc("ubah_inspeksi_meep_simetri", {
        p_id: id,
        p_nama_unit: $("emUnit").value.trim(),
        p_lantai: $("emLantai").value.trim() || "-",
        p_lokasi: $("emLokasi").value.trim() || "-",
        p_shift: $("emShift").value || "Harian",
        p_status_hasil: $("emStatus").value || "B",
        p_nilai_ukur: nilaiUkur,
        p_catatan: $("emCatatan").value.trim() || null,
        p_status_verifikasi: $("emVerif") ? $("emVerif").value : null,
        p_foto_paths: finalPaths,
        p_waktu_inspeksi: $("emWaktuInspeksi") ? parseLocalDateTimeWib($("emWaktuInspeksi").value) : null,
        p_alasan_backdate: $("emAlasanBackdate") ? ($("emAlasanBackdate").value.trim() || null) : null
      });
      if (error) throw error;
      if (state.emRemovedPaths.length) {
        await state.sb.storage.from("media-aset").remove(state.emRemovedPaths).catch(() => {});
        state.emRemovedPaths = [];
      }
      closeModal();
      await loadMeepData();
      toast("Ceklis diperbarui", "Data & foto tersimpan di Log Audit.", "ok");
    } catch (err) {
      toast("Gagal ubah ceklis", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function buildSchemaTableHeader(schema, leadHtml, trailHtml) {
    const hasGroup = schema.some((f) => Boolean(f.group));
    if (!hasGroup) {
      return '<tr>' + leadHtml.replace(/rowspan="2"\s*/g, "") + schema.map((f) => '<th>' + esc(f.label) + '</th>').join("") + trailHtml.replace(/rowspan="2"\s*/g, "") + '</tr>';
    }
    const groups = [];
    schema.forEach((f) => {
      const gName = f.group || "Parameter";
      if (!groups.length || groups[groups.length - 1].name !== gName) {
        groups.push({ name: gName, count: 1 });
      } else {
        groups[groups.length - 1].count += 1;
      }
    });
    const row1 = '<tr>' + leadHtml + groups.map((g) => '<th colspan="' + g.count + '">' + esc(g.name) + '</th>').join("") + trailHtml + '</tr>';
    const row2 = '<tr>' + schema.map((f) => '<th>' + esc(f.label) + (f.satuan ? '<br><span style="font-size:7px;font-weight:500">(' + esc(f.satuan) + ')</span>' : '') + '</th>').join("") + '</tr>';
    return row1 + row2;
  }

  async function saveHtmlAsCompressedPdfArchive(htmlContent, meta) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Arsip PDF hanya tersedia untuk Admin atau Supervisor.", "warn");
    if (!window.jspdf || !window.jspdf.jsPDF || !window.html2canvas) {
      return toast("Pustaka PDF belum siap", "Muat ulang halaman lalu coba kembali.", "warn");
    }
    setLoading(true, "Membuat & mengompres PDF untuk arsip Supabase", "");
    const stage = document.createElement("div");
    stage.style.cssText = "position:fixed;left:-12000px;top:0;width:820px;background:#ffffff;z-index:-1;";
    document.body.appendChild(stage);
    try {
      stage.innerHTML = htmlContent;
      const imgs = Array.from(stage.querySelectorAll("img"));
      await Promise.race([
        Promise.all(imgs.map((img) => {
          img.crossOrigin = "anonymous";
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise((res) => {
            img.addEventListener("load", res, { once: true });
            img.addEventListener("error", res, { once: true });
          });
        })),
        new Promise((res) => setTimeout(res, 5000))
      ]);

      const papers = Array.from(stage.querySelectorAll("article.dbr-paper, article.dbr-ojk-paper"));
      const nodes = papers.length ? papers : [stage];
      const { jsPDF } = window.jspdf;
      let pdf = null;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        stage.style.width = "820px";
        const canvas = await window.html2canvas(node, {
          scale: 1.35,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false
        });
        const orient = "p";
        const pageW = 210 - 16;
        const pageH = 297 - 16;
        const pxPerMm = canvas.width / pageW;
        const slicePxH = Math.floor(pageH * pxPerMm);
        const totalSlices = Math.max(1, Math.ceil(canvas.height / slicePxH));

        for (let sIdx = 0; sIdx < totalSlices; sIdx++) {
          const sy = sIdx * slicePxH;
          const sh = Math.min(slicePxH, canvas.height - sy);
          const sliceCv = document.createElement("canvas");
          sliceCv.width = canvas.width;
          sliceCv.height = sh;
          sliceCv.getContext("2d").drawImage(canvas, 0, sy, canvas.width, sh, 0, 0, canvas.width, sh);
          const imgData = sliceCv.toDataURL("image/jpeg", 0.72);
          if (!pdf) {
            pdf = new jsPDF({ orientation: orient, unit: "mm", format: "a4", compress: true });
          } else {
            pdf.addPage("a4", orient);
          }
          const drawH = sh / pxPerMm;
          pdf.addImage(imgData, "JPEG", 8, 8, pageW, drawH, undefined, "MEDIUM");
        }
      }

      const blob = pdf.output("blob");
      const sizeKb = Math.max(1, Math.round(blob.size / 1024));
      const cleanNo = String(meta.nomor || ("DOC-" + Date.now())).replace(/[^A-Za-z0-9\-_]/g, "-");
      const storagePath = "arsip-pdf/" + meta.jenis + "/" + cleanNo + "_" + Date.now() + ".pdf";
      const { error: upErr } = await state.sb.storage.from("media-aset").upload(storagePath, blob, { contentType: "application/pdf", upsert: false });
      if (upErr) throw upErr;

      const { error: rpcErr } = await state.sb.rpc("simpan_arsip_pdf_simetri", {
        p_nomor_dokumen: cleanNo,
        p_jenis_laporan: meta.jenis,
        p_judul: meta.judul,
        p_periode_label: meta.periode || "-",
        p_storage_path: storagePath,
        p_ukuran_kb: sizeKb
      });
      if (rpcErr) throw rpcErr;
      await registerDocVerification({
        kode: cleanNo,
        jenis: meta.jenis || "ARSIP_PDF",
        nomor: cleanNo,
        judul: meta.judul,
        periode: meta.periode || "-",
        totalItem: nodes.length,
        ringkasan: "Arsip PDF terkompresi (" + sizeKb + " KB)"
      });

      await loadMeepData();
      toast("PDF tersimpan ke Supabase", cleanNo + ".pdf (" + sizeKb + " KB)", "ok");
    } catch (err) {
      toast("Gagal simpan arsip PDF", err.message, "danger");
    } finally {
      if (stage.parentNode) stage.parentNode.removeChild(stage);
      setLoading(false);
    }
  }

  async function downloadArsipPdf(path, fileName) {
    if (!path) return;
    setLoading(true, "Membuka arsip PDF", "");
    try {
      const { data, error } = await state.sb.storage.from("media-aset").createSignedUrl(path, 3600);
      if (error || !data || !data.signedUrl) throw new Error(error ? error.message : "Tautan arsip tidak tersedia.");
      const a = document.createElement("a");
      a.href = data.signedUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.download = fileName || "Laporan_SIMETRI.pdf";
      a.click();
    } catch (err) {
      toast("Gagal unduh arsip", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  const MEEP_SHEET_ORDER = [
    "AC_TIMOHO", "FIRE_ALARM", "POMPA_PLUMBING", "FIRE_FIGHTING", "CCTV",
    "AC_SPLIT", "BALE_AGUNG", "LOG_PLUMBING", "LOG_POWER_HOUSE", "STP",
    "EXHAUST_FAN", "AC_VRF", "TOILET", "RUANG_BILAS", "PANTRY",
    "SIMOLEK", "PDAM_DEEPWELL", "PLN", "AC_SUHU_HARIAN"
  ];

  async function buildMeepFullBundleDoc(opts) {
    const cfg = opts || {};
    const includeRencana = cfg.includeRencana !== false;
    const includeLap = cfg.includeLaporanKerja !== false;
    const includeFoto = cfg.includeFoto !== false;
    const allowedSheets = Array.isArray(cfg.sheets) ? new Set(cfg.sheets) : null;

    const filteredIns = sortChronoAsc(getFilteredMeepInspections(), "dibuat_pada");
    const filteredLap = sortChronoAsc((state.laporanList || []).filter((l) =>
      matchDateRange(l.tanggal || l.dibuat_pada, state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo)
    ), "tanggal", "dibuat_pada");
    const periodeLabel = state.meepFilterFrom || state.meepFilterTo
      ? (state.meepFilterFrom || "...") + " s.d. " + (state.meepFilterTo || "...")
      : (state.meepFilterPreset === "hari" ? "Hari Ini" : state.meepFilterPreset === "minggu" ? "7 Hari Terakhir" : state.meepFilterPreset === "bulan" ? "Bulan Berjalan" : "Semua Periode");

    const allPaths = [];
    const photoMeta = [];
    if (includeFoto) {
      filteredIns.forEach((ins) => {
        if (allowedSheets && !allowedSheets.has(ins.kategori_kode)) return;
        if (Array.isArray(ins.foto_paths)) {
          ins.foto_paths.slice(0, 6).forEach((raw) => {
            const p = typeof raw === "string" ? raw.trim().replace(/^\/+/, "") : String((raw && (raw.storage_path || raw.path)) || "").trim().replace(/^\/+/, "");
            if (p) {
              allPaths.push(p);
              photoMeta.push({
                path: p,
                unit: ins.nama_unit,
                kat: cleanLabel(ins.kategori_kode),
                lokasi: (ins.lantai || "-") + " · " + (ins.lokasi || "-"),
                shift: ins.shift || "Harian",
                waktu: localDateWib(ins.dibuat_pada),
                teknisi: ins.teknisi_nama || "-",
                status: ins.status_hasil || "-",
                ket: ins.catatan || ""
              });
            }
          });
        }
      });
      if (includeLap) {
        filteredLap.forEach((l) => {
          if (Array.isArray(l.laporan_kerja_foto) && l.laporan_kerja_foto[0]) {
            const p = String(l.laporan_kerja_foto[0].storage_path || "").trim().replace(/^\/+/, "");
            if (p) allPaths.push(p);
          }
        });
      }
    }
    filteredIns.forEach((ins) => {
      if (allowedSheets && !allowedSheets.has(ins.kategori_kode)) return;
      if (ins.nilai_ukur && typeof ins.nilai_ukur === "object") {
        Object.values(ins.nilai_ukur).forEach((v) => {
          if (Array.isArray(v)) {
            v.forEach((raw) => {
              const p = String(raw || "").trim().replace(/^\/+/, "");
              if (p) allPaths.push(p);
            });
          }
        });
      }
    });
    const signedMap = await resolveSignedMap(allPaths);

    const kopHtml = (sub) =>
      '<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #7d1022;padding-bottom:8px;margin-bottom:10px">' +
        '<img src="./logo-ojk.png" alt="Logo OJK" width="84" height="38" style="object-fit:contain">' +
        '<div>' +
          '<div style="font-size:9.5px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
          '<h2 style="text-align:left;margin:1px 0;font-size:13.5px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
          '<div style="font-size:10px;color:#52525b">' + esc(sub) + '</div>' +
        '</div>' +
      '</div>';

    const qrFooter = (code) => {
      const vUrl = buildVerifUrl(code);
      const qSrc = "https://api.qrserver.com/v1/create-qr-code/?size=60x60&margin=1&data=" + encodeURIComponent(vUrl);
      registerDocVerification({
        kode: code,
        jenis: "MEEP",
        nomor: code,
        judul: "Laporan Pemeliharaan dan Inspeksi MEEP",
        periode: periodeLabel,
        totalItem: filteredIns.length,
        ringkasan: "Lembar MEEP " + code + " (" + periodeLabel + ")"
      });
      return (
        '<div style="margin-top:12px;padding-top:7px;border-top:1px solid #d4d4d8;display:flex;justify-content:flex-end;align-items:center;gap:8px;page-break-inside:avoid">' +
          '<div style="text-align:right;font-size:8.5px;color:#52525b"><strong>Verifikasi Digital SIMETRI OJK DIY</strong><br><span class="mono">' + esc(code) + '</span></div>' +
          '<img src="' + esc(qSrc) + '" alt="QR Verifikasi" width="56" height="56" style="display:block;border:1px solid #000;padding:2px;background:#fff">' +
        '</div>'
      );
    };

    const planMonth = Number(state.meepPlanMonth || (new Date().getMonth() + 1));
    const planMap = {};
    (state.meepRencana || []).forEach((r) => { if (Number(r.bulan) === planMonth) planMap[r.nomor_program + "_" + r.pekan] = r.status; });

    const byCat = {};
    filteredIns.forEach((i) => {
      if (!byCat[i.kategori_kode]) byCat[i.kategori_kode] = [];
      byCat[i.kategori_kode].push(i);
    });

    const sheetSections = [];
    if (includeRencana) {
      sheetSections.push(
        '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
          kopHtml("LAPORAN PEMELIHARAAN DAN INSPEKSI MEEP (" + periodeLabel.toUpperCase() + ")") +
          '<div class="dbr-meta"><div>' +
            '<div><strong>Periode:</strong> ' + esc(periodeLabel) + '</div>' +
            '<div><strong>Total Inspeksi MEEP:</strong> ' + filteredIns.length + ' data · <strong>Laporan Kerja:</strong> ' + filteredLap.length + ' data</div>' +
            '<div><strong>Dicetak oleh:</strong> ' + esc(state.user.nama) + ' (' + esc(localDateWib(new Date())) + ')</div>' +
          '</div></div>' +
          '<div style="font-size:10.5px;font-weight:700;color:#7d1022;margin:8px 0 5px">RENCANA KERJA MEEP NON-VENDOR (17 PROGRAM)</div>' +
          '<table class="dbr-table"><thead><tr><th style="width:6%">No</th><th>Program Pekerjaan</th><th style="width:12%">Pekan I</th><th style="width:12%">Pekan II</th><th style="width:12%">Pekan III</th><th style="width:12%">Pekan IV</th></tr></thead><tbody>' +
            MEEP_PROGRAMS_17.map((prog, idx) => {
              const no = idx + 1;
              return '<tr><td style="text-align:center">' + no + '</td><td>' + esc(prog) + '</td>' +
                [1, 2, 3, 4].map((pk) => '<td style="text-align:center">' + esc(planMap[no + "_" + pk] || "-") + '</td>').join("") +
              '</tr>';
            }).join("") +
          '</tbody></table>' +
          qrFooter("MEEP-RK-" + toLocalIso()) +
        '</article>'
      );
    }

    let sheetNo = 1;
    const extraCats = (state.meepCategories || []).map((c) => c.kode).filter((k) => !MEEP_SHEET_ORDER.includes(k));
    const orderedSheets = MEEP_SHEET_ORDER.concat(extraCats);

    orderedSheets.forEach((kode) => {
      if (allowedSheets && !allowedSheets.has(kode)) return;
      const rows = byCat[kode] || [];
      if (!rows.length) return;
      const catObj = (state.meepCategories || []).find((c) => c.kode === kode);
      const schema = catObj && Array.isArray(catObj.parameter_schema) ? catObj.parameter_schema : [];
      const isBnrp = catObj && catObj.sub_modul === "fasilitas";
      const isMatrix = kode === "PLN" || schema.length >= 9;

      if (isMatrix && schema.length) {
        const chunkSize = 6;
        const totalChunks = Math.ceil(rows.length / chunkSize);
        for (let ci = 0; ci < totalChunks; ci++) {
          const chunk = rows.slice(ci * chunkSize, (ci + 1) * chunkSize);
          const colHeads = chunk.map((r) => {
            const d = new Date(r.dibuat_pada);
            const tglStr = isNaN(d.getTime()) ? "-" : d.toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit", year: "2-digit" });
            const jamStr = isNaN(d.getTime()) ? "" : d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
            return '<th style="text-align:center">' + esc(tglStr) + '<br><span style="font-size:6.5px;font-weight:500">' + esc(r.shift && r.shift !== "Harian" ? ("Shift " + r.shift) : jamStr) + '</span><br><span style="font-size:6.2px;font-weight:400;opacity:0.9">' + esc(String(r.nama_unit || "").slice(0, 22)) + '</span></th>';
          }).join("");

          const itemRows = schema.map((f, idx) => {
            const cells = chunk.map((r) => {
              const nv = r.nilai_ukur && typeof r.nilai_ukur === "object" ? r.nilai_ukur : {};
              if (f.type === "foto" && Array.isArray(nv[f.key]) && nv[f.key].length) {
                const imgs = nv[f.key].slice(0, 3).map((raw) => {
                  const u = signedMap[String(raw || "").trim().replace(/^\/+/, "")];
                  return u ? '<img src="' + esc(u) + '" alt="Foto" class="report-mini-img">' : '';
                }).join("");
                return '<td style="text-align:center">' + (imgs || "-") + '</td>';
              }
              const val = nv[f.key] !== undefined && nv[f.key] !== null && nv[f.key] !== "" && !Array.isArray(nv[f.key]) ? String(nv[f.key]) : "-";
              return '<td style="text-align:center">' + esc(val) + '</td>';
            }).join("");
            return (
              '<tr>' +
                '<td class="matrix-col-no">' + (idx + 1) + '</td>' +
                '<td class="matrix-col-item">' + esc(f.label) + '</td>' +
                '<td class="matrix-col-sat">' + esc(f.satuan || "") + '</td>' +
                cells +
              '</tr>'
            );
          }).join("");

          const metaFooterRows =
            '<tr><td class="matrix-col-no">-</td><td class="matrix-col-item">STATUS</td><td class="matrix-col-sat"></td>' +
              chunk.map((r) => '<td style="text-align:center"><strong>' + esc(r.status_hasil) + '</strong></td>').join("") +
            '</tr>' +
            '<tr><td class="matrix-col-no">-</td><td class="matrix-col-item">PETUGAS</td><td class="matrix-col-sat"></td>' +
              chunk.map((r) => '<td style="text-align:center;font-size:7px">' + esc(r.teknisi_nama) + '</td>').join("") +
            '</tr>' +
            '<tr><td class="matrix-col-no">-</td><td class="matrix-col-item">CATATAN</td><td class="matrix-col-sat"></td>' +
              chunk.map((r) => '<td style="font-size:7px">' + esc(r.catatan || "-") + '</td>').join("") +
            '</tr>';

          const pageTag = totalChunks > 1 ? (" (HAL. " + (ci + 1) + "/" + totalChunks + ")") : "";
          sheetSections.push(
            '<article class="dbr-paper print-sheet-break matrix-sheet" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
              kopHtml((catObj ? catObj.nama.toUpperCase() : kode) + " · " + periodeLabel.toUpperCase() + pageTag) +
              '<table class="dbr-table">' +
                '<thead><tr><th class="matrix-col-no">NO</th><th class="matrix-col-item">ITEM</th><th class="matrix-col-sat">SAT</th>' + colHeads + '</tr></thead>' +
                '<tbody>' + itemRows + metaFooterRows + '</tbody>' +
              '</table>' +
              (ci === totalChunks - 1
                ? '<div class="dbr-sign-block">' +
                    '<div class="dbr-sign-grid" style="grid-template-columns:repeat(4,1fr);gap:8px;font-size:8.5px">' +
                      '<div class="dbr-sign-box"><div>Pelaksana</div><div class="dbr-sign-space" style="height:34px"></div><strong>' + esc(state.user.nama) + '</strong></div>' +
                      '<div class="dbr-sign-box"><div>Diperiksa</div><div class="dbr-sign-space" style="height:34px"></div><strong>Penyelia MEEP</strong></div>' +
                      '<div class="dbr-sign-box"><div>Diketahui</div><div class="dbr-sign-space" style="height:34px"></div><strong>Ka. Perawatan Gedung</strong></div>' +
                      '<div class="dbr-sign-box"><div>Disetujui</div><div class="dbr-sign-space" style="height:34px"></div><strong>Kantor OJK DIY</strong></div>' +
                    '</div>' +
                    qrFooter("MEEP-" + String(sheetNo).padStart(2, "0") + "-" + kode) +
                  '</div>'
                : '') +
            '</article>'
          );
        }
        sheetNo++;
        return;
      }

      const leadHtml = '<th rowspan="2">No</th><th rowspan="2">Tanggal &amp; Waktu</th><th rowspan="2">Unit / Lokasi</th><th rowspan="2">Shift</th>';
      const trailHtml = isBnrp
        ? '<th rowspan="2">Kondisi</th><th rowspan="2">Petugas</th><th rowspan="2">Keterangan</th>'
        : '<th rowspan="2">Status</th><th rowspan="2">Petugas</th><th rowspan="2">Keterangan</th>';
      const theadRows = buildSchemaTableHeader(schema, leadHtml, trailHtml);
      const totalCols = 4 + schema.length + 3;
      const wideClass = totalCols > 8 ? " wide-sheet" : "";
      const paramPct = schema.length ? (42.5 / schema.length) : 0;
      const colGroupHtml =
        '<colgroup>' +
          '<col style="width:3.5%">' +
          '<col style="width:10.5%">' +
          '<col style="width:14.5%">' +
          '<col style="width:5.5%">' +
          schema.map(() => '<col style="width:' + paramPct.toFixed(2) + '%">').join("") +
          '<col style="width:4.5%">' +
          '<col style="width:9%">' +
          '<col style="width:10%">' +
        '</colgroup>';
      const maxRowsPerSheet = totalCols > 8 ? 14 : 18;
      const rowChunks = [];
      for (let ri = 0; ri < rows.length; ri += maxRowsPerSheet) rowChunks.push(rows.slice(ri, ri + maxRowsPerSheet));

      rowChunks.forEach((rChunk, cIdx) => {
        const startNo = cIdx * maxRowsPerSheet;
        const isLastChunk = cIdx === rowChunks.length - 1;
        const bodyRows = rChunk.map((r, idx) => {
          const nv = r.nilai_ukur && typeof r.nilai_ukur === "object" ? r.nilai_ukur : {};
          const paramCells = schema.map((f) => {
            if (f.type === "foto") {
              const arr = Array.isArray(nv[f.key]) ? nv[f.key] : [];
              const imgs = arr.slice(0, 3).map((raw) => {
                const u = signedMap[String(raw || "").trim().replace(/^\/+/, "")];
                return u ? '<img src="' + esc(u) + '" alt="Foto" class="report-mini-img">' : '';
              }).join("");
              return '<td style="text-align:center">' + (imgs ? '<div class="tbl-thumb-strip" style="justify-content:center">' + imgs + '</div>' : '-') + '</td>';
            }
            const val = nv[f.key] !== undefined && nv[f.key] !== null && nv[f.key] !== "" && !Array.isArray(nv[f.key])
              ? String(nv[f.key])
              : (isBnrp ? r.status_hasil : "-");
            return '<td style="text-align:center">' + (isBnrp ? '<strong>' + esc(val) + '</strong>' : esc(val)) + '</td>';
          }).join("");
          return (
            '<tr>' +
              '<td style="text-align:center">' + (startNo + idx + 1) + '</td>' +
              '<td>' + esc(localDateWib(r.dibuat_pada)) + '</td>' +
              '<td><strong>' + esc(r.nama_unit) + '</strong><br><span style="font-size:7px;color:#52525b">' + esc(r.lantai + " · " + r.lokasi) + '</span></td>' +
              '<td style="text-align:center">' + esc(r.shift || "Harian") + '</td>' +
              paramCells +
              '<td style="text-align:center"><strong>' + esc(r.status_hasil) + '</strong></td>' +
              '<td>' + esc(r.teknisi_nama) + '</td>' +
              '<td>' + esc(r.catatan || "-") + '</td>' +
            '</tr>'
          );
        }).join("");

        sheetSections.push(
          '<article class="dbr-paper print-sheet-break' + wideClass + '" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
            kopHtml((catObj ? catObj.nama.toUpperCase() : kode) + " · " + periodeLabel.toUpperCase() + (rowChunks.length > 1 ? " · HAL. " + (cIdx + 1) + "/" + rowChunks.length : "")) +
            '<table class="dbr-table">' + colGroupHtml + '<thead>' + theadRows + '</thead><tbody>' + bodyRows + '</tbody></table>' +
            (isBnrp ? '<div style="font-size:8.5px;color:#52525b;margin-top:4px"><strong>Keterangan Kode:</strong> B = Baik · N = Normal · R = Rusak · P = Perbaikan · - = Strip / Nihil</div>' : '') +
            (isLastChunk
              ? '<div class="dbr-sign-block">' +
                  '<div class="dbr-sign-grid" style="grid-template-columns:repeat(4,1fr);gap:8px;font-size:9px">' +
                    '<div class="dbr-sign-box"><div>Pelaksana</div><div class="dbr-sign-space"></div><strong>' + esc(state.user.nama) + '</strong></div>' +
                    '<div class="dbr-sign-box"><div>Diperiksa</div><div class="dbr-sign-space"></div><strong>Penyelia MEEP</strong></div>' +
                    '<div class="dbr-sign-box"><div>Diketahui</div><div class="dbr-sign-space"></div><strong>Ka. Perawatan Gedung</strong></div>' +
                    '<div class="dbr-sign-box"><div>Disetujui</div><div class="dbr-sign-space"></div><strong>Kantor OJK DIY</strong></div>' +
                  '</div>' +
                  qrFooter("MEEP-" + String(sheetNo).padStart(2, "0") + "-" + kode) +
                '</div>'
              : '') +
          '</article>'
        );
      });
      sheetNo++;
    });

    const validPhotos = photoMeta.filter((p) => Boolean(signedMap[p.path]));
    if (includeLap) {
      const totalBiaya = filteredLap.reduce((acc, l) => acc + (Array.isArray(l.laporan_kerja_biaya) ? l.laporan_kerja_biaya.reduce((s, b) => s + Number(b.jumlah_rp || 0), 0) : 0), 0);
      sheetSections.push(
        '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
          kopHtml("REKAPITULASI LAPORAN KERJA TEKNISI DAN RINCIAN BIAYA") +
          '<table class="dbr-table"><thead><tr><th>No</th><th>Tanggal</th><th>Petugas</th><th>Lokasi &amp; Jenis</th><th>Uraian Pekerjaan</th><th>Foto</th><th>Biaya (Rp)</th><th>Status</th></tr></thead><tbody>' +
            (filteredLap.length
              ? filteredLap.map((l, idx) => {
                  const bSum = Array.isArray(l.laporan_kerja_biaya) ? l.laporan_kerja_biaya.reduce((s, b) => s + Number(b.jumlah_rp || 0), 0) : 0;
                  const pKey = Array.isArray(l.laporan_kerja_foto) && l.laporan_kerja_foto[0] ? String(l.laporan_kerja_foto[0].storage_path || "").trim().replace(/^\/+/, "") : "";
                  const firstPhoto = pKey ? signedMap[pKey] : "";
                  return '<tr><td style="text-align:center">' + (idx + 1) + '</td><td>' + esc(l.tanggal) + '<br><span style="font-size:8px">' + esc(l.jam_mulai) + '</span></td><td>' + esc(l.petugas_nama) + '</td><td>' + esc(l.lokasi + " · " + l.jenis_pekerjaan) + '</td><td>' + esc(l.uraian_kegiatan) + '</td><td>' + (firstPhoto ? '<img src="' + esc(firstPhoto) + '" alt="Dokumentasi" class="report-mini-img">' : '-') + '</td><td style="text-align:right">' + (bSum > 0 ? 'Rp ' + bSum.toLocaleString("id-ID") : '-') + '</td><td style="text-align:center">' + esc(l.status) + '</td></tr>';
                }).join("")
              : '<tr><td colspan="8" style="text-align:center">Tidak ada laporan kerja pada periode ini.</td></tr>') +
          '</tbody><tfoot><tr><th colspan="6" style="text-align:right">TOTAL BIAYA PERBAIKAN</th><th style="text-align:right">Rp ' + totalBiaya.toLocaleString("id-ID") + '</th><th></th></tr></tfoot></table>' +
          '<div class="dbr-sign-block">' +
            '<div class="dbr-sign-grid">' +
              '<div class="dbr-sign-box"><div>Mengetahui, Penyelia MEEP</div><div class="dbr-sign-space"></div><strong>Penyelia MEEP</strong></div>' +
              '<div class="dbr-sign-box"><div>Disetujui, OJK DIY</div><div class="dbr-sign-space"></div><strong>Kantor OJK DIY</strong></div>' +
            '</div>' +
            qrFooter("MEEP-LAP-" + toLocalIso()) +
          '</div>' +
        '</article>'
      );
    }

    if (includeFoto && validPhotos.length) {
      const photoChunks = [];
      for (let pi = 0; pi < validPhotos.length; pi += 32) photoChunks.push(validPhotos.slice(pi, pi + 32));
      photoChunks.forEach((pChunk, pIdx) => {
        const isLastPhoto = pIdx === photoChunks.length - 1;
        sheetSections.push(
          '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
            kopHtml("LAMPIRAN DOKUMENTASI KEGIATAN MEEP (" + (pIdx + 1) + "/" + photoChunks.length + " · " + validPhotos.length + " FOTO)") +
            '<div class="report-thumb-grid">' +
              pChunk.map((p) =>
                '<div class="report-thumb-card">' +
                  '<img src="' + esc(signedMap[p.path]) + '" alt="Dokumentasi">' +
                  '<div class="report-thumb-cap">' +
                    '<strong>' + esc(p.unit) + '</strong> [' + esc(p.status) + ']<br>' +
                    esc(p.kat + ' · ' + p.lokasi + ' · Shift ' + p.shift) + '<br>' +
                    esc(p.waktu + ' · ' + p.teknisi) + (p.ket ? '<br><em>' + esc(p.ket) + '</em>' : '') +
                  '</div>' +
                '</div>'
              ).join("") +
            '</div>' +
            (isLastPhoto
              ? '<div class="dbr-sign-block">' +
                  '<div class="dbr-sign-grid">' +
                    '<div class="dbr-sign-box"><div>Mengetahui, Penyelia MEEP</div><div class="dbr-sign-space"></div><strong>Penyelia MEEP</strong></div>' +
                    '<div class="dbr-sign-box"><div>Disetujui, OJK DIY</div><div class="dbr-sign-space"></div><strong>Kantor OJK DIY</strong></div>' +
                  '</div>' +
                  qrFooter("MEEP-REKAP-" + toLocalIso()) +
                '</div>'
              : '') +
          '</article>'
        );
      });
    }

    const fullHtml = sheetSections.join("");
    if (sheetSections.length) {
      const bundleCode = "MEEP-REKAP-" + toLocalIso();
      registerDocVerification({
        kode: bundleCode,
        jenis: "MEEP",
        nomor: bundleCode,
        judul: "Laporan Pemeliharaan dan Inspeksi MEEP",
        periode: periodeLabel,
        totalItem: filteredIns.length,
        ringkasan: filteredIns.length + " inspeksi MEEP · " + filteredLap.length + " laporan kerja",
        salinanHtml: fullHtml
      });
    }
    return { html: fullHtml, countSheets: sheetSections.length };
  }

  // ==================== LAPORAN AKUMULASI MULTI-PERIODE & KOMPONEN (WAVE P9) ====================
  function defaultAggMethod(field) {
    if (!field) return "sum";
    if (field.type === "bnrp" || field.type === "select" || field.type === "text" || field.type === "foto") return "bnrp";
    const keyU = (String(field.key || "") + " " + String(field.label || "")).toUpperCase();
    if (/\b(VOLT|FREQ|PF|IR|IS|IT|SUHU|TEMP|TEKANAN|PRESSURE|AMP|ARUS|HUMID)\b/.test(keyU)) return "avg";
    if (/\.(H)\b|\b(HARIAN|DAYA|PEMAKAIAN|SOLAR|BBM|BIAYA|KONSUMSI)\b/.test(keyU)) return "sum";
    if (/\b(TOTAL|BP|LBP|KVARH|METER|STAND|PDAM|DEEPWELL|KWH|DNH)\b/.test(keyU)) return "selisih";
    return "sum";
  }

  function renderAkumulasiCompList(catKode) {
    const box = $("akumCompList");
    const cat = (state.meepCategories || []).find((c) => c.kode === catKode);
    if (!box) return;
    const schema = cat && Array.isArray(cat.parameter_schema) ? cat.parameter_schema.filter((f) => f.type !== "foto") : [];
    const titleInp = $("akumTitleInput");
    if (titleInp && cat && !titleInp.dataset.touched) {
      titleInp.value = "LAPORAN AKUMULASI " + cat.nama.toUpperCase();
    }
    // Isi opsi lantai berdasarkan titik di kategori ini
    const flSel = $("akumLantaiSelect");
    if (flSel) {
      const catPts = (state.meepPoints || []).filter((p) => p.kategori_kode === catKode);
      const fls = Array.from(new Set(catPts.map((p) => String(p.lantai || "-").trim()).filter(Boolean)))
        .sort((a, b) => floorRank(a) - floorRank(b));
      flSel.innerHTML = '<option value="">Semua Lantai / Titik</option>' +
        fls.map((fl) => '<option value="' + esc(fl) + '">' + esc(fl) + '</option>').join("");
    }
    if (!schema.length) {
      box.innerHTML = '<p style="margin:0;font-size:12px;color:var(--ink-muted)">Formulir ini belum memiliki komponen parameter ukur.</p>';
      return;
    }
    box.innerHTML = schema.map((f) => {
      const defM = defaultAggMethod(f);
      const isNum = f.type === "number";
      const opts = isNum
        ? [["sum", "Total (Penjumlahan)"], ["selisih", "Selisih (Akhir - Awal)"], ["avg", "Rata-rata (Min/Maks)"]]
        : [["bnrp", "Rekap Kondisi (B/N/R/P/-)"]];
      return (
        '<div class="akum-comp-row">' +
          '<label><input type="checkbox" data-akum-comp="' + esc(f.key) + '" checked><span>' + esc(f.label) + (f.satuan ? ' <small style="color:var(--ink-muted)">(' + esc(f.satuan) + ')</small>' : '') + '</span></label>' +
          '<select class="control" data-akum-method="' + esc(f.key) + '">' +
            opts.map((o) => '<option value="' + o[0] + '"' + (defM === o[0] ? " selected" : "") + '>' + o[1] + '</option>').join("") +
          '</select>' +
        '</div>'
      );
    }).join("");
  }

  function updateAkumPeriodVisibility() {
    const pType = $("akumPeriodType") ? $("akumPeriodType").value : "bulanan";
    const mBox = $("akumMonthWrap");
    const qBox = $("akumQuarterWrap");
    const sBox = $("akumSemWrap");
    const yBox = $("akumYearWrap");
    const cBox = $("akumCustomWrap");
    const dOpt = $("akumDailyOptWrap");
    if (mBox) mBox.classList.toggle("hidden", pType !== "bulanan");
    if (qBox) qBox.classList.toggle("hidden", pType !== "triwulan");
    if (sBox) sBox.classList.toggle("hidden", pType !== "semester");
    if (yBox) yBox.classList.toggle("hidden", pType === "kustom");
    if (cBox) cBox.classList.toggle("hidden", pType !== "kustom");
    if (dOpt) dOpt.classList.toggle("hidden", pType === "bulanan" || pType === "kustom");
  }

  function openMeepAkumulasiModal() {
    if (!isManagerRole()) return toast("Akses dibatasi", "Laporan akumulasi hanya tersedia untuk Admin atau Supervisor.", "warn");
    const cats = state.meepCategories || [];
    const defaultCat = state.meepFilterCat || (cats.find((c) => c.kode === "PLN") ? "PLN" : (cats[0] ? cats[0].kode : ""));
    const now = new Date();
    const curYr = now.getFullYear();
    const curMo = now.getMonth() + 1;
    const monthsId = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    openModal(
      "Laporan Akumulasi Multi-Periode",
      "Pilih periode, formulir, dan komponen spesifik yang ingin dihitung akumulasinya.",
      '<div id="meepAkumulasiBox">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="akumPeriodType">Jenis Periode</label><select id="akumPeriodType" class="control">' +
            '<option value="bulanan">Bulanan (Rincian Harian tgl 1-31)</option>' +
            '<option value="triwulan">Triwulan (Rekap 3 Bulan)</option>' +
            '<option value="semester">Semesteran (Rekap 6 Bulan)</option>' +
            '<option value="tahunan">Tahunan (Rekap 12 Bulan)</option>' +
            '<option value="kustom">Rentang Tanggal Kustom</option>' +
          '</select></div>' +
          '<div class="field" id="akumYearWrap"><label for="akumYear">Tahun</label><select id="akumYear" class="control">' +
            [curYr - 1, curYr, curYr + 1].map((y) => '<option value="' + y + '"' + (y === curYr ? " selected" : "") + '>' + y + '</option>').join("") +
          '</select></div>' +
          '<div class="field" id="akumMonthWrap"><label for="akumMonth">Bulan</label><select id="akumMonth" class="control">' +
            monthsId.map((m, i) => '<option value="' + (i + 1) + '"' + (i + 1 === curMo ? " selected" : "") + '>' + m + '</option>').join("") +
          '</select></div>' +
          '<div class="field hidden" id="akumQuarterWrap"><label for="akumQuarter">Triwulan</label><select id="akumQuarter" class="control">' +
            '<option value="1">Triwulan I (Jan - Mar)</option><option value="2">Triwulan II (Apr - Jun)</option><option value="3">Triwulan III (Jul - Sep)</option><option value="4">Triwulan IV (Okt - Des)</option>' +
          '</select></div>' +
          '<div class="field hidden" id="akumSemWrap"><label for="akumSem">Semester</label><select id="akumSem" class="control">' +
            '<option value="1">Semester I (Jan - Jun)</option><option value="2">Semester II (Jul - Des)</option>' +
          '</select></div>' +
          '<div class="field span2 hidden" id="akumCustomWrap"><div class="date-range-grid">' +
            '<label class="date-field"><span>Dari Tanggal</span><input id="akumFrom" type="date" class="control" value="' + curYr + '-' + String(curMo).padStart(2, "0") + '-01"></label>' +
            '<label class="date-field"><span>Sampai Tanggal</span><input id="akumTo" type="date" class="control" value="' + toLocalIso() + '"></label>' +
          '</div></div>' +
          '<div class="field"><label for="akumCatSelect">Formulir Ceklis / Logsheet</label><select id="akumCatSelect" class="control">' +
            cats.map((c) => '<option value="' + esc(c.kode) + '"' + (c.kode === defaultCat ? " selected" : "") + '>' + esc(c.nama) + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="akumLantaiSelect">Filter Lantai (Opsional)</label><select id="akumLantaiSelect" class="control"><option value="">Semua Lantai / Titik</option></select></div>' +
          '<div class="field span2"><label for="akumTitleInput">Judul Dokumen Resmi</label><input id="akumTitleInput" class="control" placeholder="Judul laporan resmi..."></div>' +
        '</div>' +
        '<div class="row-actions" style="justify-content:space-between;margin:10px 0 6px">' +
          '<strong style="font-size:12.5px">Pilih Komponen &amp; Metode Hitung</strong>' +
          '<div class="row-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="akum-comp-all">Pilih Semua</button>' +
            '<button type="button" class="btn btn-soft btn-sm" data-action="akum-comp-none">Kosongkan</button>' +
          '</div>' +
        '</div>' +
        '<div id="akumCompList" class="akum-comp-list"></div>' +
        '<div style="display:grid;gap:6px;margin-top:10px">' +
          '<label class="akses-item"><input type="checkbox" id="akumShowChart" checked><span>Sertakan Grafik Tren Batang SVG (Tajam saat Cetak PDF)</span></label>' +
          '<label class="akses-item hidden" id="akumDailyOptWrap"><input type="checkbox" id="akumIncludeDaily"><span>Sertakan Lampiran Rincian Harian di Halaman Belakang</span></label>' +
        '</div>' +
      '</div>',
      '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
      '<button type="button" class="btn btn-primary" data-action="akum-run-preview">Pratinjau Laporan Resmi</button>',
      true
    );
    renderAkumulasiCompList(defaultCat);
    updateAkumPeriodVisibility();
  }

  function readAkumulasiOpts() {
    const periodType = $("akumPeriodType") ? $("akumPeriodType").value : "bulanan";
    const year = Number($("akumYear") ? $("akumYear").value : new Date().getFullYear());
    const month = Number($("akumMonth") ? $("akumMonth").value : (new Date().getMonth() + 1));
    const quarter = Number($("akumQuarter") ? $("akumQuarter").value : 1);
    const semester = Number($("akumSem") ? $("akumSem").value : 1);
    const fromDate = $("akumFrom") ? $("akumFrom").value : "";
    const toDate = $("akumTo") ? $("akumTo").value : "";
    const catKode = $("akumCatSelect") ? $("akumCatSelect").value : "";
    const lantai = $("akumLantaiSelect") ? $("akumLantaiSelect").value : "";
    const title = ($("akumTitleInput") ? $("akumTitleInput").value : "").trim();
    const showChart = Boolean($("akumShowChart") && $("akumShowChart").checked);
    const includeDaily = Boolean($("akumIncludeDaily") && $("akumIncludeDaily").checked);
    const comps = [];
    document.querySelectorAll("[data-akum-comp]:checked").forEach((chk) => {
      const k = chk.getAttribute("data-akum-comp");
      const sel = document.querySelector('[data-akum-method="' + k + '"]');
      comps.push({ key: k, method: sel ? sel.value : "sum" });
    });
    return { periodType, year, month, quarter, semester, fromDate, toDate, catKode, lantai, title, showChart, includeDaily, comps };
  }

  function resolveAkumulasiRange(opts) {
    const monthsId = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const yr = opts.year || new Date().getFullYear();
    if (opts.periodType === "bulanan") {
      const m = opts.month || 1;
      const lastDay = new Date(yr, m, 0).getDate();
      return {
        start: new Date(yr, m - 1, 1, 0, 0, 0),
        end: new Date(yr, m - 1, lastDay, 23, 59, 59),
        label: monthsId[m - 1] + " " + yr,
        groupByMonth: false,
        months: [m]
      };
    }
    if (opts.periodType === "triwulan") {
      const q = opts.quarter || 1;
      const sM = (q - 1) * 3 + 1;
      const eM = sM + 2;
      const lastDay = new Date(yr, eM, 0).getDate();
      const roman = ["I", "II", "III", "IV"][q - 1] || "I";
      return {
        start: new Date(yr, sM - 1, 1, 0, 0, 0),
        end: new Date(yr, eM - 1, lastDay, 23, 59, 59),
        label: "Triwulan " + roman + " " + yr + " (" + monthsId[sM - 1] + " - " + monthsId[eM - 1] + ")",
        groupByMonth: true,
        months: [sM, sM + 1, eM]
      };
    }
    if (opts.periodType === "semester") {
      const sem = opts.semester || 1;
      const sM = sem === 1 ? 1 : 7;
      const eM = sem === 1 ? 6 : 12;
      const lastDay = new Date(yr, eM, 0).getDate();
      return {
        start: new Date(yr, sM - 1, 1, 0, 0, 0),
        end: new Date(yr, eM - 1, lastDay, 23, 59, 59),
        label: "Semester " + (sem === 1 ? "I" : "II") + " " + yr + " (" + monthsId[sM - 1] + " - " + monthsId[eM - 1] + ")",
        groupByMonth: true,
        months: sem === 1 ? [1, 2, 3, 4, 5, 6] : [7, 8, 9, 10, 11, 12]
      };
    }
    if (opts.periodType === "tahunan") {
      return {
        start: new Date(yr, 0, 1, 0, 0, 0),
        end: new Date(yr, 11, 31, 23, 59, 59),
        label: "Tahun " + yr + " (Januari - Desember)",
        groupByMonth: true,
        months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
      };
    }
    const s = opts.fromDate ? new Date(opts.fromDate + "T00:00:00") : new Date(yr, 0, 1);
    const e = opts.toDate ? new Date(opts.toDate + "T23:59:59") : new Date();
    return {
      start: s,
      end: e,
      label: (opts.fromDate || "...") + " s.d. " + (opts.toDate || "..."),
      groupByMonth: false,
      months: []
    };
  }

  function computeAggValues(rows, compKey, method) {
    const nums = [];
    const counts = { B: 0, N: 0, R: 0, P: 0, "-": 0 };
    rows.forEach((r) => {
      const nv = r.nilai_ukur && typeof r.nilai_ukur === "object" ? r.nilai_ukur : {};
      const raw = nv[compKey];
      if (method === "bnrp") {
        const s = String(raw || r.status_hasil || "-").trim().toUpperCase();
        if (counts[s] !== undefined) counts[s]++;
        else counts["-"]++;
      } else {
        const n = Number(raw);
        if (raw !== "" && raw !== null && raw !== undefined && !isNaN(n)) nums.push(n);
      }
    });
    if (method === "bnrp") {
      const summary = "B:" + counts.B + " N:" + counts.N + " R:" + counts.R + " P:" + counts.P + (counts["-"] ? " -:" + counts["-"] : "");
      return { primary: rows.length, display: summary, sub: rows.length + " cek", counts };
    }
    if (!nums.length) return { primary: null, display: "-", sub: "0 data" };
    const fmt = (v) => Number.isInteger(v) ? v.toLocaleString("id-ID") : v.toLocaleString("id-ID", { maximumFractionDigits: 2 });
    if (method === "selisih") {
      const first = nums[0];
      const last = nums[nums.length - 1];
      const delta = nums.length >= 2 ? (last - first) : last;
      return { primary: delta, display: fmt(delta), sub: "Awal " + fmt(first) + " -> Akhir " + fmt(last) };
    }
    if (method === "avg") {
      const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
      const mn = Math.min(...nums);
      const mx = Math.max(...nums);
      return { primary: avg, display: fmt(avg), sub: "Min " + fmt(mn) + " · Maks " + fmt(mx) };
    }
    const sum = nums.reduce((a, b) => a + b, 0);
    return { primary: sum, display: fmt(sum), sub: nums.length + " entri" };
  }

  function buildAkumBarChartSvg(labels, values, unitLabel, titleText) {
    const maxVal = Math.max(1, ...values.map((v) => Math.max(0, Number(v || 0))));
    const w = 700;
    const h = 152;
    const padL = 46;
    const padR = 14;
    const padT = 16;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const n = Math.max(1, labels.length);
    const step = plotW / n;
    const barW = Math.max(8, Math.min(34, step * 0.62));
    const fmtShort = (v) => v >= 1000 ? (v / 1000).toFixed(1) + "k" : (Number.isInteger(v) ? String(v) : v.toFixed(1));

    const gridLines = [0, 0.5, 1].map((frac) => {
      const y = padT + plotH * (1 - frac);
      const val = maxVal * frac;
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e4e4e7" stroke-width="1"/>' +
        '<text x="' + (padL - 5) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-size="8" fill="#52525b">' + esc(fmtShort(val)) + '</text>';
    }).join("");

    const bars = labels.map((lbl, i) => {
      const v = Math.max(0, Number(values[i] || 0));
      const bh = (v / maxVal) * plotH;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + plotH - bh;
      return (
        '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1, bh).toFixed(1) + '" fill="#7d1022"/>' +
        (v > 0 ? '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 3).toFixed(1) + '" text-anchor="middle" font-size="7.5" font-weight="600" fill="#18181b">' + esc(fmtShort(v)) + '</text>' : '') +
        '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="7.8" fill="#3f3f46">' + esc(lbl) + '</text>'
      );
    }).join("");

    return (
      '<div class="akum-chart-box">' +
        '<div class="akum-chart-title">Grafik Tren: ' + esc(titleText) + (unitLabel ? ' (' + esc(unitLabel) + ')' : '') + '</div>' +
        '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;font-family:Plus Jakarta Sans,Arial,sans-serif">' +
          gridLines +
          '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (w - padR) + '" y2="' + (padT + plotH) + '" stroke="#18181b" stroke-width="1.2"/>' +
          bars +
        '</svg>' +
      '</div>'
    );
  }

  function buildMeepAkumulasiDoc(opts) {
    const monthsShort = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const monthsFull = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const cat = (state.meepCategories || []).find((c) => c.kode === opts.catKode);
    const schema = cat && Array.isArray(cat.parameter_schema) ? cat.parameter_schema : [];
    const range = resolveAkumulasiRange(opts);

    const matchedRows = sortChronoAsc((state.meepInspections || []).filter((r) => {
      if (r.kategori_kode !== opts.catKode) return false;
      if (opts.lantai && String(r.lantai || "-").trim() !== opts.lantai) return false;
      const d = new Date(r.dibuat_pada);
      return !isNaN(d.getTime()) && d >= range.start && d <= range.end;
    }), "dibuat_pada");

    const selectedComps = (opts.comps || []).map((c) => {
      const f = schema.find((x) => x.key === c.key);
      return f ? { ...f, method: c.method || defaultAggMethod(f) } : null;
    }).filter(Boolean);

    const docCode = "AKUM-" + String(opts.catKode || "MEEP").replace(/[^A-Z0-9]/g, "") + "-" + toLocalIso().replace(/-/g, "");
    const verifUrl = buildVerifUrl(docCode);
    const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=60x60&margin=1&data=" + encodeURIComponent(verifUrl);
    const docTitle = opts.title || ("LAPORAN AKUMULASI " + (cat ? cat.nama.toUpperCase() : cleanLabel(opts.catKode)));

    // KPI Cards (ambil sampai 4 komponen utama)
    const kpiHtml = '<div class="akum-kpi-grid">' +
      selectedComps.slice(0, 4).map((f) => {
        const res = computeAggValues(matchedRows, f.key, f.method);
        const mLabel = f.method === "selisih" ? "Selisih" : f.method === "avg" ? "Rata-rata" : f.method === "bnrp" ? "Kondisi" : "Total";
        return (
          '<div class="akum-kpi-cell">' +
            '<span>' + esc(f.label) + ' (' + mLabel + ')</span>' +
            '<strong>' + esc(res.display) + (f.satuan && res.display !== "-" && f.method !== "bnrp" ? ' ' + esc(f.satuan) : '') + '</strong>' +
            '<small>' + esc(res.sub) + '</small>' +
          '</div>'
        );
      }).join("") +
    '</div>';

    // Susun baris tabel (per bulan untuk triwulan/semester/tahunan, harian tgl 1-31 untuk bulanan/kustom)
    const tableRowsData = [];
    let chartLabels = [];
    let chartValues = [];
    const primaryNumComp = selectedComps.find((f) => f.method !== "bnrp") || null;

    if (range.groupByMonth) {
      range.months.forEach((mo) => {
        const mRows = matchedRows.filter((r) => (new Date(r.dibuat_pada).getMonth() + 1) === mo);
        const cells = selectedComps.map((f) => {
          const ag = computeAggValues(mRows, f.key, f.method);
          return { text: ag.display, num: ag.primary };
        });
        tableRowsData.push({ label: monthsFull[mo - 1] + " " + opts.year, count: mRows.length, cells });
        if (primaryNumComp) {
          const pIdx = selectedComps.findIndex((x) => x.key === primaryNumComp.key);
          chartLabels.push(monthsShort[mo - 1]);
          chartValues.push(cells[pIdx] && cells[pIdx].num !== null ? cells[pIdx].num : 0);
        }
      });
    } else {
      matchedRows.forEach((r) => {
        const d = new Date(r.dibuat_pada);
        const tglShort = isNaN(d.getTime()) ? "-" : d.toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit" });
        const nv = r.nilai_ukur && typeof r.nilai_ukur === "object" ? r.nilai_ukur : {};
        const cells = selectedComps.map((f) => {
          const raw = nv[f.key];
          const text = raw !== undefined && raw !== null && raw !== "" ? String(raw) : (f.method === "bnrp" ? r.status_hasil : "-");
          const num = Number(raw);
          return { text, num: (!isNaN(num) && raw !== "" && raw !== null) ? num : null };
        });
        tableRowsData.push({
          label: localDateWib(r.dibuat_pada) + (r.shift && r.shift !== "Harian" ? " · Shift " + r.shift : ""),
          unit: r.nama_unit + " (" + r.lantai + ")",
          petugas: r.teknisi_nama,
          count: 1,
          cells
        });
        if (primaryNumComp && chartLabels.length < 31) {
          const pIdx = selectedComps.findIndex((x) => x.key === primaryNumComp.key);
          chartLabels.push(tglShort);
          chartValues.push(cells[pIdx] && cells[pIdx].num !== null ? cells[pIdx].num : 0);
        }
      });
    }

    const chartHtml = (opts.showChart && primaryNumComp && chartLabels.length > 0)
      ? buildAkumBarChartSvg(chartLabels, chartValues, primaryNumComp.satuan || "", primaryNumComp.label)
      : "";

    const methodBadge = (m) => m === "selisih" ? "Selisih" : m === "avg" ? "Rata2" : m === "bnrp" ? "B/N/R/P/-" : "Total";
    const theadHtml = range.groupByMonth
      ? '<tr><th style="width:5%">No</th><th style="width:20%">Bulan</th><th style="width:9%">Entri</th>' +
          selectedComps.map((f) => '<th>' + esc(f.label) + (f.satuan ? '<br><span style="font-size:7.5px;font-weight:500">(' + esc(f.satuan) + ' · ' + methodBadge(f.method) + ')</span>' : '<br><span style="font-size:7.5px;font-weight:500">' + methodBadge(f.method) + '</span>') + '</th>').join("") +
        '</tr>'
      : '<tr><th style="width:5%">No</th><th style="width:18%">Tanggal &amp; Shift</th><th style="width:18%">Unit / Lantai</th>' +
          selectedComps.map((f) => '<th>' + esc(f.label) + (f.satuan ? '<br><span style="font-size:7.5px;font-weight:500">(' + esc(f.satuan) + ')</span>' : '') + '</th>').join("") +
        '</tr>';

    const tbodyHtml = tableRowsData.length
      ? tableRowsData.map((row, idx) =>
          '<tr>' +
            '<td style="text-align:center">' + (idx + 1) + '</td>' +
            '<td><strong>' + esc(row.label) + '</strong></td>' +
            (range.groupByMonth ? '<td style="text-align:center">' + row.count + '</td>' : '<td>' + esc(row.unit || "-") + '</td>') +
            row.cells.map((c) => '<td style="text-align:center">' + esc(c.text) + '</td>').join("") +
          '</tr>'
        ).join("")
      : '<tr><td colspan="' + (3 + selectedComps.length) + '" style="text-align:center;padding:12px">Belum ada data tercatat pada periode ini.</td></tr>';

    const tfootHtml =
      '<tr>' +
        '<th colspan="2" style="text-align:right">AKUMULASI PERIODE</th>' +
        '<th style="text-align:center">' + matchedRows.length + ' data</th>' +
        selectedComps.map((f) => {
          const res = computeAggValues(matchedRows, f.key, f.method);
          return '<th style="text-align:center">' + esc(res.display) + (f.satuan && res.display !== "-" && f.method !== "bnrp" ? ' ' + esc(f.satuan) : '') + '</th>';
        }).join("") +
      '</tr>';

    let dailyAppendixHtml = "";
    if (range.groupByMonth && opts.includeDaily && matchedRows.length) {
      dailyAppendixHtml =
        '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Arial,sans-serif">' +
          '<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #7d1022;padding-bottom:8px;margin-bottom:10px">' +
            '<img src="./logo-ojk.png" alt="Logo OJK" width="84" height="38" style="object-fit:contain">' +
            '<div><div style="font-size:9.5px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
              '<h2 style="text-align:left;margin:1px 0;font-size:13.5px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
              '<div style="font-size:10px;color:#52525b">LAMPIRAN RINCIAN HARIAN · ' + esc(docTitle) + ' (' + esc(range.label.toUpperCase()) + ')</div></div>' +
          '</div>' +
          '<table class="dbr-table"><thead><tr><th>No</th><th>Tanggal</th><th>Unit / Lantai</th>' +
            selectedComps.map((f) => '<th>' + esc(f.label) + '</th>').join("") +
            '<th>Petugas</th></tr></thead><tbody>' +
            matchedRows.map((r, idx) => {
              const nv = r.nilai_ukur && typeof r.nilai_ukur === "object" ? r.nilai_ukur : {};
              return '<tr><td style="text-align:center">' + (idx + 1) + '</td><td>' + esc(localDateWib(r.dibuat_pada)) + '</td><td>' + esc(r.nama_unit + " · " + r.lantai) + '</td>' +
                selectedComps.map((f) => '<td style="text-align:center">' + esc(nv[f.key] !== undefined && nv[f.key] !== null && nv[f.key] !== "" ? String(nv[f.key]) : "-") + '</td>').join("") +
                '<td>' + esc(r.teknisi_nama) + '</td></tr>';
            }).join("") +
          '</tbody></table>' +
        '</article>';
    }

    const html =
      '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Arial,sans-serif">' +
        '<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #7d1022;padding-bottom:8px;margin-bottom:10px">' +
          '<img src="./logo-ojk.png" alt="Logo OJK" width="84" height="38" style="object-fit:contain">' +
          '<div>' +
            '<div style="font-size:9.5px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
            '<h2 style="text-align:left;margin:1px 0;font-size:13.5px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
            '<div style="font-size:10px;color:#52525b">' + esc(docTitle) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dbr-meta"><div>' +
          '<div><strong>Nomor Dokumen:</strong> ' + esc(docCode) + '</div>' +
          '<div><strong>Periode Laporan:</strong> ' + esc(range.label) + (opts.lantai ? ' · <strong>Lantai:</strong> ' + esc(opts.lantai) : '') + '</div>' +
          '<div><strong>Formulir &amp; Komponen:</strong> ' + esc(cat ? cat.nama : cleanLabel(opts.catKode)) + ' (' + selectedComps.length + ' komponen terpilih · ' + matchedRows.length + ' entri)</div>' +
        '</div></div>' +
        kpiHtml +
        chartHtml +
        '<table class="dbr-table"><thead>' + theadHtml + '</thead><tbody>' + tbodyHtml + '</tbody><tfoot>' + tfootHtml + '</tfoot></table>' +
        '<div class="dbr-sign-grid" style="grid-template-columns:repeat(3,1fr);gap:10px;font-size:9px;margin-top:14px">' +
          '<div class="dbr-sign-box"><div>Disusun Oleh</div><div class="dbr-sign-space"></div><strong>' + esc(state.user.nama) + '</strong></div>' +
          '<div class="dbr-sign-box"><div>Diperiksa Oleh</div><div class="dbr-sign-space"></div><strong>Penyelia MEEP</strong></div>' +
          '<div class="dbr-sign-box"><div>Disetujui Oleh</div><div class="dbr-sign-space"></div><strong>Kepala Subbagian Logistik</strong></div>' +
        '</div>' +
        '<div style="margin-top:12px;padding-top:7px;border-top:1px solid #d4d4d8;display:flex;justify-content:flex-end;align-items:center;gap:8px;page-break-inside:avoid">' +
          '<div style="text-align:right;font-size:8.5px;color:#52525b"><strong>Verifikasi Digital SIMETRI OJK DIY</strong><br><span class="mono">' + esc(docCode) + '</span></div>' +
          '<img src="' + esc(qrSrc) + '" alt="QR Verifikasi" width="56" height="56" style="display:block;border:1px solid #000;padding:2px;background:#fff">' +
        '</div>' +
      '</article>' +
      dailyAppendixHtml;

    registerDocVerification({
      kode: docCode,
      jenis: "AKUMULASI_MEEP",
      nomor: docCode,
      judul: docTitle,
      periode: range.label,
      totalItem: matchedRows.length,
      signers: { leftName: state.user.nama, rightName: "Kepala Subbagian Logistik" },
      ringkasan: (cat ? cat.nama : cleanLabel(opts.catKode)) + " · " + selectedComps.length + " komponen · " + matchedRows.length + " data",
      salinanHtml: html
    });

    return { html, docCode, docTitle, range, selectedComps, tableRowsData, matchedRows };
  }

  function openMeepAkumulasiPreview(opts) {
    const cfg = opts || readAkumulasiOpts();
    if (!cfg.comps || !cfg.comps.length) return toast("Pilih minimal 1 komponen", "Centang komponen yang ingin diakumulasikan.", "warn");
    state.lastAkumOpts = cfg;
    const res = buildMeepAkumulasiDoc(cfg);
    openModal(
      "Pratinjau Laporan Akumulasi",
      res.range.label + " · " + res.matchedRows.length + " entri data",
      '<div style="max-height:64vh;overflow:auto;background:#e4e4e7;padding:10px;border-radius:8px;display:grid;gap:12px">' + res.html + '</div>',
      '<button type="button" class="btn btn-soft" data-action="open-meep-akumulasi">Ubah Filter</button>' +
      '<button type="button" class="btn btn-outline" data-action="export-akum-word">Word (.doc)</button>' +
      '<button type="button" class="btn btn-outline" data-action="export-akum-excel">Excel (.xlsx)</button>' +
      '<button type="button" class="btn btn-outline" data-action="save-arsip-akum">Simpan PDF Supabase</button>' +
      '<button type="button" class="btn btn-primary" data-action="print-akum-pdf">Cetak PDF A4</button>',
      true
    );
  }

  async function printMeepAkumulasiPdf() {
    if (!state.lastAkumOpts) return;
    setLoading(true, "Menyiapkan PDF Akumulasi A4", "");
    try {
      const { html } = buildMeepAkumulasiDoc(state.lastAkumOpts);
      $("printArea").innerHTML = html;
      await printAreaNow();
    } finally {
      setLoading(false);
    }
  }

  function exportMeepAkumulasiWord() {
    if (!state.lastAkumOpts) return;
    const { html, docCode } = buildMeepAkumulasiDoc(state.lastAkumOpts);
    const docHtml =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><style>@page Section1{size:21cm 29.7cm;margin:1.3cm;}div.Section1{page:Section1;}body{font-family:Arial,sans-serif;font-size:9pt;color:#18181b}table{width:100%;border-collapse:collapse}th,td{border:1px solid #18181b;padding:4px 6px}th{background:#f4f4f5;color:#18181b}</style></head>' +
      '<body><div class="Section1">' + html + '</div></body></html>';
    const blob = new Blob(["\ufeff" + docHtml], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = docCode + ".doc";
    a.click();
    URL.revokeObjectURL(url);
    toast("Dokumen Word diunduh", docCode + ".doc", "ok");
  }

  function exportMeepAkumulasiExcel() {
    if (!state.lastAkumOpts) return;
    if (!window.XLSX) return toast("Library Excel belum siap", "Muat ulang halaman.", "warn");
    const res = buildMeepAkumulasiDoc(state.lastAkumOpts);
    const rows = res.tableRowsData.map((r, idx) => {
      const obj = { No: idx + 1, Periode: r.label };
      if (res.range.groupByMonth) obj["Jumlah Data"] = r.count;
      else obj["Unit / Lantai"] = r.unit || "-";
      res.selectedComps.forEach((f, i) => {
        obj[f.label + (f.satuan ? " (" + f.satuan + ")" : "")] = r.cells[i] ? r.cells[i].text : "-";
      });
      return obj;
    });
    const wb = window.XLSX.utils.book_new();
    const ws = window.XLSX.utils.json_to_sheet(rows);
    window.XLSX.utils.book_append_sheet(wb, ws, "Akumulasi");
    window.XLSX.writeFile(wb, res.docCode + ".xlsx");
    toast("Excel diunduh", res.docCode + ".xlsx", "ok");
  }

  async function saveArsipAkumulasiPdf() {
    if (!state.lastAkumOpts) return;
    setLoading(true, "Menyimpan PDF Akumulasi ke Supabase", "");
    try {
      const res = buildMeepAkumulasiDoc(state.lastAkumOpts);
      await saveHtmlAsCompressedPdfArchive(res.html, {
        jenis: "AKUMULASI_MEEP",
        nomor: res.docCode,
        judul: res.docTitle,
        periode: res.range.label
      });
    } finally {
      setLoading(false);
    }
  }

  function openMeepPrintBuilderModal() {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak laporan hanya tersedia untuk Admin atau Supervisor.", "warn");
    const filteredIns = getFilteredMeepInspections();
    const counts = {};
    filteredIns.forEach((i) => { counts[i.kategori_kode] = (counts[i.kategori_kode] || 0) + 1; });
    const extraPB = (state.meepCategories || []).map((c) => c.kode).filter((k) => !MEEP_SHEET_ORDER.includes(k));
    const activeSheets = MEEP_SHEET_ORDER.concat(extraPB).filter((k) => counts[k] > 0);
    const sheetChecks = activeSheets.length
      ? activeSheets.map((k) => {
          const cat = (state.meepCategories || []).find((c) => c.kode === k);
          return '<label class="akses-item"><input type="checkbox" data-pb-sheet="' + esc(k) + '" checked><span>' + esc(cat ? cat.nama : k) + ' (' + counts[k] + ')</span></label>';
        }).join("")
      : '<p style="margin:0;font-size:12px;color:var(--ink-muted)">Belum ada data ceklis pada rentang filter ini.</p>';

    openModal(
      "Pilih Bagian Laporan untuk Dicetak",
      "Centang bagian yang ingin disertakan (bisa satu lembar tertentu atau satu paket lengkap).",
      '<div id="meepPrintBuilderBox">' +
        '<div class="row-actions" style="margin-bottom:10px">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="meep-pb-all">Pilih Semua</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="meep-pb-none">Kosongkan</button>' +
        '</div>' +
        '<div style="display:grid;gap:6px;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-subtle)">' +
          '<label class="akses-item"><input type="checkbox" id="pbRencana" checked><span><strong>Rencana Kerja MEEP (17 Program)</strong></span></label>' +
          sheetChecks +
          '<label class="akses-item"><input type="checkbox" id="pbLapKerja" checked><span><strong>Rekapitulasi Laporan Kerja Teknisi &amp; Biaya</strong></span></label>' +
          '<label class="akses-item"><input type="checkbox" id="pbFoto" checked><span><strong>Sertakan Lampiran Dokumentasi (Foto)</strong></span></label>' +
        '</div>' +
      '</div>',
      '<button type="button" class="btn btn-soft" data-action="close-modal">Batal</button>' +
      '<button type="button" class="btn btn-primary" data-action="meep-pb-run" data-mode="preview">Pratinjau Sebelum Unduh</button>' +
      '<button type="button" class="btn btn-outline" data-action="meep-pb-run" data-mode="word">Word</button>' +
      '<button type="button" class="btn btn-outline" data-action="meep-pb-run" data-mode="pdf">PDF A4</button>'
    );
  }

  function readMeepPrintBuilderOpts() {
    const sheets = Array.from(document.querySelectorAll("[data-pb-sheet]:checked")).map((el) => el.getAttribute("data-pb-sheet"));
    return {
      includeRencana: Boolean($("pbRencana") && $("pbRencana").checked),
      includeLaporanKerja: Boolean($("pbLapKerja") && $("pbLapKerja").checked),
      includeFoto: Boolean($("pbFoto") && $("pbFoto").checked),
      sheets
    };
  }

  async function runMeepPrintBuilder(mode) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak laporan hanya tersedia untuk Admin atau Supervisor.", "warn");
    const opts = readMeepPrintBuilderOpts();
    if (!opts.includeRencana && !opts.includeLaporanKerja && !opts.sheets.length && !opts.includeFoto) {
      return toast("Pilih minimal 1 bagian", "Centang bagian laporan yang ingin dicetak.", "warn");
    }
    state.lastMeepPrintOpts = opts;
    if (mode === "preview") return openMeepBundlePreview(opts);
    if (mode === "word") return exportMeepBundleWord(opts);
    return printMeepBundlePdf(opts);
  }

  async function openMeepBundlePreview(opts) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak laporan hanya tersedia untuk Admin atau Supervisor.", "warn");
    setLoading(true, "Menyiapkan pratinjau laporan", "");
    try {
      const { html, countSheets } = await buildMeepFullBundleDoc(opts || state.lastMeepPrintOpts);
      if (!countSheets) return toast("Tidak ada data", "Tidak ada bagian laporan yang dipilih.", "warn");
      openModal(
        "Pratinjau Laporan MEEP (" + countSheets + " Bagian)",
        "Periksa tampilan sebelum mencetak PDF, menyimpan ke Supabase, atau mengunduh Word.",
        '<div style="max-height:68vh;overflow:auto;background:#e4e4e7;padding:10px;border-radius:8px;display:grid;justify-items:center;gap:12px">' + html + '</div>',
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>' +
        '<button type="button" class="btn btn-outline" data-action="export-meep-bundle-word">Unduh Word</button>' +
        '<button type="button" class="btn btn-outline" data-action="save-arsip-meep">Simpan PDF Supabase</button>' +
        '<button type="button" class="btn btn-primary" data-action="print-meep-bundle">Cetak PDF A4</button>',
        true
      );
    } finally {
      setLoading(false);
    }
  }

  async function printMeepBundlePdf(opts) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak laporan hanya tersedia untuk Admin atau Supervisor.", "warn");
    setLoading(true, "Memuat foto & menyiapkan cetak PDF", "");
    try {
      const { html, countSheets } = await buildMeepFullBundleDoc(opts || state.lastMeepPrintOpts);
      if (!countSheets) return toast("Tidak ada data", "Tidak ada bagian laporan yang dipilih.", "warn");
      closeModal();
      await waitAndPrint(html);
    } finally {
      setLoading(false);
    }
  }

  async function exportMeepBundleWord(opts) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Unduh laporan hanya tersedia untuk Admin atau Supervisor.", "warn");
    setLoading(true, "Menyiapkan dokumen Word", "");
    try {
      const { html, countSheets } = await buildMeepFullBundleDoc(opts || state.lastMeepPrintOpts);
      if (!countSheets) return toast("Tidak ada data", "Tidak ada bagian laporan yang dipilih.", "warn");
      const doc = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:"Plus Jakarta Sans",Arial,sans-serif;font-size:10px;color:#111}table{border-collapse:collapse;width:100%;margin-bottom:8px}th,td{border:1px solid #999;padding:4px 5px;text-align:left;vertical-align:top}th{background:#7d1022;color:#fff}.report-mini-img{width:54px;height:38px;object-fit:cover}.print-sheet-break{page-break-after:always}</style></head><body>' + html + '</body></html>';
      const blob = new Blob(["\ufeff", doc], { type: "application/msword;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Laporan_MEEP_OJK_DIY_" + toLocalIso() + ".doc";
      a.click();
      URL.revokeObjectURL(url);
      toast("Dokumen Word diunduh", "Siap dibuka di Microsoft Word.", "ok");
    } finally {
      setLoading(false);
    }
  }

  async function buildDbrBatch100Html() {
    const manualCodes = Array.isArray(state.dbrBatchSelected) ? state.dbrBatchSelected.filter(Boolean) : [];
    const targetCodes = manualCodes.length
      ? manualCodes
      : state.rooms.filter((r) => Number(r.persentase || 0) >= 100).map((r) => r.kode);
    if (!targetCodes.length) return { html: "", count: 0 };

    const { data: asetRows, error: asetErr } = await state.sb
      .from("aset")
      .select("kode_ruangan,kode_inventaris,nama_aset,merek,deskripsi_1,tahun_perolehan,kondisi,pengguna_aset,status_opname")
      .in("kode_ruangan", targetCodes)
      .eq("status_data", "aktif")
      .order("kode_inventaris", { ascending: true });
    if (asetErr) throw asetErr;

    const byRoom = {};
    (asetRows || []).forEach((a) => {
      if (!byRoom[a.kode_ruangan]) byRoom[a.kode_ruangan] = [];
      byRoom[a.kode_ruangan].push(a);
    });
    const rooms = targetCodes.map((kode) => {
      const meta = state.rooms.find((r) => r.kode === kode) || { kode, nama: kode, penanggung_jawab: "-", jabatan_pj: "", persentase: 0 };
      const aset = byRoom[kode] || [];
      return {
        kode: meta.kode,
        nama: meta.nama,
        penanggung_jawab: meta.penanggung_jawab || "-",
        jabatan_pj: meta.jabatan_pj || "",
        total_aset: aset.length,
        persentase: Number(meta.persentase || 0),
        aset
      };
    });
    if (!rooms.length) return { html: "", count: 0 };
    const yr = new Date().getFullYear();
    const coverHtml =
      '<article class="dbr-paper print-sheet-break" style="font-family:Plus Jakarta Sans,Inter,Arial,sans-serif">' +
        '<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #7d1022;padding-bottom:8px;margin-bottom:10px">' +
          '<img src="./logo-ojk.png" alt="Logo OJK" width="88" height="40" style="object-fit:contain">' +
          '<div>' +
            '<div style="font-size:10px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
            '<h2 style="text-align:left;margin:1px 0;font-size:14px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
            '<div style="font-size:10.5px;color:#52525b">REKAPITULASI CETAK MASSAL DAFTAR BARANG RUANGAN (DBR)</div>' +
          '</div>' +
        '</div>' +
        '<div class="dbr-meta"><div><div><strong>Jumlah Ruangan:</strong> ' + rooms.length + ' ruangan</div><div><strong>Tanggal Cetak:</strong> ' + esc(localDateWib(new Date())) + '</div></div></div>' +
        '<table class="dbr-table"><thead><tr><th>No</th><th>Kode</th><th>Nama Ruangan</th><th>Total Aset</th><th>Progres</th><th>Nomor DBR</th></tr></thead><tbody>' +
          rooms.map((r, i) => '<tr><td style="text-align:center">' + (i + 1) + '</td><td>' + esc(r.kode) + '</td><td><strong>' + esc(r.nama) + '</strong></td><td style="text-align:center">' + Number(r.total_aset || 0) + '</td><td style="text-align:center"><strong>' + Number(r.persentase || 0) + '%</strong></td><td>DBR-' + esc(r.kode) + '-' + yr + '</td></tr>').join("") +
        '</tbody></table>' +
      '</article>';
    const pages = rooms.map((r) => {
      const noDbr = "DBR-" + r.kode + "-" + yr;
      registerDocVerification({
        kode: noDbr,
        jenis: "DBR_MASSAL",
        nomor: noDbr,
        judul: "Daftar Barang Ruangan - " + r.nama,
        periode: r.kode + " · " + r.nama,
        totalItem: Array.isArray(r.aset) ? r.aset.length : 0,
        signers: getDbrAdminConfig(),
        ringkasan: "Cetak massal DBR (" + Number(r.persentase || 0) + "%)"
      });
      return buildDbrPaperHtml(r, Array.isArray(r.aset) ? r.aset : [], noDbr, Number(r.persentase || 0));
    });
    return { html: coverHtml + pages.join(""), count: rooms.length };
  }

  async function openDbrBatch100Preview() {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak DBR hanya untuk Admin atau Supervisor.", "warn");
    setLoading(true, "Menyiapkan pratinjau DBR Massal", "");
    try {
      const { html, count } = await buildDbrBatch100Html();
      if (!count) return toast("Belum ada ruangan dipilih", "Centang ruangan atau selesaikan verifikasi hingga 100%.", "warn");
      openModal(
        "Pratinjau Cetak Massal DBR (" + count + " Ruangan)",
        "Setiap ruangan dicetak pada halaman A4 terpisah lengkap dengan Kop OJK dan QR verifikasi.",
        '<div style="max-height:64vh;overflow:auto;background:#e4e4e7;padding:10px;border-radius:8px;display:grid;gap:12px">' + html + '</div>',
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>' +
        '<button type="button" class="btn btn-outline" data-action="save-arsip-dbr-massal">Simpan PDF Supabase</button>' +
        '<button type="button" class="btn btn-primary" data-action="print-dbr-batch-100">Cetak PDF Massal (' + count + ')</button>'
      );
    } catch (err) {
      toast("Gagal memuat DBR Massal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function printDbrBatch100() {
    if (!isManagerRole()) return toast("Akses dibatasi", "Cetak DBR hanya untuk Admin atau Supervisor.", "warn");
    setLoading(true, "Menyiapkan PDF Massal DBR", "");
    try {
      const { html, count } = await buildDbrBatch100Html();
      if (!count) return toast("Belum ada ruangan dipilih", "Centang ruangan atau selesaikan verifikasi hingga 100%.", "warn");
      closeModal();
      await waitAndPrint(html);
    } catch (err) {
      toast("Gagal cetak DBR Massal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function handleReviewLaporanSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const status = $("rlStatus").value;
    const catatan = $("rlCatatan").value.trim();
    if (status === "Revisi" && !catatan) return toast("Catatan wajib", "Jelaskan bagian yang perlu direvisi.", "warn");
    setLoading(true, "Menyimpan keputusan", "");
    try {
      const { error } = await state.sb.rpc("review_laporan_kerja_simetri", { p_laporan_id: id, p_status: status, p_catatan: catatan || null });
      if (error) throw error;
      closeModal();
      await loadMeepData();
      toast("Laporan " + status.toLowerCase(), "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function renderCatSchemaEditor() {
    const box = $("meepCatSchemaList");
    const cnt = $("meepCatSchemaCount");
    const items = state.catDraftSchema || [];
    if (cnt) cnt.textContent = items.length + " komponen";
    if (!box) return;
    box.innerHTML = items.length
      ? items.map((it, idx) =>
          '<div class="schema-item-row">' +
            '<input class="control" style="min-height:36px;font-size:12px" data-cat-idx="' + idx + '" data-cat-field="label" value="' + esc(it.label || "") + '" placeholder="Nama Item (cth: VOLT R)" required>' +
            '<input class="control" style="min-height:36px;font-size:12px" data-cat-idx="' + idx + '" data-cat-field="satuan" value="' + esc(it.satuan || "") + '" placeholder="Satuan (V/KWH)">' +
            '<select class="control" style="min-height:36px;font-size:12px" data-cat-idx="' + idx + '" data-cat-field="type">' +
              [["number", "Angka"], ["text", "Teks"], ["bnrp", "B/N/R/P/-"], ["select", "Pilihan"], ["foto", "Tabel Foto"]].map((t) =>
                '<option value="' + t[0] + '"' + ((it.type || "text") === t[0] ? " selected" : "") + '>' + t[1] + '</option>'
              ).join("") +
            '</select>' +
            '<input class="control" style="min-height:36px;font-size:12px" data-cat-idx="' + idx + '" data-cat-field="group" value="' + esc(it.group || "") + '" placeholder="Kelompok / Opsi">' +
            '<div class="row-actions" style="gap:4px">' +
              '<button type="button" class="btn btn-soft btn-sm" style="min-height:32px;padding:0 7px" data-action="cat-schema-up" data-idx="' + idx + '" aria-label="Naik"><svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg></button>' +
              '<button type="button" class="btn btn-soft btn-sm" style="min-height:32px;padding:0 7px" data-action="cat-schema-down" data-idx="' + idx + '" aria-label="Turun"><svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>' +
              '<button type="button" class="btn btn-danger btn-sm" style="min-height:32px;padding:0 7px" data-action="cat-schema-del" data-idx="' + idx + '" aria-label="Hapus"><svg class="icon" style="width:14px;height:14px" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
            '</div>' +
          '</div>'
        ).join("")
      : '<p style="margin:0;font-size:12px;color:var(--ink-muted)">Belum ada komponen. Klik <strong>+ Tambah Komponen</strong>.</p>';
  }

  function openMeepCategoryModal(kode) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Hanya Supervisor atau Admin.", "warn");
    const existing = kode ? (state.meepCategories || []).find((c) => c.kode === kode) : null;
    state.catDraftSchema = existing && Array.isArray(existing.parameter_schema)
      ? existing.parameter_schema.map((f) => ({
          key: f.key || "",
          label: f.label || "",
          satuan: f.satuan || "",
          type: f.type || "text",
          group: f.group || "",
          min: f.min,
          max: f.max,
          options: Array.isArray(f.options) ? f.options : undefined
        }))
      : [{ key: "item_1", label: "Parameter 1", satuan: "", type: "text", group: "Umum" }];

    openModal(
      existing ? "Edit Komponen Ceklis: " + cleanLabel(existing.kode) : "Tambah Formulir Ceklis Baru",
      "Tambah, ubah, kurangi, atau atur kolom foto komponen. Formulir & laporan PDF otomatis menyesuaikan.",
      '<form id="meepCategoryForm" data-is-edit="' + (existing ? "1" : "0") + '">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="mcKode">Kode Formulir</label><input id="mcKode" class="control mono" value="' + esc(existing ? existing.kode : "") + '"' + (existing ? " readonly" : " required placeholder=\"cth: GENSET HARIAN\"") + '></div>' +
          '<div class="field"><label for="mcSub">Sub Modul</label><select id="mcSub" class="control">' +
            [["perangkat", "Perangkat Teknis"], ["fasilitas", "Fasilitas Harian (B/N/R/P/-)"], ["logsheet", "Logsheet & Meter"]].map((s) =>
              '<option value="' + s[0] + '"' + ((existing ? existing.sub_modul : "logsheet") === s[0] ? " selected" : "") + '>' + s[1] + '</option>'
            ).join("") +
          '</select></div>' +
          '<div class="field"><label for="mcNama">Nama Formulir</label><input id="mcNama" class="control" value="' + esc(existing ? existing.nama : "") + '" required></div>' +
          '<div class="field"><label for="mcFrek">Frekuensi</label><input id="mcFrek" class="control" value="' + esc(existing ? existing.frekuensi : "Harian") + '" required></div>' +
        '</div>' +
        '<div class="row-actions" style="justify-content:space-between;margin:12px 0 8px">' +
          '<strong style="font-size:13px">Daftar Komponen (<span id="meepCatSchemaCount">0</span>)</strong>' +
          '<div class="row-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="cat-schema-add-foto">+ Kolom Foto</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="cat-schema-add">+ Tambah Komponen</button>' +
          '</div>' +
        '</div>' +
        '<div id="meepCatSchemaList" style="display:grid;gap:6px;max-height:44vh;overflow:auto;padding-right:2px"></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Struktur Ceklis</button></div>' +
      '</form>',
      "",
      true
    );
    renderCatSchemaEditor();
  }

  async function handleMeepCategorySubmit(e) {
    e.preventDefault();
    const kode = ($("mcKode").value || "").trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_");
    const nama = ($("mcNama").value || "").trim();
    const sub = $("mcSub").value;
    const frek = ($("mcFrek").value || "").trim() || "Harian";
    const cleaned = (state.catDraftSchema || [])
      .map((it, idx) => {
        const lbl = String(it.label || "").trim();
        if (!lbl) return null;
        const baseKey = String(it.key || "").trim() || lbl.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || ("item_" + (idx + 1));
        const obj = { key: baseKey, label: lbl, satuan: String(it.satuan || "").trim(), type: it.type || "text", group: String(it.group || "").trim() || "Umum" };
        if (it.min !== undefined && it.min !== "") obj.min = Number(it.min);
        if (it.max !== undefined && it.max !== "") obj.max = Number(it.max);
        if (obj.type === "select") {
          obj.options = Array.isArray(it.options) && it.options.length ? it.options : ["Normal", "Auto", "Manual", "Trouble"];
        }
        return obj;
      })
      .filter(Boolean);
    if (!kode || !nama) return toast("Data belum lengkap", "Kode dan Nama formulir wajib diisi.", "warn");
    if (!cleaned.length) return toast("Komponen kosong", "Tambahkan minimal 1 komponen ceklis.", "warn");

    setLoading(true, "Menyimpan struktur ceklis", "");
    try {
      const { error } = await state.sb.rpc("simpan_kategori_meep_simetri", {
        p_kode: kode,
        p_nama: nama,
        p_sub_modul: sub,
        p_frekuensi: frek,
        p_parameter_schema: cleaned
      });
      if (error) throw error;
      closeModal();
      await loadMeepData();
      toast("Struktur ceklis diperbarui", kode + " (" + cleaned.length + " item).", "ok");
    } catch (err) {
      toast("Gagal simpan struktur", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openDeleteMeepCategoryModal(kode, nama) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Hanya Supervisor atau Admin.", "warn");
    openModal(
      "Hapus Menyeluruh Formulir Ceklis",
      kode + " · " + (nama || kode),
      '<form id="deleteMeepCatForm" data-kode="' + esc(kode) + '">' +
        '<div style="padding:10px 12px;border-radius:8px;background:var(--danger-bg);color:var(--danger);font-size:12.5px;margin-bottom:12px">' +
          '<strong>Perhatian:</strong> Menghapus formulir <strong>' + esc(kode) + '</strong> akan menghapus permanen definisi komponen, titik perangkat terkait, dan riwayat inspeksinya. Snapshot penuh tetap tersimpan di Log Audit.' +
        '</div>' +
        '<div class="field"><label for="dmcAlasan">Alasan Penghapusan (Wajib, min. 3 karakter)</label>' +
          '<textarea id="dmcAlasan" class="control" minlength="3" required placeholder="Contoh: Formulir digabung / tidak digunakan lagi..."></textarea>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-danger">Hapus Menyeluruh</button></div>' +
      '</form>'
    );
  }

  async function handleDeleteMeepCategorySubmit(e) {
    e.preventDefault();
    const kode = e.target.getAttribute("data-kode");
    const alasan = ($("dmcAlasan").value || "").trim();
    if (alasan.length < 3) return toast("Alasan terlalu singkat", "Isi minimal 3 karakter.", "warn");
    setLoading(true, "Menghapus formulir ceklis & mencatat audit", "");
    try {
      const { data, error } = await state.sb.rpc("hapus_kategori_meep_simetri", { p_kode: kode, p_alasan: alasan });
      if (error) throw error;
      const paths = data && Array.isArray(data.deleted_paths) ? data.deleted_paths.filter(Boolean) : [];
      if (paths.length) await state.sb.storage.from("media-aset").remove(paths).catch(() => {});
      closeModal();
      await Promise.allSettled([loadMeepData(), loadAuditLogs()]);
      toast("Formulir ceklis dihapus", kode + " dihapus menyeluruh dan tercatat di Log Audit.", "ok");
    } catch (err) {
      toast("Gagal hapus formulir", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openMeepPointModal(editId) {
    const pt = editId ? (state.meepPoints || []).find((p) => p.id === editId) : null;
    const cats = state.meepCategories || [];
    openModal(
      pt ? "Edit Titik MEEP" : "Tambah Titik MEEP Baru",
      "Atur barcode, lokasi, dan kategori perangkat/area.",
      '<form id="meepPointForm" data-id="' + esc(pt ? pt.id : "") + '">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="mpKat">Kategori</label><select id="mpKat" class="control">' +
            cats.map((c) => '<option value="' + esc(c.kode) + '"' + (pt && pt.kategori_kode === c.kode ? " selected" : "") + '>' + esc(c.nama) + '</option>').join("") +
          '</select></div>' +
          '<div class="field"><label for="mpCode">Kode Barcode</label><input id="mpCode" class="control mono" value="' + esc(pt ? pt.kode_barcode : ("MEEP-" + Date.now().toString().slice(-4))) + '" required></div>' +
          '<div class="field span2"><label for="mpNama">Nama Unit / Titik</label><input id="mpNama" class="control" value="' + esc(pt ? pt.nama_unit : "") + '" required></div>' +
          '<div class="field"><label for="mpLantai">Lantai / Zona</label><input id="mpLantai" class="control" value="' + esc(pt ? pt.lantai : "Lt. 1") + '" required></div>' +
          '<div class="field"><label for="mpLokasi">Lokasi</label><input id="mpLokasi" class="control" value="' + esc(pt ? pt.lokasi : "") + '" required></div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Titik</button></div>' +
      '</form>'
    );
  }

  async function handleMeepPointSubmit(e) {
    e.preventDefault();
    const id = e.target.getAttribute("data-id");
    const katKode = $("mpKat").value;
    const kat = (state.meepCategories || []).find((c) => c.kode === katKode);
    const payload = {
      kategori_kode: katKode,
      kode_barcode: $("mpCode").value.trim().toUpperCase(),
      nama_unit: $("mpNama").value.trim(),
      lantai: $("mpLantai").value.trim(),
      lokasi: $("mpLokasi").value.trim(),
      jenis_form: kat ? kat.sub_modul : "perangkat"
    };
    setLoading(true, "Menyimpan titik MEEP", "");
    try {
      const { error } = id
        ? await state.sb.from("meep_titik_perangkat").update(payload).eq("id", id)
        : await state.sb.from("meep_titik_perangkat").insert(payload);
      if (error) throw error;
      closeModal();
      await loadMeepData();
      toast("Titik MEEP tersimpan", payload.kode_barcode, "ok");
    } catch (err) {
      toast("Gagal simpan titik", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function getFilteredLaporanInfo() {
    const laps = sortChronoAsc((state.laporanList || []).filter((l) => {
      if (!matchDateRange(l.tanggal || l.dibuat_pada, state.meepFilterPreset, state.meepFilterFrom, state.meepFilterTo)) return false;
      if (state.laporanStatusFilter && l.status !== state.laporanStatusFilter) return false;
      return true;
    }), "tanggal", "dibuat_pada");
    const periodeLabel = state.meepFilterFrom || state.meepFilterTo
      ? (state.meepFilterFrom || "...") + " s.d. " + (state.meepFilterTo || "...")
      : (state.meepFilterPreset === "hari" ? "Hari Ini" : state.meepFilterPreset === "minggu" ? "7 Hari Terakhir" : state.meepFilterPreset === "bulan" ? "Bulan Berjalan" : "Semua Periode");
    return { laps, periodeLabel };
  }

  async function buildLaporanOjkHtml(laps, periodeLabel) {
    const allPaths = [];
    laps.forEach((l) => {
      if (Array.isArray(l.laporan_kerja_foto)) {
        l.laporan_kerja_foto.forEach((f) => { if (f.storage_path) allPaths.push(f.storage_path); });
      }
      if (Array.isArray(l.laporan_kerja_biaya)) {
        l.laporan_kerja_biaya.forEach((b) => { if (b.kwitansi_path) allPaths.push(b.kwitansi_path); });
      }
    });
    const signedMap = {};
    if (allPaths.length) {
      try {
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrls(allPaths.slice(0, 60), 3600);
        if (Array.isArray(signed)) signed.forEach((s) => { if (s && s.path && s.signedUrl) signedMap[s.path] = s.signedUrl; });
      } catch (_) {}
    }

    const byJenis = {};
    let totalBiaya = 0;
    const biayaRows = [];
    laps.forEach((l) => {
      byJenis[l.jenis_pekerjaan] = (byJenis[l.jenis_pekerjaan] || 0) + 1;
      if (Array.isArray(l.laporan_kerja_biaya)) {
        l.laporan_kerja_biaya.forEach((b) => {
          const rp = Number(b.jumlah_rp || 0);
          totalBiaya += rp;
          biayaRows.push({ nomor: l.nomor_laporan, tanggal: l.tanggal, uraian: b.uraian, jumlah_rp: rp, kwitansi_path: b.kwitansi_path || "" });
        });
      }
    });
    const jenisSummary = Object.keys(byJenis).map((k) => k + ": " + byJenis[k]).join(" · ") || "-";
    const docRef = "LAP-OJK-" + new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const verifUrl = buildVerifUrl(docRef);
    const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=60x60&margin=1&data=" + encodeURIComponent(verifUrl);

    const htmlOut =
      '<article class="dbr-paper">' +
        '<div style="display:flex;align-items:center;gap:14px;border-bottom:2px solid #7d1022;padding-bottom:10px;margin-bottom:12px">' +
          '<img src="./logo-ojk.png" alt="Logo OJK" width="96" height="44" style="object-fit:contain">' +
          '<div>' +
            '<div style="font-size:11px;font-weight:700;color:#7d1022;letter-spacing:0.06em">OTORITAS JASA KEUANGAN</div>' +
            '<h2 style="text-align:left;margin:2px 0;font-size:15px">KANTOR OJK DAERAH ISTIMEWA YOGYAKARTA</h2>' +
            '<div style="font-size:11px;color:#52525b">LAPORAN KERJA, PEMELIHARAAN &amp; ANGGARAN TEKNISI</div>' +
          '</div>' +
        '</div>' +
        '<div class="dbr-meta"><div>' +
          '<div><strong>Nomor Dokumen:</strong> ' + esc(docRef) + '</div>' +
          '<div><strong>Periode Laporan:</strong> ' + esc(periodeLabel) + '</div>' +
          '<div><strong>Ringkasan:</strong> ' + laps.length + ' kegiatan (' + esc(jenisSummary) + ') · Total Biaya: Rp ' + totalBiaya.toLocaleString("id-ID") + '</div>' +
        '</div></div>' +
        '<table class="dbr-table">' +
          '<thead><tr><th>No</th><th>Tanggal &amp; Jam</th><th>Petugas</th><th>Jenis &amp; Lokasi</th><th>Uraian &amp; Hasil</th><th>Lampiran Foto</th><th>Status</th></tr></thead>' +
          '<tbody>' +
            (laps.length
              ? laps.map((l, idx) => {
                  const fStrip = Array.isArray(l.laporan_kerja_foto) && l.laporan_kerja_foto.length
                    ? '<div class="tbl-thumb-strip">' + l.laporan_kerja_foto.slice(0, 10).map((f, fi) => signedMap[f.storage_path] ? '<img src="' + esc(signedMap[f.storage_path]) + '" alt="Foto ' + (fi + 1) + '">' : '').join("") + '</div>'
                    : '-';
                  return '<tr><td>' + (idx + 1) + '</td><td>' + esc(l.tanggal + ' ' + l.jam_mulai + (l.jam_selesai ? '-' + l.jam_selesai : '')) + '<br><span style="font-size:9px;color:#52525b">' + esc(l.nomor_laporan) + '</span></td><td>' + esc(l.petugas_nama) + '</td><td>' + esc(l.jenis_pekerjaan + ' · ' + l.lokasi) + '</td><td>' + esc(l.uraian_kegiatan + (l.hasil ? ' [' + l.hasil + ']' : '')) + '</td><td>' + fStrip + '</td><td><strong>' + esc(l.status) + '</strong></td></tr>';
                }).join("")
              : '<tr><td colspan="7" style="text-align:center">Tidak ada laporan kerja pada periode ini.</td></tr>') +
          '</tbody>' +
        '</table>' +
        (biayaRows.length
          ? '<div style="margin-top:14px"><strong style="font-size:12px">REKAP PENGELUARAN / ANGGARAN PERBAIKAN</strong>' +
              '<table class="dbr-table" style="margin-top:6px"><thead><tr><th>No</th><th>Nomor Laporan</th><th>Tanggal</th><th>Uraian Pengeluaran</th><th>Kwitansi</th><th>Jumlah (Rp)</th></tr></thead><tbody>' +
              biayaRows.map((b, i) => {
                const kwHtml = b.kwitansi_path && signedMap[b.kwitansi_path]
                  ? '<div class="tbl-thumb-strip"><img src="' + esc(signedMap[b.kwitansi_path]) + '" alt="Kwitansi"></div>'
                  : '-';
                return '<tr><td>' + (i + 1) + '</td><td>' + esc(b.nomor) + '</td><td>' + esc(b.tanggal) + '</td><td>' + esc(b.uraian) + '</td><td>' + kwHtml + '</td><td style="text-align:right">Rp ' + b.jumlah_rp.toLocaleString("id-ID") + '</td></tr>';
              }).join("") +
              '<tr><td colspan="5" style="text-align:right"><strong>TOTAL PENGELUARAN</strong></td><td style="text-align:right"><strong>Rp ' + totalBiaya.toLocaleString("id-ID") + '</strong></td></tr>' +
              '</tbody></table></div>'
          : '') +
        '<div class="dbr-footer">' +
          '<div class="dbr-sign-grid" style="grid-template-columns:repeat(3,1fr);gap:14px;font-size:11px">' +
            '<div class="dbr-sign-box"><div>Pelaksana</div><div class="dbr-sign-space"></div><strong>' + esc(state.user.nama) + '</strong></div>' +
            '<div class="dbr-sign-box"><div>Diperiksa</div><div class="dbr-sign-space"></div><strong>Supervisor Logistik &amp; MEEP</strong></div>' +
            '<div class="dbr-sign-box"><div>Mengetahui</div><div class="dbr-sign-space"></div><strong>Kepala Subbagian Logistik</strong></div>' +
          '</div>' +
          '<div class="dbr-qr-footer"><div><strong>Verifikasi Dokumen Resmi</strong><br>Scan QR untuk cek keabsahan</div><img src="' + qrUrl + '" alt="QR Verifikasi" width="48" height="48"></div>' +
        '</div>' +
      '</article>';
    registerDocVerification({
      kode: docRef,
      jenis: "LAPORAN_KERJA",
      nomor: docRef,
      judul: "Rekapitulasi Laporan Kerja Teknisi dan Petugas",
      periode: periodeLabel,
      totalItem: laps.length,
      ringkasan: laps.length + " kegiatan · Total biaya Rp " + totalBiaya.toLocaleString("id-ID"),
      salinanHtml: htmlOut
    });
    return htmlOut;
  }

  async function openLaporanOjkPreview() {
    const { laps, periodeLabel } = getFilteredLaporanInfo();
    setLoading(true, "Menyusun Preview Laporan OJK", "");
    try {
      const html = await buildLaporanOjkHtml(laps, periodeLabel);
      openModal(
        "Preview Laporan Resmi OJK",
        periodeLabel + " · " + laps.length + " laporan",
        '<div id="dbrSheetWrap" class="dbr-sheet-wrap"><div class="dbr-scale-box">' + html + '</div></div>',
        '<button type="button" class="btn btn-soft" data-action="close-modal">Tutup</button>' +
        '<button type="button" class="btn btn-outline" data-action="export-laporan-word">Word (.doc)</button>' +
        '<button type="button" class="btn btn-outline" data-action="export-laporan-excel">Excel (.xlsx)</button>' +
        (isManagerRole() ? '<button type="button" class="btn btn-outline" data-action="save-arsip-lapkerja">Simpan PDF Supabase</button>' : '') +
        '<button type="button" class="btn btn-primary" data-action="print-laporan-ojk-pdf">Cetak / Simpan PDF</button>'
      );
      applyDbrScale();
    } finally {
      setLoading(false);
    }
  }

  async function printLaporanOjkPdf() {
    const { laps, periodeLabel } = getFilteredLaporanInfo();
    setLoading(true, "Menyiapkan PDF A4", "");
    try {
      $("printArea").innerHTML = await buildLaporanOjkHtml(laps, periodeLabel);
      await printAreaNow();
    } finally {
      setLoading(false);
    }
  }

  async function exportLaporanOjkWord() {
    const { laps, periodeLabel } = getFilteredLaporanInfo();
    setLoading(true, "Menyiapkan Dokumen Word", "");
    try {
      const bodyHtml = await buildLaporanOjkHtml(laps, periodeLabel);
      const docHtml =
        '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
        '<head><meta charset="utf-8"><style>@page Section1{size:21cm 29.7cm;margin:1.5cm 1.5cm 1.5cm 1.5cm;}div.Section1{page:Section1;}body{font-family:Arial,sans-serif;font-size:10pt;color:#18181b}table{width:100%;border-collapse:collapse}th,td{border:1px solid #888;padding:5px;vertical-align:top}th{background:#7d1022;color:#fff}.tbl-thumb-strip img{width:40px;height:40px}</style></head>' +
        '<body><div class="Section1">' + bodyHtml + '</div></body></html>';
      const blob = new Blob(["\uFEFF" + docHtml], { type: "application/msword" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Laporan Kerja OJK SIMETRI " + new Date().toISOString().slice(0, 10) + ".doc";
      a.click();
      URL.revokeObjectURL(url);
      toast("Word diunduh", laps.length + " laporan diekspor.", "ok");
    } finally {
      setLoading(false);
    }
  }

  function exportLaporanOjkExcel() {
    if (!window.XLSX) return toast("Menunggu library Excel", "Muat ulang halaman jika gagal.", "warn");
    const { laps, periodeLabel } = getFilteredLaporanInfo();
    const wb = window.XLSX.utils.book_new();
    const kegiatanRows = laps.map((l, i) => ({
      No: i + 1,
      Nomor_Laporan: l.nomor_laporan,
      Tanggal: l.tanggal,
      Jam: l.jam_mulai + (l.jam_selesai ? "-" + l.jam_selesai : ""),
      Petugas: l.petugas_nama,
      Jenis_Pekerjaan: l.jenis_pekerjaan,
      Lokasi: l.lokasi,
      Uraian_Kegiatan: l.uraian_kegiatan,
      Hasil: l.hasil || "-",
      Status: l.status,
      Jumlah_Foto: Array.isArray(l.laporan_kerja_foto) ? l.laporan_kerja_foto.length : 0
    }));
    const biayaRows = [];
    let totalBiaya = 0;
    laps.forEach((l) => {
      if (Array.isArray(l.laporan_kerja_biaya)) {
        l.laporan_kerja_biaya.forEach((b) => {
          const rp = Number(b.jumlah_rp || 0);
          totalBiaya += rp;
          biayaRows.push({ Nomor_Laporan: l.nomor_laporan, Tanggal: l.tanggal, Petugas: l.petugas_nama, Uraian_Biaya: b.uraian, Jumlah_Rp: rp });
        });
      }
    });
    const summaryRows = [
      { Keterangan: "Instansi", Nilai: "OTORITAS JASA KEUANGAN - Kantor OJK Daerah Istimewa Yogyakarta" },
      { Keterangan: "Dokumen", Nilai: "Laporan Kerja, Pemeliharaan & Anggaran Teknisi" },
      { Keterangan: "Periode", Nilai: periodeLabel },
      { Keterangan: "Total Kegiatan", Nilai: laps.length },
      { Keterangan: "Total Pengeluaran (Rp)", Nilai: totalBiaya }
    ];
    const wsSum = window.XLSX.utils.json_to_sheet(summaryRows);
    wsSum["!cols"] = [{ wch: 24 }, { wch: 56 }];
    const wsKeg = window.XLSX.utils.json_to_sheet(kegiatanRows.length ? kegiatanRows : [{ Info: "Kosong" }]);
    wsKeg["!cols"] = [{ wch: 5 }, { wch: 18 }, { wch: 12 }, { wch: 14 }, { wch: 22 }, { wch: 15 }, { wch: 22 }, { wch: 38 }, { wch: 22 }, { wch: 12 }, { wch: 12 }];
    const wsBiy = window.XLSX.utils.json_to_sheet(biayaRows.length ? biayaRows : [{ Info: "Tidak ada biaya" }]);
    wsBiy["!cols"] = [{ wch: 18 }, { wch: 12 }, { wch: 22 }, { wch: 36 }, { wch: 16 }];
    window.XLSX.utils.book_append_sheet(wb, wsSum, "Ringkasan");
    window.XLSX.utils.book_append_sheet(wb, wsKeg, "Kegiatan");
    window.XLSX.utils.book_append_sheet(wb, wsBiy, "Biaya");
    window.XLSX.writeFile(wb, "Laporan Kerja OJK SIMETRI " + new Date().toISOString().slice(0, 10) + ".xlsx");
    toast("Excel (.xlsx) diunduh", laps.length + " laporan diekspor.", "ok");
  }

  async function toggleMeepPointActive(id, currentAktif) {
    setLoading(true, "Memperbarui status titik", "");
    try {
      const { error } = await state.sb.from("meep_titik_perangkat").update({ aktif: !currentAktif }).eq("id", id);
      if (error) throw error;
      await loadMeepData();
      toast("Status titik diperbarui", "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function exportTableCsv(tableKind) {
    if (tableKind === "aset") return exportAssetsCsv();
    const specs = {
      log_scan: {
        title: "Riwayat Scan SIMETRI",
        cols: "waktu_perangkat, kode_inventaris, kode_ruangan_terdaftar, kode_ruangan_ditemukan, status_validasi, kondisi_aktual, sumber_scan, petugas_nama, catatan",
        order: "waktu_perangkat",
        headers: ["Waktu Scan", "Kode Inventaris", "Ruang Terdaftar", "Ruang Ditemukan", "Status Validasi", "Kondisi Aktual", "Sumber", "Petugas", "Catatan"],
        map: (r) => [r.waktu_perangkat, r.kode_inventaris, r.kode_ruangan_terdaftar, r.kode_ruangan_ditemukan, r.status_validasi, r.kondisi_aktual, r.sumber_scan, r.petugas_nama, r.catatan]
      },
      pengajuan: {
        title: "Pengajuan SIMETRI",
        cols: "waktu_diajukan, jenis, kode_inventaris, nama_aset, kode_ruangan_asal, kode_ruangan_tujuan, status, pemohon_nama, catatan_pemohon, validator_nama, catatan_validator",
        order: "waktu_diajukan",
        headers: ["Waktu", "Jenis", "Kode Aset", "Nama Aset", "Ruang Asal", "Ruang Tujuan", "Status", "Pemohon", "Catatan Pemohon", "Validator", "Catatan Validator"],
        map: (r) => [r.waktu_diajukan, r.jenis, r.kode_inventaris, r.nama_aset, r.kode_ruangan_asal, r.kode_ruangan_tujuan, r.status, r.pemohon_nama, r.catatan_pemohon, r.validator_nama, r.catatan_validator]
      },
      ruangan: {
        title: "Daftar Ruangan SIMETRI",
        cols: "kode, nama, penanggung_jawab, jabatan_pj, status_opname",
        order: "kode",
        headers: ["Kode Ruangan", "Nama Ruangan", "Penanggung Jawab", "Jabatan PJ", "Status"],
        map: (r) => [r.kode, r.nama, r.penanggung_jawab, r.jabatan_pj, r.status_opname]
      },
      pengguna: {
        title: "Daftar Pengguna SIMETRI",
        cols: "nama, email, nip, jabatan, unit_kerja, nomor_hp, peran, status, dibuat_pada",
        order: "dibuat_pada",
        headers: ["Nama", "Email", "NIP", "Jabatan", "Unit Kerja", "Nomor HP", "Peran", "Status", "Dibuat Pada"],
        map: (r) => [r.nama, r.email, r.nip, r.jabatan, r.unit_kerja, r.nomor_hp, r.peran, r.status, r.dibuat_pada]
      },
      meep_inspeksi: {
        title: "Laporan Inspeksi MEEP SIMETRI",
        cols: "dibuat_pada, kategori_kode, kode_barcode, nama_unit, lantai, lokasi, sub_modul, shift, status_hasil, catatan, teknisi_nama, status_verifikasi",
        order: "dibuat_pada",
        headers: ["Waktu", "Kategori", "Barcode", "Unit", "Lantai", "Lokasi", "Sub Modul", "Shift", "Status", "Catatan", "Teknisi", "Verifikasi"],
        map: (r) => [r.dibuat_pada, r.kategori_kode, r.kode_barcode, r.nama_unit, r.lantai, r.lokasi, r.sub_modul, r.shift, r.status_hasil, r.catatan, r.teknisi_nama, r.status_verifikasi]
      },
      logbook_pegawai: {
        title: "Logbook Pekerjaan Pegawai SIMETRI",
        cols: "dibuat_pada, pegawai_nama, pegawai_nip, peran, kategori_kerja, lokasi, kode_target, ringkasan",
        order: "dibuat_pada",
        headers: ["Waktu", "Nama Pegawai", "NIP", "Peran", "Kategori Kerja", "Lokasi", "Kode Target", "Ringkasan"],
        map: (r) => [r.dibuat_pada, r.pegawai_nama, r.pegawai_nip, r.peran, r.kategori_kerja, r.lokasi, r.kode_target, r.ringkasan]
      },
      log_audit: {
        title: "Log Audit SIMETRI",
        cols: "dibuat_pada, aktor_email, aksi, entitas, target_id, ringkasan",
        order: "dibuat_pada",
        headers: ["Waktu", "Aktor", "Aksi", "Entitas", "Target", "Ringkasan"],
        map: (r) => [r.dibuat_pada, r.aktor_email, r.aksi, r.entitas, r.target_id, r.ringkasan]
      },
      riwayat_lokasi_aset: {
        title: "Histori Perpindahan Lokasi Aset SIMETRI",
        cols: "waktu_pindah, kode_inventaris, nama_aset, kode_ruangan_lama, nama_ruangan_lama, kode_ruangan_baru, nama_ruangan_baru, kode_inventaris_lama, sumber_perubahan, aktor_nama, keterangan",
        order: "waktu_pindah",
        headers: ["Waktu Pindah", "Kode Inventaris", "Nama Aset", "Ruangan Asal", "Nama Ruangan Asal", "Ruangan Tujuan", "Nama Ruangan Tujuan", "Kode Lama", "Sumber", "Aktor", "Keterangan"],
        map: (r) => [r.waktu_pindah, r.kode_inventaris, r.nama_aset, r.kode_ruangan_lama, r.nama_ruangan_lama, r.kode_ruangan_baru, r.nama_ruangan_baru, r.kode_inventaris_lama, r.sumber_perubahan, r.aktor_nama, r.keterangan]
      }
    };
    const spec = specs[tableKind];
    if (!spec) return;

    setLoading(true, "Menyiapkan CSV", "");
    try {
      const allRows = [];
      let from = 0;
      const step = 1000;
      while (true) {
        const { data, error } = await state.sb
          .from(tableKind)
          .select(spec.cols)
          .order(spec.order, { ascending: false })
          .range(from, from + step - 1);
        if (error) throw error;
        if (!data || !data.length) break;
        allRows.push(...data);
        if (data.length < step) break;
        from += step;
      }

      const lines = [spec.headers.map(csvCell).join(",")];
      allRows.forEach((r) => lines.push(spec.map(r).map(csvCell).join(",")));
      const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = spec.title + " " + new Date().toISOString().slice(0, 10) + ".csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Ekspor selesai", allRows.length + " baris diunduh.", "ok");
    } catch (err) {
      toast("Gagal ekspor", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function exportAssetsCsv() {
    setLoading(true, "Menyiapkan CSV", "");
    try {
      const allRows = [];
      let from = 0;
      const step = 1000;
      while (true) {
        const { data, error } = await state.sb
          .from("aset")
          .select("kode_inventaris, nomor_aset, nama_aset, kategori, merek, kode_ruangan, nama_ruangan, tahun_perolehan, kondisi, pengguna_aset, status_opname, waktu_scan_terakhir, petugas_scan_terakhir")
          .eq("status_data", "aktif")
          .order("kode_ruangan", { ascending: true })
          .range(from, from + step - 1);
        if (error) throw error;
        if (!data || !data.length) break;
        allRows.push(...data);
        if (data.length < step) break;
        from += step;
      }

      const headers = ["Kode Inventaris", "Nomor Aset", "Nama Aset", "Kategori", "Merek", "Kode Ruangan", "Nama Ruangan", "Tahun", "Kondisi", "Pengguna", "Status Opname", "Waktu Scan", "Petugas Scan"];
      const lines = [headers.map(csvCell).join(",")];
      allRows.forEach((r) => {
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
      toast("Ekspor selesai", allRows.length + " aset diunduh.", "ok");
    } catch (err) {
      toast("Gagal ekspor", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // EVENT DELEGATION TUNGGAL
  // --------------------------------------------------------------------------
  function bindGlobalEvents() {
    window.addEventListener("online", () => { updateOfflineBadge(); syncOfflineQueue(false); });
    window.addEventListener("offline", updateOfflineBadge);
    window.addEventListener("resize", () => { if (state.page === "dbr" && state.dbrActiveRoom) applyDbrScale(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
    document.addEventListener("toggle", (e) => {
      const d = e.target;
      if (d && d.matches && d.matches("details.collapse-card[data-collapse-key]")) {
        state.collapseOpen[d.getAttribute("data-collapse-key")] = d.open;
      }
    }, true);

    const loginForm = $("loginForm");
    if (loginForm) loginForm.addEventListener("submit", handleLoginSubmit);

    document.addEventListener("submit", (e) => {
      const id = e.target.id;
      if (id === "registerForm") handleRegisterSubmit(e);
      else if (id === "registerOtpForm") handleRegisterOtpSubmit(e);
      else if (id === "forgotForm") handleForgotSubmit(e);
      else if (id === "resetOtpForm") handleResetOtpSubmit(e);
      else if (id === "recoveryForm") handleRecoverySubmit(e);
      else if (id === "editDbrSignersForm") handleEditDbrSignersSubmit(e);
      else if (id === "adminDbrSignersForm") handleAdminDbrSignersSubmit(e);
      else if (id === "manualScanForm") {
        e.preventDefault();
        const val = $("manualBarcodeInput").value.trim();
        closeModal();
        if (val) handleDecodedBarcode(val, "Manual");
      }
      else if (id === "globalSearchForm") handleGlobalSearchSubmit(e);
      else if (id === "issueForm") handleIssueSubmit(e);
      else if (id === "validateIssueForm") handleValidateIssueSubmit(e);
      else if (id === "editIssueForm") handleEditIssueSubmit(e);
      else if (id === "cancelIssueForm") handleCancelIssueSubmit(e);
      else if (id === "meepCategoryForm") handleMeepCategorySubmit(e);
      else if (id === "deleteMeepCatForm") handleDeleteMeepCategorySubmit(e);
      else if (id === "newAssetForm") handleNewAssetSubmit(e);
      else if (id === "uploadMediaForm") handleUploadMediaSubmit(e);
      else if (id === "editRoomForm") handleEditRoomSubmit(e);
      else if (id === "editUserAccessForm") handleEditUserAccessSubmit(e);
      else if (id === "newPeriodForm") handleNewPeriodSubmit(e);
      else if (id === "editProfileForm") handleEditProfileSubmit(e);
      else if (id === "uploadProfilePhotoForm") handleUploadProfilePhotoSubmit(e);
      else if (id === "changePassForm") handleChangePassSubmit(e);
      else if (id === "meepBarcodeForm") {
        e.preventDefault();
        const code = ($("meepBarcodeInput").value || "").trim().toUpperCase();
        const found = state.meepPoints.find((p) => String(p.kode_barcode || "").toUpperCase() === code);
        if (!found) return toast("Titik tidak ditemukan", "Periksa kode barcode titik MEEP.", "warn");
        const foundCat = (state.meepCategories || []).find((c) => c.kode === found.kategori_kode);
        state.meepTab = "ceklist";
        state.meepSubCheck = foundCat ? foundCat.sub_modul : "perangkat";
        state.meepSelectedCategory = found.kategori_kode;
        state.meepSelectedPoint = found;
        state.meepBnrpValues = {};
        render();
        toast("Titik ditemukan", found.nama_unit, "ok");
      }
      else if (id === "meepSubmitForm") handleMeepSubmit(e);
      else if (id === "laporanKerjaForm") handleLaporanKerjaSubmit(e);
      else if (id === "reviewLaporanForm") handleReviewLaporanSubmit(e);
      else if (id === "meepPointForm") handleMeepPointSubmit(e);
      else if (id === "hardDeleteForm") handleHardDeleteSubmit(e);
      else if (id === "mergeRoomForm") handleMergeRoomSubmit(e);
      else if (id === "editMeepInspeksiForm") handleEditMeepInspeksiSubmit(e);
    });

    document.addEventListener("input", (e) => {
      const id = e.target.id;
      const val = e.target.value;
      if (id === "sideFilterInput") { state.sideMenuQuery = val; renderNav(); }
      else if (id === "roomSearchInput") { state.roomQuery = val; state.roomsLimit = 15; render(); refocus(id, val); }
      else if (id === "dbrSearchInput") { state.dbrQuery = val; state.dbrLimit = 15; render(); refocus(id, val); }
      else if (id === "monitorSearchInput") { state.monitorQuery = val; state.monitorLimit = 15; render(); refocus(id, val); }
      else if (id === "catalogSearchInput") { state.catalogQuery = val; state.catalogLimit = 24; scheduleCatalogAssetsLoad(); }
      else if (id === "logbookSearchInput") { state.logbookQuery = val; render(); refocus(id, val); }
      else if (id === "userSearchInput") { state.userQuery = val; render(); refocus(id, val); }
      else if (id === "auditSearchInput") { state.auditQuery = val; render(); refocus(id, val); }
      else if (id === "meepTitikSearchInput") { state.meepTitikQuery = val; render(false); refocus(id, val); }
      else if (id === "akumTitleInput") { e.target.dataset.touched = "1"; }
      else if (e.target.hasAttribute("data-biaya-uraian")) {
        const idx = Number(e.target.getAttribute("data-biaya-uraian"));
        if (state.lkDraftBiaya[idx]) state.lkDraftBiaya[idx].uraian = val;
      }
      else if (e.target.hasAttribute("data-biaya-rp")) {
        const idx = Number(e.target.getAttribute("data-biaya-rp"));
        if (state.lkDraftBiaya[idx]) state.lkDraftBiaya[idx].jumlah_rp = Number(val || 0);
      }
      else if (e.target.hasAttribute("data-media-ket")) {
        const idx = Number(e.target.getAttribute("data-media-ket"));
        if (state.mediaStaging[idx]) state.mediaStaging[idx].keterangan = val;
      }
      else if (e.target.hasAttribute("data-cat-idx")) {
        const idx = Number(e.target.getAttribute("data-cat-idx"));
        const fld = e.target.getAttribute("data-cat-field");
        if (state.catDraftSchema && state.catDraftSchema[idx] && fld) state.catDraftSchema[idx][fld] = val;
      }
      else if (id === "scanZoomSlider") applyScannerZoom(val);
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "roomStatusSelect") { state.roomStatusFilter = e.target.value; state.roomsLimit = 15; render(); }
      else if (e.target.id === "catalogRoomSelect") { state.catalogRoom = e.target.value; state.catalogLimit = 24; loadCatalogAssets(); }
      else if (e.target.id === "catalogCondSelect") { state.catalogCondition = e.target.value; state.catalogLimit = 24; loadCatalogAssets(); }
      else if (e.target.id === "catalogPhotoSelect") { state.catalogPhotoFilter = e.target.value; state.catalogLimit = 24; loadCatalogAssets(); }
      else if (e.target.id === "meepCatSelect") { state.meepSelectedCategory = e.target.value; state.meepSelectedPoint = null; state.meepBnrpValues = {}; state.meepParamPhotoStaging = {}; render(); }
      else if (e.target.id === "meepPlanMonthSelect") { state.meepPlanMonth = Number(e.target.value || 1); render(false); }
      else if (e.target.id === "meepWaktuInspeksi") {
        const box = $("meepBackdateBox");
        if (box) box.classList.toggle("hidden", !isBackdateTime(e.target.value));
      }
      else if (e.target.id === "importAssetXlsxInput") { const f = e.target.files[0]; e.target.value = ""; if (f) parseImportAssetXlsx(f); }
      else if (e.target.id === "importModeSel") { state.importMode = e.target.value || "merge"; render(false); }
      else if (e.target.id === "importResetOpnameChk") { state.importResetOpname = Boolean(e.target.checked); }
      else if (e.target.id === "meepCamInput" || e.target.id === "meepGalInput") { addMeepStagingFiles(e.target.files); e.target.value = ""; }
      else if (e.target.hasAttribute("data-mparam-photo")) {
        const pk = e.target.getAttribute("data-mparam-photo");
        const files = Array.from(e.target.files || []);
        e.target.value = "";
        if (pk && files.length) {
          state.meepParamPhotoStaging = state.meepParamPhotoStaging || {};
          const cur = state.meepParamPhotoStaging[pk] || [];
          const room = 4 - cur.length;
          if (room <= 0) return toast("Batas tercapai", "Maksimal 4 foto per kolom komponen.", "warn");
          (async () => {
            for (const f of files.slice(0, room)) {
              const comp = await compressImage(f);
              cur.push({ blob: comp.blob, ext: comp.ext, mime: comp.mime, previewUrl: URL.createObjectURL(comp.blob) });
            }
            state.meepParamPhotoStaging[pk] = cur;
            render(false);
          })();
        }
      }
      else if (e.target.hasAttribute("data-em-photo")) {
        const pk = e.target.getAttribute("data-em-photo");
        const files = Array.from(e.target.files || []);
        e.target.value = "";
        if (pk && files.length) {
          state.emParamPhotos = state.emParamPhotos || {};
          const cur = state.emParamPhotos[pk] || [];
          const room = 4 - cur.length;
          if (room <= 0) return toast("Batas tercapai", "Maksimal 4 foto per kolom komponen.", "warn");
          (async () => {
            for (const f of files.slice(0, room)) {
              const comp = await compressImage(f);
              cur.push({ blob: comp.blob, ext: comp.ext, mime: comp.mime, previewUrl: URL.createObjectURL(comp.blob) });
            }
            state.emParamPhotos[pk] = cur;
            const grid = $("emParamGrid_" + pk);
            if (grid) {
              grid.innerHTML = cur.map((it, pidx) =>
                '<div style="position:relative;width:54px;height:54px">' +
                  '<img src="' + esc(it.previewUrl) + '" alt="Foto komponen" style="width:54px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">' +
                  '<button type="button" data-action="emparam-photo-del" data-key="' + esc(pk) + '" data-idx="' + pidx + '" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;border:0;border-radius:50%;background:var(--danger);color:#fff;font-size:11px;line-height:1">&times;</button>' +
                '</div>'
              ).join("");
            }
          })();
        }
      }
      else if (e.target.id === "meepPointSelect") {
        state.meepSelectedPoint = state.meepPoints.find((p) => p.id === e.target.value) || null;
        render();
      }
      else if (e.target.id === "meepShiftSelect") { state.meepShift = e.target.value; }
      else if (e.target.id === "meepFromInput") { state.meepFilterPreset = ""; state.meepFilterFrom = e.target.value; render(false); }
      else if (e.target.id === "meepToInput") { state.meepFilterPreset = ""; state.meepFilterTo = e.target.value; render(false); }
      else if (e.target.id === "meepFilterCatSelect") { state.meepFilterCat = e.target.value; render(false); }
      else if (e.target.id === "meepFilterStatusSelect") { state.meepFilterStatus = e.target.value; render(false); }
      else if (e.target.id === "meepTitikLantaiSelect") { state.meepTitikFilterLantai = e.target.value; render(false); }
      else if (e.target.id === "meepTitikCatSelect") { state.meepTitikFilterCat = e.target.value; render(false); }
      else if (e.target.id === "meepTitikStatusSelect") { state.meepTitikFilterStatus = e.target.value; render(false); }
      else if (e.target.id === "meepTitikSortSelect") { state.meepTitikSort = e.target.value; render(false); }
      else if (e.target.id === "akumPeriodType") { updateAkumPeriodVisibility(); }
      else if (e.target.id === "akumCatSelect") {
        const ti = $("akumTitleInput");
        if (ti) delete ti.dataset.touched;
        renderAkumulasiCompList(e.target.value);
      }
      else if (e.target.id === "logbookFromInput") { state.logbookFilterPreset = ""; state.logbookFilterFrom = e.target.value; render(false); }
      else if (e.target.id === "logbookToInput") { state.logbookFilterPreset = ""; state.logbookFilterTo = e.target.value; render(false); }
      else if (e.target.id === "logbookCatSelect") { state.logbookCategory = e.target.value; render(false); }
      else if (e.target.id === "lkCamInput" || e.target.id === "lkGalInput") { addLkPhotosFromFiles(e.target.files); e.target.value = ""; }
      else if (e.target.id === "emCamInput" || e.target.id === "emGalInput") { addEmPhotosFromFiles(e.target.files); e.target.value = ""; }
      else if (e.target.id === "mediaCamInput" || e.target.id === "mediaGalInput") { addMediaStagingFiles(e.target.files); e.target.value = ""; }
      else if (e.target.hasAttribute("data-media-kat")) {
        const idx = Number(e.target.getAttribute("data-media-kat"));
        if (state.mediaStaging[idx]) state.mediaStaging[idx].kategori = e.target.value;
      }
      else if (e.target.hasAttribute("data-cat-idx")) {
        const idx = Number(e.target.getAttribute("data-cat-idx"));
        const fld = e.target.getAttribute("data-cat-field");
        if (state.catDraftSchema && state.catDraftSchema[idx] && fld) state.catDraftSchema[idx][fld] = e.target.value;
      }
      else if (e.target.hasAttribute("data-dbr-check")) {
        const code = e.target.getAttribute("data-dbr-check");
        const set = new Set(state.dbrBatchSelected || []);
        if (e.target.checked) set.add(code); else set.delete(code);
        state.dbrBatchSelected = Array.from(set);
        render(false);
      }
    });

    document.addEventListener("click", async (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.getAttribute("data-action");

      if (action === "modal-backdrop") { if (e.target === target) closeModal(); return; }
      if (action === "close-modal") {
        closeModal();
        if (scanner.instance && scanner.active && scanner.pausedForModal) {
          try { scanner.instance.resume(); } catch (_) {}
          scanner.pausedForModal = false;
        }
        return;
      }
      if (action === "close-floating") {
        $("floatingRoot").innerHTML = "";
        if (scanner.instance && scanner.active && scanner.pausedForModal) {
          try { scanner.instance.resume(); } catch (_) {}
          scanner.pausedForModal = false;
        }
        return;
      }
      if (action === "open-register") return openRegisterModal();
      if (action === "open-forgot") return openForgotModal();
      if (action === "logout") return handleLogout();
      if (action === "toggle-password") {
        const inp = $("loginPassword"), eyeOpen = $("eyeIconOpen"), eyeClosed = $("eyeIconClosed"), btn = $("togglePwdBtn");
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
      if (action === "quick-dock-scan") { closeModal(); state.scanMode = "bebas"; return route("scan"); }
      if (action === "quick-dock-rooms") { closeModal(); return route("rooms"); }
      if (action === "quick-dock-meep") { closeModal(); return route("meep"); }
      if (action === "quick-dock-issue") { closeModal(); return openIssueModal(""); }
      if (action === "quick-dock-new-asset") { closeModal(); return openNewAssetModal("", ""); }
      if (action === "route") return route(target.getAttribute("data-page"));
      if (action === "refresh") {
        setLoading(true, "Menyegarkan data", "");
        await loadInitialData();
        if (state.page === "activity") await loadIssues();
        if (state.page === "users") await loadUsersList();
        if (state.page === "admin") { await loadAuditLogs(); await loadActivePeriod(); await loadImportBatches(); }
        if (state.page === "catalog") await loadCatalogSummary();
        if (state.page === "media") await loadMissingPhotoAssets();
        setLoading(false);
        toast("Data diperbarui", "", "ok");
        return;
      }
      if (action === "more-rooms") { state.roomsLimit += 15; render(); return; }
      if (action === "more-monitor") { state.monitorLimit += 15; render(); return; }
      if (action === "more-dbr") { state.dbrLimit += 15; render(); return; }
      if (action === "global-search") return openGlobalSearchModal();
      if (action === "open-room") return openRoomAssetsModal(target.getAttribute("data-code"));
      if (action === "edit-room-modal") return openEditRoomModal(target.getAttribute("data-code"));
      if (action === "start-scan-room") return startRoomScan(target.getAttribute("data-code"));
      if (action === "set-scan-mode") {
        const mode = target.getAttribute("data-mode");
        if (mode === "ruangan" && !state.activeSession) return route("rooms");
        state.scanMode = mode;
        render();
        return;
      }
      if (action === "toggle-camera") return toggleCamera();
      if (action === "switch-camera") return switchCamera();
      if (action === "toggle-torch") return toggleTorch();
      if (action === "refocus-camera") return refocusCamera();
      if (action === "open-manual-scan") return openManualScanModal();
      if (action === "sync-offline") return syncOfflineQueue(true);
      if (action === "pause-session") return updateSessionStatus("dijeda");
      if (action === "finish-session") return updateSessionStatus("selesai");
      if (action === "set-scan-filter") { state.scanFilter = target.getAttribute("data-filter") || "all"; render(); return; }
      if (action === "open-issue-form") return openIssueModal(target.getAttribute("data-code"));
      if (action === "open-move-form") return openIssueModal(target.getAttribute("data-code"), "Perpindahan Aset", target.getAttribute("data-room") || "");
      if (action === "issue-filter") { state.issueStatusFilter = target.getAttribute("data-val") || ""; return render(false); }
      if (action === "edit-issue") return openEditIssueModal(target.getAttribute("data-id"));
      if (action === "cancel-issue") return openCancelIssueModal(target.getAttribute("data-id"));
      if (action === "open-meep-cat-editor") return openMeepCategoryModal(target.getAttribute("data-kode") || "");
      if (action === "delete-meep-cat") return openDeleteMeepCategoryModal(target.getAttribute("data-kode") || "", target.getAttribute("data-nama") || "");
      if (action === "cat-schema-add") {
        state.catDraftSchema = state.catDraftSchema || [];
        state.catDraftSchema.push({ key: "", label: "", satuan: "", type: "number", group: "Umum" });
        return renderCatSchemaEditor();
      }
      if (action === "cat-schema-add-foto") {
        state.catDraftSchema = state.catDraftSchema || [];
        state.catDraftSchema.push({ key: "", label: "Foto Dokumentasi", satuan: "Foto", type: "foto", group: "Dokumentasi" });
        return renderCatSchemaEditor();
      }
      if (action === "mparam-photo-del") {
        const pk = target.getAttribute("data-key");
        const idx = Number(target.getAttribute("data-idx"));
        if (pk && state.meepParamPhotoStaging && state.meepParamPhotoStaging[pk]) {
          state.meepParamPhotoStaging[pk].splice(idx, 1);
          return render(false);
        }
        return;
      }
      if (action === "emparam-photo-del") {
        const pk = target.getAttribute("data-key");
        const idx = Number(target.getAttribute("data-idx"));
        if (pk && state.emParamPhotos && state.emParamPhotos[pk]) {
          state.emParamPhotos[pk].splice(idx, 1);
          const grid = $("emParamGrid_" + pk);
          if (grid) {
            grid.innerHTML = state.emParamPhotos[pk].map((it, pidx) =>
              '<div style="position:relative;width:54px;height:54px">' +
                '<img src="' + esc(it.previewUrl) + '" alt="Foto komponen" style="width:54px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">' +
                '<button type="button" data-action="emparam-photo-del" data-key="' + esc(pk) + '" data-idx="' + pidx + '" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;border:0;border-radius:50%;background:var(--danger);color:#fff;font-size:11px;line-height:1">&times;</button>' +
              '</div>'
            ).join("");
          }
        }
        return;
      }
      if (action === "cat-schema-del") {
        const idx = Number(target.getAttribute("data-idx"));
        if (state.catDraftSchema) state.catDraftSchema.splice(idx, 1);
        return renderCatSchemaEditor();
      }
      if (action === "cat-schema-up") {
        const idx = Number(target.getAttribute("data-idx"));
        if (state.catDraftSchema && idx > 0) {
          const tmp = state.catDraftSchema[idx - 1];
          state.catDraftSchema[idx - 1] = state.catDraftSchema[idx];
          state.catDraftSchema[idx] = tmp;
          return renderCatSchemaEditor();
        }
        return;
      }
      if (action === "cat-schema-down") {
        const idx = Number(target.getAttribute("data-idx"));
        if (state.catDraftSchema && idx < state.catDraftSchema.length - 1) {
          const tmp = state.catDraftSchema[idx + 1];
          state.catDraftSchema[idx + 1] = state.catDraftSchema[idx];
          state.catDraftSchema[idx] = tmp;
          return renderCatSchemaEditor();
        }
        return;
      }
      if (action === "open-new-asset") return openNewAssetModal(target.getAttribute("data-room"), target.getAttribute("data-code"));
      if (action === "validate-issue") return openValidateIssueModal(target.getAttribute("data-id"), target.getAttribute("data-decision"));
      if (action === "open-media-asset") return openMediaAssetModal(target.getAttribute("data-code"));
      if (action === "open-category-assets") return openCategoryAssetsModal(target.getAttribute("data-cat"));
      if (action === "set-main-photo") {
        const { error } = await state.sb.rpc("tetapkan_foto_utama", { p_media_id: target.getAttribute("data-id") });
        if (error) toast("Gagal", error.message, "danger");
        else { toast("Foto utama diperbarui", "", "ok"); openMediaAssetModal(target.getAttribute("data-code")); }
        return;
      }
      if (action === "open-dbr-room") return openDbrRoom(target.getAttribute("data-code"));
      if (action === "dbr-select-100") {
        state.dbrBatchSelected = state.rooms.filter((r) => Number(r.persentase || 0) >= 100).map((r) => r.kode);
        return render(false);
      }
      if (action === "dbr-clear-select") { state.dbrBatchSelected = []; return render(false); }
      if (action === "open-dbr-batch-preview") return openDbrBatch100Preview();
      if (action === "print-dbr-batch-100") return printDbrBatch100();
      if (action === "edit-dbr-signers") return openEditDbrSignersModal();
      if (action === "open-admin-dbr-signers") return openAdminDbrSignersModal();
      if (action === "resend-signup-otp") {
        const email = target.getAttribute("data-email");
        const { error } = await state.sb.auth.resend({ type: "signup", email });
        toast(error ? "Gagal kirim ulang" : "OTP dikirim ulang", error ? error.message : "Periksa email Anda.", error ? "danger" : "ok");
        return;
      }
      if (action === "close-dbr-preview") { state.dbrActiveRoom = ""; render(); return; }
      if (action === "toggle-dbr-zoom") { state.dbrFullZoom = !state.dbrFullZoom; render(); return; }
      if (action === "print-dbr") return printDbrDocument(target.getAttribute("data-code"));
      if (action === "export-csv") return exportAssetsCsv();
      if (action === "export-table") return exportTableCsv(target.getAttribute("data-table"));
      if (action === "cat-filter") { state.catalogCategory = target.getAttribute("data-cat") || ""; state.catalogLimit = 24; return loadCatalogAssets(); }
      if (action === "more-catalog") { state.catalogLimit += 24; return loadCatalogAssets(); }
      if (action === "mon-filter") { state.monitorStatusFilter = target.getAttribute("data-status") || ""; state.monitorLimit = 15; return render(); }
      if (action === "meep-tab") { state.meepTab = target.getAttribute("data-tab") || "ceklist"; return render(false); }
      if (action === "meep-subcheck") { state.meepSubCheck = target.getAttribute("data-val") || "perangkat"; state.meepBnrpValues = {}; return render(false); }
      if (action === "meep-bnrp-item") {
        const k = target.getAttribute("data-key");
        const v = target.getAttribute("data-val") || "B";
        if (k) {
          state.meepBnrpValues[k] = v;
          const hidden = $("mparam_" + k);
          if (hidden) hidden.value = v;
          const row = target.closest(".chip-row");
          if (row) row.querySelectorAll(".chip-btn").forEach((b) => b.classList.toggle("active", b === target));
        }
        return;
      }
      if (action === "meep-stage-del") {
        state.meepPhotoStaging.splice(Number(target.getAttribute("data-idx")), 1);
        return updateMeepStageUi();
      }
      if (action === "room-view-mode") { state.roomViewMode = target.getAttribute("data-val") || "table"; return render(false); }
      if (action === "meep-recap-mode") { state.meepRecapViewMode = target.getAttribute("data-val") || "table"; return render(false); }
      if (action === "meep-cat-mode") { state.meepCatViewMode = target.getAttribute("data-val") || "table"; return render(false); }
      if (action === "meep-titik-mode") { state.meepTitikViewMode = target.getAttribute("data-val") || "table"; return render(false); }
      if (action === "toggle-meep-plan") return toggleMeepPlanCell(Number(target.getAttribute("data-no")), Number(target.getAttribute("data-pekan")), target.getAttribute("data-cur") || "");
      if (action === "open-meep-preview") return openMeepOjkPreview();
      if (action === "export-meep-word") return exportMeepWord();
      if (action === "export-meep-excel") return exportMeepExcel();
      if (action === "open-hard-delete") return openHardDeleteModal(target.getAttribute("data-entity"), target.getAttribute("data-id"), target.getAttribute("data-label"));
      if (action === "open-audit-snapshot") return openAuditSnapshotModal(target.getAttribute("data-id"));
      if (action === "lk-status-filter") { state.laporanStatusFilter = target.getAttribute("data-val") || ""; return render(false); }
      if (action === "lk-view-mode") { state.laporanViewMode = target.getAttribute("data-val") || "table"; return render(false); }
      if (action === "open-new-laporan") return openLaporanKerjaModal(null);
      if (action === "open-laporan-ojk-preview") return openLaporanOjkPreview();
      if (action === "print-laporan-ojk-pdf") return printLaporanOjkPdf();
      if (action === "export-laporan-word") return exportLaporanOjkWord();
      if (action === "export-laporan-excel") return exportLaporanOjkExcel();
      if (action === "edit-laporan") return openLaporanKerjaModal(target.getAttribute("data-id"));
      if (action === "open-review-laporan") return openReviewLaporanModal(target.getAttribute("data-id"), target.getAttribute("data-mode"));
      if (action === "edit-meep-inspeksi") return openEditMeepInspeksiModal(target.getAttribute("data-id"));
      if (action === "open-meep-print-builder") return openMeepPrintBuilderModal();
      if (action === "open-meep-akumulasi") return openMeepAkumulasiModal();
      if (action === "akum-comp-all") {
        document.querySelectorAll("[data-akum-comp]").forEach((c) => { c.checked = true; });
        return;
      }
      if (action === "akum-comp-none") {
        document.querySelectorAll("[data-akum-comp]").forEach((c) => { c.checked = false; });
        return;
      }
      if (action === "akum-run-preview") return openMeepAkumulasiPreview();
      if (action === "print-akum-pdf") return printMeepAkumulasiPdf();
      if (action === "export-akum-word") return exportMeepAkumulasiWord();
      if (action === "export-akum-excel") return exportMeepAkumulasiExcel();
      if (action === "save-arsip-akum") return saveArsipAkumulasiPdf();
      if (action === "meep-pb-all") {
        document.querySelectorAll('#meepPrintBuilderBox input[type="checkbox"]').forEach((c) => { c.checked = true; });
        return;
      }
      if (action === "meep-pb-none") {
        document.querySelectorAll('#meepPrintBuilderBox input[type="checkbox"]').forEach((c) => { c.checked = false; });
        return;
      }
      if (action === "meep-pb-run") return runMeepPrintBuilder(target.getAttribute("data-mode"));
      if (action === "open-meep-bundle-preview") return openMeepBundlePreview();
      if (action === "print-meep-bundle") return printMeepBundlePdf();
      if (action === "export-meep-bundle-word") return exportMeepBundleWord();
      if (action === "save-arsip-meep") {
        setLoading(true, "Menyiapkan arsip PDF MEEP", "");
        try {
          const { html, countSheets } = await buildMeepFullBundleDoc(state.lastMeepPrintOpts);
          if (!countSheets) return toast("Tidak ada data", "Tidak ada bagian laporan yang dipilih.", "warn");
          const pLbl = state.meepFilterFrom || state.meepFilterTo
            ? (state.meepFilterFrom || "...") + " s.d. " + (state.meepFilterTo || "...")
            : (state.meepFilterPreset === "hari" ? "Hari Ini" : state.meepFilterPreset === "minggu" ? "7 Hari Terakhir" : state.meepFilterPreset === "bulan" ? "Bulan Berjalan" : "Semua Periode");
          return await saveHtmlAsCompressedPdfArchive(html, {
            jenis: "MEEP",
            nomor: "MEEP-" + toLocalIso(),
            judul: "Laporan Pemeliharaan dan Inspeksi MEEP",
            periode: pLbl
          });
        } finally {
          setLoading(false);
        }
      }
      if (action === "save-arsip-dbr-massal") {
        setLoading(true, "Menyiapkan arsip PDF DBR Massal", "");
        try {
          const { html, count } = await buildDbrBatch100Html();
          if (!count) return toast("Belum ada ruangan dipilih", "Centang ruangan atau selesaikan verifikasi hingga 100%.", "warn");
          return await saveHtmlAsCompressedPdfArchive(html, {
            jenis: "DBR_MASSAL",
            nomor: "DBR-MASSAL-" + toLocalIso(),
            judul: "Rekapitulasi Cetak Massal DBR (" + count + " Ruangan)",
            periode: String(new Date().getFullYear())
          });
        } finally {
          setLoading(false);
        }
      }
      if (action === "save-arsip-lapkerja") {
        setLoading(true, "Menyiapkan arsip PDF Laporan Kerja", "");
        try {
          const { laps, periodeLabel } = getFilteredLaporanInfo();
          const html = await buildLaporanOjkHtml(laps, periodeLabel);
          return await saveHtmlAsCompressedPdfArchive(html, {
            jenis: "LAPORAN_KERJA",
            nomor: "LAP-KERJA-" + toLocalIso(),
            judul: "Rekapitulasi Laporan Kerja Teknisi dan Petugas",
            periode: periodeLabel
          });
        } finally {
          setLoading(false);
        }
      }
      if (action === "download-arsip-pdf") return downloadArsipPdf(target.getAttribute("data-path"), target.getAttribute("data-name"));
      if (action === "lk-del-photo") {
        const idx = Number(target.getAttribute("data-idx"));
        const rem = state.lkDraftPhotos.splice(idx, 1)[0];
        if (rem && rem.storage_path) state.lkRemovedPaths.push(rem.storage_path);
        return renderLkPhotoPreview();
      }
      if (action === "em-del-photo") {
        const idx = Number(target.getAttribute("data-idx"));
        const rem = state.emDraftPhotos.splice(idx, 1)[0];
        if (rem && rem.storage_path) state.emRemovedPaths.push(rem.storage_path);
        return renderEmPhotoPreview();
      }
      if (action === "media-stage-del") { state.mediaStaging.splice(Number(target.getAttribute("data-idx")), 1); return renderMediaSelectedPreview(); }
      if (action === "lk-add-biaya") { state.lkDraftBiaya.push({ uraian: "", jumlah_rp: "" }); return renderLkBiayaList(); }
      if (action === "lk-del-biaya") { state.lkDraftBiaya.splice(Number(target.getAttribute("data-idx")), 1); return renderLkBiayaList(); }
      if (action === "open-new-meep-point") return openMeepPointModal(null);
      if (action === "install-pwa") return triggerInstallPwa();
      if (action === "apply-sw-update") return applyAppUpdate();
      if (action === "edit-meep-point") return openMeepPointModal(target.getAttribute("data-id"));
      if (action === "toggle-meep-point") return toggleMeepPointActive(target.getAttribute("data-id"), target.getAttribute("data-aktif") === "1");
      if (action === "approve-user-quick") return approveUserQuick(target.getAttribute("data-id"));
      if (action === "meep-status") {
        const v = target.getAttribute("data-val") || "B";
        state.meepStatusChoice = v;
        const grp = $("meepStatusGroup");
        if (grp) grp.querySelectorAll(".chip-btn").forEach((b) => b.classList.toggle("active", b === target));
        return;
      }
      if (action === "meep-preset") { state.meepFilterPreset = target.getAttribute("data-val") || "bulan"; state.meepFilterFrom = ""; state.meepFilterTo = ""; return render(false); }
      if (action === "logbook-preset") { state.logbookFilterPreset = target.getAttribute("data-val") || "semua"; state.logbookFilterFrom = ""; state.logbookFilterTo = ""; return render(false); }
      if (action === "open-meep-qr-scan") return openMeepQrScannerModal();
      if (action === "open-meep-qr-gen") return openMeepQrGeneratorModal();
      if (action === "toggle-qr-pick") {
        const pid = target.getAttribute("data-id");
        if (pid) {
          state.qrPickIds = state.qrPickIds || {};
          state.qrPickIds[pid] = !state.qrPickIds[pid];
          refreshQrGeneratorGrid();
        }
        return;
      }
      if (action === "qr-pick-all") {
        state.qrPickIds = {};
        (state.meepPoints || []).forEach((p) => { state.qrPickIds[p.id] = true; });
        return refreshQrGeneratorGrid();
      }
      if (action === "qr-pick-none") {
        state.qrPickIds = {};
        return refreshQrGeneratorGrid();
      }
      if (action === "qr-pick-filtered") {
        state.qrPickIds = state.qrPickIds || {};
        getQrPickerFilteredPoints().forEach((p) => { state.qrPickIds[p.id] = true; });
        return refreshQrGeneratorGrid();
      }
      if (action === "print-qr-labels") return printQrLabels();
      if (action === "verify-meep") return verifyMeepInspection(target.getAttribute("data-id"), target.getAttribute("data-status"));
      if (action === "print-meep-report") return printMeepReport();
      if (action === "refresh-logbook") return loadLogbookData();
      if (action === "open-upload-profile-photo") return openUploadProfilePhotoModal(target.getAttribute("data-id"), target.getAttribute("data-nama"));
      if (action === "print-id-card") return printIdCard();
      if (action === "open-edit-user") return openEditUserModal(target.getAttribute("data-id"));
      if (action === "open-notifications") return openNotificationsModal();
      if (action === "mark-notif-read") return markNotifRead(target.getAttribute("data-id"), false);
      if (action === "mark-all-notifs-read") return markNotifRead(null, true);
      if (action === "export-master-xlsx") return exportMasterAssetXlsx(false);
      if (action === "backup-before-import") return exportMasterAssetXlsx(true);
      if (action === "clear-import-draft") { state.importDraft = null; return render(false); }
      if (action === "execute-import-aset") return executeImportMasterAset();
      if (action === "download-snapshot-xlsx") return downloadSnapshotAsXlsx(target.getAttribute("data-path"), target.getAttribute("data-name"));
      if (action === "rollback-import-batch") return rollbackImportBatch(target.getAttribute("data-id"), target.getAttribute("data-path"), target.getAttribute("data-name"));
      if (action === "clean-empty-rooms") return cleanEmptyRoomsBatch();
      if (action === "open-merge-room") return openMergeRoomModal();
      if (action === "open-new-period") return openNewPeriodModal();
      if (action === "run-diagnostic") {
        const { data, error } = await state.sb.rpc("ringkasan_beranda_simetri");
        openModal(
          "Hasil Uji Sistem",
          "Status koneksi & database",
          error ? '<p style="color:var(--danger)">' + esc(error.message) + '</p>' : '<p style="color:var(--ok)"><strong>Sistem sehat.</strong> Total aset aktif terbaca: <strong>' + Number(data.total_aset || 0).toLocaleString("id-ID") + '</strong>.</p>',
          '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
        );
        return;
      }
      if (action === "open-edit-profile") {
        const u = state.user;
        const idSim = u.id_simetri || u.nip || "";
        openModal(
          "Edit Profil & ID Card",
          "Perubahan email memerlukan verifikasi email baru.",
          '<form id="editProfileForm">' +
            '<div class="form-grid">' +
              '<div class="field span2"><label for="epNama">Nama Lengkap</label><input id="epNama" class="control" value="' + esc(u.nama) + '" required></div>' +
              '<div class="field"><label for="epIdSim">ID SIMETRI</label><input id="epIdSim" class="control mono" value="' + esc(idSim) + '"></div>' +
              '<div class="field"><label for="epEmail">Alamat Email</label><input id="epEmail" class="control" type="email" value="' + esc(u.email) + '" required></div>' +
              '<div class="field"><label for="epJab">Jabatan</label><input id="epJab" class="control" value="' + esc(u.jabatan || "") + '"></div>' +
              '<div class="field"><label for="epUnit">Unit Kerja</label><input id="epUnit" class="control" value="' + esc(u.unit_kerja || "") + '"></div>' +
              '<div class="field"><label for="epHp">Nomor HP</label><input id="epHp" class="control" value="' + esc(u.nomor_hp || "") + '"></div>' +
              '<div class="field"><label for="epTema">Tema ID Card</label><select id="epTema" class="control">' +
                '<option value="maroon"' + ((u.id_card_tema || "maroon") === "maroon" ? " selected" : "") + '>Merah OJK (Standar)</option>' +
                '<option value="navy"' + (u.id_card_tema === "navy" ? " selected" : "") + '>Biru Korporat</option>' +
                '<option value="emerald"' + (u.id_card_tema === "emerald" ? " selected" : "") + '>Hijau Teknik MEEP</option>' +
                '<option value="slate"' + (u.id_card_tema === "slate" ? " selected" : "") + '>Abu Eksekutif</option>' +
              '</select></div>' +
              '<div class="field span2"><label for="epCardNote">Catatan / Sub-judul ID Card</label><input id="epCardNote" class="control" value="' + esc(u.id_card_catatan || "") + '" placeholder="Contoh: Tim Pengadaan & Logistik OJK DIY"></div>' +
            '</div>' +
            '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan Profil</button></div>' +
          '</form>'
        );
        return;
      }
      if (action === "open-change-password") {
        openModal(
          "Ubah Kata Sandi", "Minimal 8 karakter.",
          '<form id="changePassForm">' +
            '<div class="field"><label for="cpNew1">Sandi Baru</label><input id="cpNew1" class="control" type="password" minlength="8" required></div>' +
            '<div class="field"><label for="cpNew2">Konfirmasi Sandi</label><input id="cpNew2" class="control" type="password" minlength="8" required></div>' +
            '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div>' +
          '</form>'
        );
      }
    });
  }

  function refocus(id, val) {
    const el = $(id);
    if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
  }

  async function handleEditProfileSubmit(e) {
    e.preventDefault();
    setLoading(true, "Menyimpan profil", "");
    try {
      const newEmail = $("epEmail").value.trim();
      const emailChanged = newEmail && newEmail.toLowerCase() !== String(state.user.email || "").toLowerCase();
      if (emailChanged) {
        const { error: authErr } = await state.sb.auth.updateUser({ email: newEmail });
        if (authErr) throw authErr;
      }
      const { error: rpcErr } = await state.sb.rpc("simpan_profil_mandiri_simetri", {
        p_nama: $("epNama").value.trim(),
        p_id_simetri: $("epIdSim").value.trim() || null,
        p_jabatan: $("epJab").value.trim() || null,
        p_unit_kerja: $("epUnit").value.trim() || null,
        p_nomor_hp: $("epHp").value.trim() || null,
        p_email: newEmail || state.user.email,
        p_foto_profil_path: null,
        p_id_card_tema: $("epTema") ? $("epTema").value : "maroon",
        p_id_card_catatan: $("epCardNote") ? ($("epCardNote").value.trim() || null) : null
      });
      if (rpcErr) throw rpcErr;
      const { data: fresh } = await state.sb.from("pengguna").select("*").eq("id", state.user.id).single();
      if (fresh) state.user = fresh;
      $("sideName").textContent = state.user.nama;
      $("topAvatar").textContent = initials(state.user.nama);
      closeModal();
      render(false);
      toast("Profil diperbarui", emailChanged ? "Cek email baru untuk konfirmasi perubahan email." : "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  const profileCropState = { img: null, zoom: 1, rot: 0, offX: 0, offY: 0, targetUid: null, drag: false, startX: 0, startY: 0 };

  function drawProfileCropCanvas() {
    const cv = $("profileCropCanvas");
    if (!cv || !profileCropState.img) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const im = profileCropState.img;
    const baseScale = Math.max(W / im.width, H / im.height);
    const scale = baseScale * profileCropState.zoom;
    ctx.save();
    ctx.translate(W / 2 + profileCropState.offX, H / 2 + profileCropState.offY);
    ctx.rotate((profileCropState.rot * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.drawImage(im, -im.width / 2, -im.height / 2);
    ctx.restore();
  }

  function openUploadProfilePhotoModal(targetUid, targetNama) {
    const isOther = Boolean(targetUid && targetUid !== state.user.id);
    profileCropState.img = null;
    profileCropState.zoom = 1;
    profileCropState.rot = 0;
    profileCropState.offX = 0;
    profileCropState.offY = 0;
    profileCropState.targetUid = targetUid || state.user.id;
    openModal(
      isOther ? ("Atur & Crop Foto: " + (targetNama || "Pegawai")) : "Upload & Crop Foto Profil",
      "Geser foto di area bingkai, atur zoom/putar, lalu simpan hasil crop.",
      '<form id="uploadProfilePhotoForm">' +
        '<div class="photo-picker-row">' +
          '<label class="photo-picker-btn" for="profilePhotoCamInput">Kamera</label>' +
          '<label class="photo-picker-btn" for="profilePhotoInput">Pilih Galeri</label>' +
        '</div>' +
        '<input id="profilePhotoCamInput" type="file" accept="image/*" capture="user" class="hidden">' +
        '<input id="profilePhotoInput" type="file" accept="image/*" class="hidden">' +
        '<div id="cropWrapBox" class="hidden">' +
          '<div class="crop-stage" id="profileCropStage">' +
            '<canvas id="profileCropCanvas" width="260" height="260"></canvas>' +
            '<div class="crop-guide-ring"></div>' +
          '</div>' +
          '<div class="crop-controls">' +
            '<div class="crop-zoom-row"><span>Zoom</span><input id="profileCropZoom" type="range" min="1" max="3" step="0.05" value="1"><button type="button" id="profileCropRotateBtn" class="btn btn-outline btn-sm">Putar 90°</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" id="profileCropSaveBtn" class="btn btn-primary" disabled>Simpan Foto Crop</button></div>' +
      '</form>'
    );

    const loadCropFile = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const im = new Image();
        im.onload = () => {
          profileCropState.img = im;
          profileCropState.zoom = 1;
          profileCropState.rot = 0;
          profileCropState.offX = 0;
          profileCropState.offY = 0;
          if ($("profileCropZoom")) $("profileCropZoom").value = "1";
          if ($("cropWrapBox")) $("cropWrapBox").classList.remove("hidden");
          if ($("profileCropSaveBtn")) $("profileCropSaveBtn").disabled = false;
          drawProfileCropCanvas();
        };
        im.src = reader.result;
      };
      reader.readAsDataURL(file);
    };

    if ($("profilePhotoInput")) $("profilePhotoInput").addEventListener("change", (ev) => loadCropFile(ev.target.files[0]));
    if ($("profilePhotoCamInput")) $("profilePhotoCamInput").addEventListener("change", (ev) => loadCropFile(ev.target.files[0]));
    if ($("profileCropZoom")) $("profileCropZoom").addEventListener("input", (ev) => {
      profileCropState.zoom = Number(ev.target.value) || 1;
      drawProfileCropCanvas();
    });
    if ($("profileCropRotateBtn")) $("profileCropRotateBtn").addEventListener("click", () => {
      profileCropState.rot = (profileCropState.rot + 90) % 360;
      drawProfileCropCanvas();
    });
    const stg = $("profileCropStage");
    if (stg) {
      stg.addEventListener("pointerdown", (ev) => {
        profileCropState.drag = true;
        profileCropState.startX = ev.clientX - profileCropState.offX;
        profileCropState.startY = ev.clientY - profileCropState.offY;
        stg.setPointerCapture(ev.pointerId);
      });
      stg.addEventListener("pointermove", (ev) => {
        if (!profileCropState.drag) return;
        profileCropState.offX = ev.clientX - profileCropState.startX;
        profileCropState.offY = ev.clientY - profileCropState.startY;
        drawProfileCropCanvas();
      });
      const endDrag = () => { profileCropState.drag = false; };
      stg.addEventListener("pointerup", endDrag);
      stg.addEventListener("pointercancel", endDrag);
    }
  }

  async function handleUploadProfilePhotoSubmit(e) {
    e.preventDefault();
    if (!profileCropState.img) return toast("Pilih foto dahulu", "", "warn");
    setLoading(true, "Memproses & mengunggah foto profil", "");
    try {
      const out = document.createElement("canvas");
      out.width = 400;
      out.height = 400;
      const octx = out.getContext("2d");
      octx.fillStyle = "#ffffff";
      octx.fillRect(0, 0, 400, 400);
      const im = profileCropState.img;
      const ratio = 400 / 260;
      const baseScale = Math.max(260 / im.width, 260 / im.height) * ratio;
      const scale = baseScale * profileCropState.zoom;
      octx.save();
      octx.translate(200 + profileCropState.offX * ratio, 200 + profileCropState.offY * ratio);
      octx.rotate((profileCropState.rot * Math.PI) / 180);
      octx.scale(scale, scale);
      octx.drawImage(im, -im.width / 2, -im.height / 2);
      octx.restore();
      const blob = await new Promise((resolve) => out.toBlob(resolve, "image/jpeg", 0.86));
      const targetUid = profileCropState.targetUid || state.user.id;
      const path = "profil/" + targetUid + "_" + Date.now() + ".jpg";
      const { error: upErr } = await state.sb.storage.from("media-aset").upload(path, blob, { contentType: "image/jpeg", upsert: true });
      if (upErr) throw upErr;

      if (targetUid === state.user.id) {
        const { error: rpcErr } = await state.sb.rpc("simpan_profil_mandiri_simetri", {
          p_nama: state.user.nama,
          p_id_simetri: state.user.id_simetri || state.user.nip || null,
          p_jabatan: state.user.jabatan || null,
          p_unit_kerja: state.user.unit_kerja || null,
          p_nomor_hp: state.user.nomor_hp || null,
          p_email: state.user.email,
          p_foto_profil_path: path,
          p_id_card_tema: state.user.id_card_tema || "maroon",
          p_id_card_catatan: state.user.id_card_catatan || null
        });
        if (rpcErr) throw rpcErr;
        state.user.foto_profil_path = path;
        const { data: signed } = await state.sb.storage.from("media-aset").createSignedUrl(path, 3600);
        state.profilePhotoUrl = signed && signed.signedUrl ? signed.signedUrl : "";
      } else {
        const { error: adminRpcErr } = await state.sb.rpc("simpan_foto_profil_admin_simetri", {
          p_user_id: targetUid,
          p_foto_profil_path: path
        });
        if (adminRpcErr) throw adminRpcErr;
        await loadAdminData();
      }
      closeModal();
      render(false);
      toast("Foto profil diperbarui", "Hasil crop tersimpan rapi.", "ok");
    } catch (err) {
      toast("Gagal unggah foto", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function printIdCard() {
    const u = state.user;
    const idSim = u.id_simetri || u.nip || ("SIM-" + String(u.id || "").slice(0, 8).toUpperCase());
    const tema = ["maroon", "navy", "emerald", "slate"].includes(u.id_card_tema) ? u.id_card_tema : "maroon";
    const cardNote = u.id_card_catatan || "OJK Daerah Istimewa Yogyakarta";
    $("printArea").innerHTML =
      '<div style="max-width:340px;margin:24px auto">' +
        renderIdCardHtml(u, idSim, tema, cardNote) +
      '</div>';
    window.print();
  }

  async function handleChangePassSubmit(e) {
    e.preventDefault();
    const p1 = $("cpNew1").value;
    if (p1 !== $("cpNew2").value) return toast("Sandi tidak sama", "", "warn");
    setLoading(true, "Mengubah sandi", "");
    try {
      const { error } = await state.sb.auth.updateUser({ password: p1 });
      if (error) throw error;
      closeModal();
      toast("Sandi diperbarui", "", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------------------------------
  // EXPORT, TEMPLATE BAKU, IMPORT & ROLLBACK MASTER ASET
  // --------------------------------------------------------------------------
  const TEMPLATE_ASET_HEADERS = [
    "id_sistem", "kode_inventaris", "nomor_aset", "inventory_bmn", "nama_aset",
    "merek", "deskripsi_1", "deskripsi_2", "kategori",
    "kode_ruangan", "nama_ruangan", "lokasi",
    "tahun_perolehan", "jumlah", "kondisi", "nilai_perolehan", "nilai_buku",
    "pengguna_aset", "status_opname"
  ];
  const REQUIRED_ASET_HEADERS = ["kode_inventaris", "nama_aset", "kode_ruangan", "nama_ruangan", "kondisi", "jumlah"];

  async function fetchAllPagedRows(table, cols, orderCol, filterEq) {
    const out = [];
    let from = 0;
    const step = 1000;
    while (true) {
      let q = state.sb.from(table).select(cols).order(orderCol, { ascending: true }).range(from, from + step - 1);
      if (filterEq) q = q.eq(filterEq[0], filterEq[1]);
      const { data, error } = await q;
      if (error) throw error;
      if (!data || !data.length) break;
      out.push(...data);
      if (data.length < step) break;
      from += step;
    }
    return out;
  }

  function buildMasterWorkbookFromData(assets, rooms, historyRows) {
    const wb = window.XLSX.utils.book_new();
    const asetAoA = [TEMPLATE_ASET_HEADERS].concat(
      assets.map((a) => [
        a.id || "", a.kode_inventaris || "", a.nomor_aset || "", a.inventory_bmn || "",
        a.nama_aset || "", a.merek || "-", a.deskripsi_1 || "", a.deskripsi_2 || "",
        a.kategori || "Peralatan Kantor", a.kode_ruangan || "UMUM", a.nama_ruangan || "TANPA RUANGAN",
        a.lokasi || "2302A", a.tahun_perolehan || "", Number(a.jumlah || 1),
        a.kondisi || "Baik", Number(a.nilai_perolehan || 0), Number(a.nilai_buku || 0),
        a.pengguna_aset || "KOYK", a.status_opname || "Belum Dipindai"
      ])
    );
    const wsAset = window.XLSX.utils.aoa_to_sheet(asetAoA);
    wsAset["!cols"] = TEMPLATE_ASET_HEADERS.map((h) => ({ wch: h === "id_sistem" ? 38 : h.includes("nama") ? 28 : 18 }));
    window.XLSX.utils.book_append_sheet(wb, wsAset, "MASTER_ASET");

    const roomAoA = [["kode", "nama", "lokasi", "lantai", "penanggung_jawab", "aktif"]].concat(
      rooms.map((r) => [r.kode || "", r.nama || "", r.lokasi || "", r.lantai || "-", r.penanggung_jawab || "-", r.aktif === false ? "false" : "true"])
    );
    window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.aoa_to_sheet(roomAoA), "DAFTAR_RUANGAN");

    const histAoA = [["waktu_pindah", "kode_inventaris", "nama_aset", "kode_ruangan_lama", "nama_ruangan_lama", "kode_ruangan_baru", "nama_ruangan_baru", "kode_inventaris_lama", "sumber_perubahan", "aktor_nama", "keterangan"]].concat(
      (historyRows || []).map((h) => [
        h.waktu_pindah || "", h.kode_inventaris || "", h.nama_aset || "",
        h.kode_ruangan_lama || "", h.nama_ruangan_lama || "",
        h.kode_ruangan_baru || "", h.nama_ruangan_baru || "",
        h.kode_inventaris_lama || "", h.sumber_perubahan || "",
        h.aktor_nama || "", h.keterangan || ""
      ])
    );
    window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.aoa_to_sheet(histAoA), "HISTORI_LOKASI_ASET");

    const guideAoA = [
      ["KOLOM", "WAJIB", "KETERANGAN PENGISIAN TEMPLATE BAKU SIMETRI"],
      ["id_sistem", "JANGAN UBAH", "UUID database. Biarkan utuh saat mengedit kode/ruangan agar foto & histori tetap tersambung. Kosongkan hanya untuk aset baru."],
      ["kode_inventaris", "YA", "Kode unik barang/BMN. Boleh diubah manual asalkan id_sistem tetap dipertahankan."],
      ["kode_ruangan & nama_ruangan", "YA", "Jika memakai kode ruangan baru, ruangan otomatis dibuat dan tertaut ke DBR."],
      ["kondisi", "YA", "Isi salah satu: Baik | Rusak Ringan | Rusak Berat | Tidak Ditemukan (juga menerima RR / RB / TD)."],
      ["status_opname", "OPSIONAL", "Belum Dipindai | Terverifikasi | Mutasi | Kendala."]
    ];
    window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.aoa_to_sheet(guideAoA), "PANDUAN_KOLOM");
    return wb;
  }

  async function exportMasterAssetXlsx(saveSnapshotToSupabase) {
    if (!isManagerRole()) return toast("Akses dibatasi", "Khusus Super Admin atau Supervisor.", "warn");
    if (!window.XLSX) return toast("Pustaka Excel belum siap", "Muat ulang halaman.", "warn");
    setLoading(true, saveSnapshotToSupabase ? "Membuat arsip Excel & menyimpan snapshot Supabase" : "Menyiapkan Template Baku Excel (.xlsx)", "");
    try {
      const [assets, rooms, hist] = await Promise.all([
        fetchAllPagedRows("aset", "*", "kode_inventaris", ["status_data", "aktif"]),
        fetchAllPagedRows("ruangan", "*", "kode"),
        fetchAllPagedRows("riwayat_lokasi_aset", "*", "waktu_pindah").catch(() => [])
      ]);
      const wb = buildMasterWorkbookFromData(assets, rooms, hist);
      const stamp = toLocalIso() + "_" + Date.now().toString().slice(-4);
      const fileName = (saveSnapshotToSupabase ? "BACKUP_TAHUNAN_ASET_SIMETRI_" : "TEMPLATE_MASTER_ASET_SIMETRI_") + stamp + ".xlsx";
      window.XLSX.writeFile(wb, fileName);

      if (saveSnapshotToSupabase) {
        const snapPayload = JSON.stringify({ dibuat_pada: new Date().toISOString(), oleh: state.user.nama, rooms, assets });
        const snapBlob = new Blob([snapPayload], { type: "application/json" });
        const snapPath = "arsip-impor/snapshot_" + stamp + ".json";
        const { error: upErr } = await state.sb.storage.from("media-aset").upload(snapPath, snapBlob, { contentType: "application/json", upsert: true });
        if (upErr) throw upErr;
        state.importBackupReady = true;
        state.importBackupPath = snapPath;
        render(false);
        toast("Backup & Snapshot tersimpan", fileName + " terunduh & siap untuk Smart Replace.", "ok");
      } else {
        toast("Template Master Aset diunduh", assets.length + " aset + " + rooms.length + " ruangan + histori siap diedit.", "ok");
      }
    } catch (err) {
      toast("Gagal ekspor Excel", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function parseImportAssetXlsx(file) {
    if (!window.XLSX) return toast("Pustaka Excel belum siap", "Muat ulang halaman.", "warn");
    setLoading(true, "Memvalidasi Template Baku Excel & menghitung selisih", "");
    try {
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: "array" });
      const sheetName = wb.SheetNames.includes("MASTER_ASET") ? "MASTER_ASET" : wb.SheetNames[0];
      const rawRows = window.XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { defval: "" });
      if (!rawRows.length) throw new Error("Sheet " + sheetName + " kosong.");

      const headers = Object.keys(rawRows[0]).map((h) => String(h).trim().toLowerCase());
      const missing = REQUIRED_ASET_HEADERS.filter((req) => !headers.includes(req));
      if (missing.length) {
        throw new Error("Format tidak sesuai Template Baku SIMETRI! Kolom wajib tidak ditemukan: " + missing.join(", "));
      }

      const normRows = [];
      const seen = new Set();
      const dupCodes = [];
      rawRows.forEach((raw) => {
        const obj = {};
        Object.keys(raw).forEach((k) => { obj[String(k).trim().toLowerCase()] = raw[k]; });
        const kode = String(obj.kode_inventaris || "").trim();
        if (!kode) return;
        if (seen.has(kode)) dupCodes.push(kode);
        seen.add(kode);
        normRows.push({
          id_sistem: String(obj.id_sistem || "").trim(),
          kode_inventaris: kode,
          nomor_aset: String(obj.nomor_aset || "").trim(),
          inventory_bmn: String(obj.inventory_bmn || "").trim(),
          nama_aset: String(obj.nama_aset || "").trim(),
          merek: String(obj.merek || "-").trim(),
          deskripsi_1: String(obj.deskripsi_1 || ""),
          deskripsi_2: String(obj.deskripsi_2 || ""),
          kategori: String(obj.kategori || "Peralatan Kantor").trim(),
          kode_ruangan: String(obj.kode_ruangan || "UMUM").trim(),
          nama_ruangan: String(obj.nama_ruangan || obj.kode_ruangan || "TANPA RUANGAN").trim(),
          lokasi: String(obj.lokasi || "2302A").trim(),
          tahun_perolehan: String(obj.tahun_perolehan || "").trim(),
          jumlah: Math.max(1, Number(obj.jumlah || 1) || 1),
          kondisi: String(obj.kondisi || "Baik").trim(),
          nilai_perolehan: Number(obj.nilai_perolehan || 0) || 0,
          nilai_buku: Number(obj.nilai_buku || 0) || 0,
          pengguna_aset: String(obj.pengguna_aset || "KOYK").trim(),
          status_opname: String(obj.status_opname || "").trim()
        });
      });

      const roomList = [];
      if (wb.SheetNames.includes("DAFTAR_RUANGAN")) {
        const rmRaw = window.XLSX.utils.sheet_to_json(wb.Sheets["DAFTAR_RUANGAN"], { defval: "" });
        rmRaw.forEach((rr) => {
          const o = {};
          Object.keys(rr).forEach((k) => { o[String(k).trim().toLowerCase()] = rr[k]; });
          const kd = String(o.kode || "").trim();
          if (kd) roomList.push({ kode: kd, nama: String(o.nama || kd).trim(), lokasi: String(o.lokasi || "Gedung OJK DIY").trim(), lantai: String(o.lantai || "-").trim(), penanggung_jawab: String(o.penanggung_jawab || "-").trim() });
        });
      }

      const [dbAssets, dbRooms] = await Promise.all([
        fetchAllPagedRows("aset", "id,kode_inventaris,kode_ruangan,status_data", "kode_inventaris", ["status_data", "aktif"]),
        fetchAllPagedRows("ruangan", "id,kode", "kode")
      ]);
      const byId = new Map(dbAssets.map((a) => [a.id, a]));
      const byCode = new Map(dbAssets.map((a) => [a.kode_inventaris, a]));
      const roomSet = new Set(dbRooms.map((r) => r.kode));
      const matchedIds = new Set();
      const newRoomCodes = new Set();
      let baru = 0, ubah = 0, gantiKode = 0, pindahRuang = 0;
      const preview = [];

      normRows.forEach((r) => {
        if (!roomSet.has(r.kode_ruangan)) newRoomCodes.add(r.kode_ruangan);
        const cur = (r.id_sistem && byId.get(r.id_sistem)) || byCode.get(r.kode_inventaris);
        let opLabel = "BARU", badge = "badge-ok";
        if (cur) {
          matchedIds.add(cur.id);
          if (cur.kode_inventaris !== r.kode_inventaris) { gantiKode++; opLabel = "GANTI KODE"; badge = "badge-warn"; }
          else if (cur.kode_ruangan !== r.kode_ruangan) { pindahRuang++; opLabel = "PINDAH RUANG"; badge = "badge-info"; }
          else { ubah++; opLabel = "PERBARUI"; badge = ""; }
        } else {
          baru++;
        }
        if (preview.length < 15) {
          preview.push({ opLabel, badge, kode: r.kode_inventaris, nama: r.nama_aset, ruang: r.kode_ruangan + " · " + r.nama_ruangan, kondisi: r.kondisi });
        }
      });

      const arsip = dbAssets.filter((a) => !matchedIds.has(a.id)).length;
      state.importDraft = {
        fileName: file.name,
        rows: normRows,
        rooms: roomList,
        preview,
        dupSample: dupCodes.slice(0, 5),
        stats: { baru, ubah, gantiKode, pindahRuang, arsip, ruanganBaru: newRoomCodes.size, duplikat: dupCodes.length }
      };
      render(false);
      toast("File valid sesuai Template Baku", normRows.length + " baris siap ditinjau.", "ok");
    } catch (err) {
      state.importDraft = null;
      render(false);
      toast("Validasi Excel gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function executeImportMasterAset() {
    const draft = state.importDraft;
    if (!draft || !draft.rows.length) return;
    if (draft.stats.duplikat > 0) return toast("Perbaiki duplikat kode", "", "warn");
    if (state.importMode === "smart_replace" && !state.importBackupReady) {
      return toast("Backup wajib", "Klik Simpan Snapshot & Unduh Backup terlebih dahulu sebelum Smart Replace.", "warn");
    }
    setLoading(true, "Menjalankan sinkronisasi transaksional ke Supabase", "");
    try {
      let snapPath = state.importBackupPath || null;
      if (!snapPath) {
        const [assets, rooms] = await Promise.all([
          fetchAllPagedRows("aset", "*", "kode_inventaris", ["status_data", "aktif"]),
          fetchAllPagedRows("ruangan", "*", "kode")
        ]);
        const stamp = toLocalIso() + "_" + Date.now().toString().slice(-4);
        snapPath = "arsip-impor/auto_" + stamp + ".json";
        await state.sb.storage.from("media-aset").upload(snapPath, new Blob([JSON.stringify({ dibuat_pada: new Date().toISOString(), oleh: state.user.nama, rooms, assets })], { type: "application/json" }), { contentType: "application/json", upsert: true });
      }
      const { data, error } = await state.sb.rpc("impor_master_aset_simetri", {
        p_mode: state.importMode,
        p_nama_berkas: draft.fileName,
        p_reset_opname: Boolean(state.importResetOpname),
        p_snapshot_path: snapPath,
        p_rooms: draft.rooms,
        p_rows: draft.rows
      });
      if (error) throw error;
      state.importDraft = null;
      state.importBackupReady = false;
      state.importBackupPath = "";
      await Promise.allSettled([loadSummary(), loadRooms(), loadAuditLogs(), loadImportBatches()]);
      render(false);
      toast("Impor Master Aset Selesai", "+" + (data.baru || 0) + " baru · ~" + (data.ubah || 0) + " ubah · " + (data.ganti_kode || 0) + " ganti kode · -" + (data.arsip || 0) + " arsip", "ok");
    } catch (err) {
      toast("Impor dibatalkan (aman)", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function downloadSnapshotAsXlsx(snapPath, label) {
    if (!snapPath || !window.XLSX) return;
    setLoading(true, "Mengunduh snapshot Excel", "");
    try {
      const { data, error } = await state.sb.storage.from("media-aset").download(snapPath);
      if (error) throw error;
      const snap = JSON.parse(await data.text());
      const wb = buildMasterWorkbookFromData(snap.assets || [], snap.rooms || [], []);
      window.XLSX.writeFile(wb, "SNAPSHOT_" + String(label || "SIMETRI").replace(/[^A-Za-z0-9\-_]/g, "_") + ".xlsx");
      toast("Snapshot diunduh", "", "ok");
    } catch (err) {
      toast("Gagal unduh snapshot", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function rollbackImportBatch(batchId, snapPath, label) {
    if (!batchId || !snapPath) return;
    if (!window.confirm("Pulihkan (Rollback) data aset & ruangan persis ke kondisi sebelum batch '" + label + "'?")) return;
    setLoading(true, "Memulihkan snapshot database (Rollback)", "");
    try {
      const { data, error } = await state.sb.storage.from("media-aset").download(snapPath);
      if (error) throw error;
      const snap = JSON.parse(await data.text());
      const { data: res, error: rpcErr } = await state.sb.rpc("rollback_impor_aset_simetri", {
        p_batch_id: batchId,
        p_rooms: snap.rooms || [],
        p_rows: snap.assets || []
      });
      if (rpcErr) throw rpcErr;
      await Promise.allSettled([loadSummary(), loadRooms(), loadAuditLogs(), loadImportBatches()]);
      render(false);
      toast("Rollback berhasil", (res && res.restored ? res.restored : 0) + " aset dipulihkan persis seperti semula.", "ok");
    } catch (err) {
      toast("Gagal rollback", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  async function cleanEmptyRoomsBatch() {
    setLoading(true, "Menonaktifkan ruangan tanpa aset", "");
    try {
      const { data, error } = await state.sb.rpc("kelola_ruangan_massal_simetri", { p_aksi: "clean_empty" });
      if (error) throw error;
      await Promise.allSettled([loadSummary(), loadRooms()]);
      render(false);
      toast("Ruangan dirapikan", (data && data.affected ? data.affected : 0) + " ruangan kosong dinonaktifkan.", "ok");
    } catch (err) {
      toast("Gagal", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  function openMergeRoomModal() {
    const opts = (state.rooms || []).map((r) => '<option value="' + esc(r.kode) + '">' + esc(r.kode + " · " + r.nama + " (" + r.total_aset + " aset)") + '</option>').join("");
    openModal(
      "Gabung / Pindah Ruangan Massal",
      "Seluruh aset di ruangan asal akan dipindahkan ke ruangan tujuan dan dicatat otomatis di histori lokasi.",
      '<form id="mergeRoomForm">' +
        '<div class="field"><label for="mrAsal">Dari Ruangan Asal</label><select id="mrAsal" class="control" required>' + opts + '</select></div>' +
        '<div class="field"><label for="mrTujuan">Ke Ruangan Tujuan</label><select id="mrTujuan" class="control" required>' + opts + '</select></div>' +
        '<div class="modal-foot"><button type="button" class="btn btn-soft" data-action="close-modal">Batal</button><button type="submit" class="btn btn-primary">Pindahkan &amp; Gabung</button></div>' +
      '</form>'
    );
  }

  async function handleMergeRoomSubmit(e) {
    e.preventDefault();
    const asal = $("mrAsal") ? $("mrAsal").value : "";
    const tujuan = $("mrTujuan") ? $("mrTujuan").value : "";
    if (!asal || !tujuan || asal === tujuan) return toast("Pilih ruangan berbeda", "", "warn");
    setLoading(true, "Memindahkan seluruh aset antar ruangan", "");
    try {
      const { data, error } = await state.sb.rpc("kelola_ruangan_massal_simetri", { p_aksi: "merge_room", p_kode_asal: asal, p_kode_tujuan: tujuan });
      if (error) throw error;
      closeModal();
      await Promise.allSettled([loadSummary(), loadRooms(), loadAuditLogs()]);
      render(false);
      toast("Ruangan digabung", (data && data.affected ? data.affected : 0) + " aset dipindah ke " + tujuan + ".", "ok");
    } catch (err) {
      toast("Gagal gabung ruangan", err.message, "danger");
    } finally {
      setLoading(false);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
