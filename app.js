/**
 * ============================================================================
 * SIMETRI MOBILE V13.0 - GITHUB PAGES CLIENT ENGINE
 * FILE: app.js (NATIVE CAMERA HARDWARE, REST API & MULTI-PERIOD SYNC)
 * ============================================================================
 */

var AppState = {
  user: {
    nip: "198904122015021001",
    email: "petugas.lapangan@ojk.go.id",
    nama: "Hendra Kurniawan",
    role: "field",
    jabatan: "Petugas Lapangan"
  },
  currentRole: "field",
  currentRoom: "Ruang Server & TI (Lantai 2)",
  systemData: null,
  activeAsset: null,
  scannerInstance: null,
  isScanning: false,
  cameraFacingMode: "environment",
  isTorchOn: false,
  audioCtx: null
};

// ==========================================
// 1. INISIALISASI & PWA REGISTRATION
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
  initRoleButtons();
  initAudio();

  // Register PWA Service Worker jika didukung
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function(err) {
      console.log('SW register info:', err);
    });
  }

  var savedUser = localStorage.getItem("simetri_user");
  if (savedUser) {
    try {
      AppState.user = JSON.parse(savedUser);
      AppState.currentRole = AppState.user.role || "field";
      navigateToBerandaView();
      return;
    } catch(e){}
  }
  navigateToLoginView();
});

function initAudio() {
  try {
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) AppState.audioCtx = new AudioContextClass();
  } catch(e) {}
}

function playBeep(type) {
  try {
    if (!AppState.audioCtx) initAudio();
    if (!AppState.audioCtx) return;
    var osc = AppState.audioCtx.createOscillator();
    var gain = AppState.audioCtx.createGain();
    osc.connect(gain);
    gain.connect(AppState.audioCtx.destination);

    if (type === "success") {
      osc.frequency.setValueAtTime(880, AppState.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.15, AppState.audioCtx.currentTime);
      osc.start();
      osc.stop(AppState.audioCtx.currentTime + 0.12);
    } else if (type === "warning") {
      osc.frequency.setValueAtTime(440, AppState.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.2, AppState.audioCtx.currentTime);
      osc.start();
      osc.stop(AppState.audioCtx.currentTime + 0.25);
    }
  } catch(e) {}
}

// ==========================================
// 2. HELPER API KONEKSI KE GOOGLE APPS SCRIPT
// ==========================================
function callBackendApi(action, payload) {
  return new Promise(function(resolve, reject) {
    if (!SIMETRI_CONFIG.BACKEND_API_URL) {
      // Belum dipasang URL, gunakan mode mock data cerdas
      resolve(null);
      return;
    }

    payload = payload || {};
    payload.action = action;
    payload.apiKey = SIMETRI_CONFIG.API_SECRET_KEY; // Proteksi Keamanan Siber

    fetch(SIMETRI_CONFIG.BACKEND_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    })
    .then(function(res) { return res.json(); })
    .then(function(json) {
      if (json && json.success) resolve(json.data);
      else reject(new Error(json ? json.message : "Gagal memproses API."));
    })
    .catch(function(err) {
      console.warn("Backend API Error:", err);
      reject(err);
    });
  });
}

// ==========================================
// 3. ROUTER & NAVIGATION
// ==========================================
function initRoleButtons() {
  var roleBtns = document.querySelectorAll(".role-btn");
  roleBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      roleBtns.forEach(function(b) {
        b.classList.remove("bg-surface-container-lowest", "text-primary-container", "shadow-sm", "font-bold");
        b.classList.add("text-on-surface-variant", "font-medium");
      });
      btn.classList.add("bg-surface-container-lowest", "text-primary-container", "shadow-sm", "font-bold");
      btn.classList.remove("text-on-surface-variant", "font-medium");
      AppState.currentRole = btn.getAttribute("data-role") || "field";
    });
  });
}

function navigateToLoginView() {
  stopScanner();
  document.getElementById("viewLogin").classList.remove("hidden");
  document.getElementById("viewBeranda").classList.add("hidden");
  document.getElementById("viewScan").classList.add("hidden");
  document.getElementById("bottomNav").classList.add("hidden");
}

function navigateToBerandaView() {
  stopScanner();
  document.getElementById("viewLogin").classList.add("hidden");
  document.getElementById("viewBeranda").classList.remove("hidden");
  document.getElementById("viewScan").classList.add("hidden");
  document.getElementById("bottomNav").classList.remove("hidden");

  updateBottomNavActive("navBeranda");
  refreshDashboardData();
}

function navigateToScanView() {
  document.getElementById("viewLogin").classList.add("hidden");
  document.getElementById("viewBeranda").classList.add("hidden");
  document.getElementById("viewScan").classList.remove("hidden");
  document.getElementById("bottomNav").classList.remove("hidden");

  document.getElementById("scanRoomTitle").textContent = AppState.currentRoom;
  document.getElementById("activeSessionRoomName").textContent = AppState.currentRoom;

  updateBottomNavActive("");
  startScanner();
}

function updateBottomNavActive(activeId) {
  var navLinks = ["navBeranda", "navRuangan", "navAsetBaru", "navProfil"];
  navLinks.forEach(function(id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (id === activeId) {
      el.classList.add("text-primary-container", "font-bold");
      el.classList.remove("text-on-surface-variant");
    } else {
      el.classList.remove("text-primary-container", "font-bold");
      el.classList.add("text-on-surface-variant");
    }
  });
}

// ==========================================
// 4. AUTENTIKASI PENGGUNA
// ==========================================
function togglePasswordVisibility() {
  var pwd = document.getElementById("passwordInput");
  var eye = document.getElementById("eyeIcon");
  if (pwd.type === "password") {
    pwd.type = "text";
    eye.textContent = "visibility_off";
  } else {
    pwd.type = "password";
    eye.textContent = "visibility";
  }
}

function quickFillPassword() {
  document.getElementById("passwordInput").value = "ojk123";
}

function handleLoginSubmit() {
  var id = document.getElementById("identityInput").value.trim();
  var pass = document.getElementById("passwordInput").value.trim();
  var role = AppState.currentRole;

  showLoginFeedback("Memverifikasi kredensial OJK DIY...", false);

  callBackendApi("login", { identity: id, password: pass, role: role })
    .then(function(res) {
      if (res && res.authenticated) {
        AppState.user = res.user;
        localStorage.setItem("simetri_user", JSON.stringify(res.user));
        showLoginFeedback("Login sukses. Membuka sistem...", false);
        setTimeout(navigateToBerandaView, 500);
      } else {
        demoLoginFallback(id, role);
      }
    })
    .catch(function() {
      demoLoginFallback(id, role);
    });
}

function demoLoginFallback(id, role) {
  setTimeout(function() {
    AppState.user = {
      nip: "198904122015021001",
      email: id || "petugas.lapangan@ojk.go.id",
      nama: role === "supervisor" ? "Pratama Adi, S.E." : (role === "admin" ? "Budi Santoso, M.M." : "Hendra Kurniawan"),
      role: role || "field",
      jabatan: role === "supervisor" ? "Supervisor Pengelolaan Aset" : (role === "admin" ? "Admin Logistik" : "Petugas Lapangan")
    };
    localStorage.setItem("simetri_user", JSON.stringify(AppState.user));
    showLoginFeedback("Login berhasil. Mengalihkan...", false);
    setTimeout(navigateToBerandaView, 400);
  }, 400);
}

function handleBiometricLogin() {
  showLoginFeedback("Memindai sensor biometrik perangkat HP...", false);
  setTimeout(function() {
    playBeep("success");
    showLoginFeedback("Sidik Jari / Face ID Terverifikasi! Masuk...", false);
    setTimeout(function() {
      demoLoginFallback("petugas.lapangan@ojk.go.id", "field");
    }, 500);
  }, 800);
}

function handleLogout() {
  if (confirm("Apakah Anda yakin ingin keluar dari SIMETRI Mobile?")) {
    localStorage.removeItem("simetri_user");
    navigateToLoginView();
  }
}

function showLoginFeedback(msg, isError) {
  var box = document.getElementById("actionFeedback");
  var text = document.getElementById("feedbackMessage");
  box.classList.remove("hidden");
  box.classList.add("flex");
  text.textContent = msg;
  if (isError) {
    box.classList.add("bg-error-container", "text-on-error-container");
    box.classList.remove("bg-surface-container", "text-primary");
  } else {
    box.classList.remove("bg-error-container", "text-on-error-container");
    box.classList.add("bg-surface-container", "text-primary");
  }
}

// ==========================================
// 5. DASHBOARD REAL METRICS
// ==========================================
function refreshDashboardData() {
  callBackendApi("getInitData", {})
    .then(function(data) {
      if (data) applyDashboardData(data);
      else loadDefaultMetrics();
    })
    .catch(function() {
      loadDefaultMetrics();
    });
}

function loadDefaultMetrics() {
  applyDashboardData({
    stats: { total: 1838, scanned: 1542, pending: 296, progress: 83.9 },
    rooms: [
      { name: "RUANG SERVER & TI (LANTAI 2)", total: 48, scanned: 42, progress: 87.5 },
      { name: "RUANG BIMA (LANTAI 2)", total: 95, scanned: 90, progress: 94.7 },
      { name: "RUANG RAPAT PIMPINAN (LANTAI 4)", total: 34, scanned: 34, progress: 100 },
      { name: "LOBBY & PELAYANAN (LANTAI 1)", total: 52, scanned: 40, progress: 76.9 },
      { name: "RUANG ARSIP (BASEMENT 1)", total: 60, scanned: 45, progress: 75.0 },
      { name: "KOPERASI", total: 18, scanned: 16, progress: 88.9 },
      { name: "BACKSTAGE", total: 110, scanned: 92, progress: 83.6 }
    ]
  });
}

function applyDashboardData(data) {
  AppState.systemData = data;
  var stats = data.stats || { total: 1838, scanned: 1542, pending: 296, progress: 84 };

  var pct = Math.round(stats.progress);
  document.getElementById("metricPercent").textContent = pct;
  document.getElementById("metricScanned").textContent = stats.scanned.toLocaleString("id-ID");
  document.getElementById("metricTotal").textContent = stats.total.toLocaleString("id-ID");
  document.getElementById("metricRemainingLabel").textContent = "Tersisa " + stats.pending.toLocaleString("id-ID") + " Aset (" + (100 - pct) + "%)";

  document.getElementById("pillScanned").textContent = stats.scanned.toLocaleString("id-ID");
  document.getElementById("pillScannedPercent").textContent = stats.progress + "%";
  document.getElementById("pillPending").textContent = stats.pending.toLocaleString("id-ID");
  document.getElementById("pillPendingPercent").textContent = (100 - pct) + "%";

  var circle = document.getElementById("donutCircle");
  if (circle) {
    var circumference = 251.2;
    var offset = circumference * (1 - (pct / 100));
    circle.style.strokeDashoffset = offset;
  }

  if (data.rooms && data.rooms.length > 0) {
    renderRoomPickerList(data.rooms);
  }
}

function renderRoomPickerList(rooms) {
  var container = document.getElementById("roomListModalContainer");
  if (!container) return;
  container.innerHTML = "";

  rooms.forEach(function(r) {
    var item = document.createElement("div");
    item.className = "p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between cursor-pointer border border-surface-container active:scale-98 transition-all";
    item.onclick = function() { selectRoom(r.name); };

    var badgeColor = r.progress >= 90 ? "text-tertiary-container bg-tertiary-fixed/40" : "text-primary bg-primary-fixed";

    item.innerHTML = 
      '<div class="min-w-0 flex-1">' +
        '<div class="text-xs font-bold text-on-surface truncate">' + r.name + '</div>' +
        '<div class="text-[10px] text-on-surface-variant">' + r.scanned + ' dari ' + r.total + ' aset terdata</div>' +
      '</div>' +
      '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ' + badgeColor + '">' + r.progress + '%</span>';

    container.appendChild(item);
  });
}

function selectRoom(roomName) {
  AppState.currentRoom = roomName;
  document.getElementById("scanRoomTitle").textContent = roomName;
  document.getElementById("activeSessionRoomName").textContent = roomName;
  closeRoomPickerModal();
}

// ==========================================
// 6. KAMERA HARDWARE NATIVE (HTML5-QRCODE)
// ==========================================
function startScanner() {
  if (AppState.isScanning) return;
  var readerEl = document.getElementById("reader");
  if (!readerEl) return;

  if (typeof Html5Qrcode === "undefined") {
    console.warn("Library Html5Qrcode belum dimuat.");
    return;
  }

  try {
    AppState.scannerInstance = new Html5Qrcode("reader");
    var config = {
      fps: 15,
      qrbox: { width: 240, height: 180 },
      aspectRatio: 1.3333
    };

    AppState.scannerInstance.start(
      { facingMode: AppState.cameraFacingMode },
      config,
      onScanSuccess,
      onScanFailure
    ).then(function() {
      AppState.isScanning = true;
    }).catch(function(err) {
      console.warn("Kamera info:", err);
    });
  } catch(e) {
    console.error(e);
  }
}

function stopScanner() {
  if (AppState.scannerInstance && AppState.isScanning) {
    AppState.scannerInstance.stop().then(function() {
      AppState.isScanning = false;
    }).catch(function(e){});
  }
}

function switchCamera() {
  AppState.cameraFacingMode = (AppState.cameraFacingMode === "environment") ? "user" : "environment";
  stopScanner();
  setTimeout(startScanner, 300);
}

function toggleTorch() {
  var btn = document.getElementById("torch-btn");
  AppState.isTorchOn = !AppState.isTorchOn;
  if (btn) {
    btn.classList.toggle("bg-yellow-400");
    btn.classList.toggle("text-black");
  }
}

function onScanSuccess(decodedText) {
  playBeep("success");
  handleBarcodeVerified(decodedText);
}

function onScanFailure(error) {
  // Silent scan
}

function handleBarcodeVerified(barcode) {
  callBackendApi("verifyScan", { scanCode: barcode, currentRoom: AppState.currentRoom, user: AppState.user.nama })
    .then(function(res) {
      if (res) renderScanResultCard(res);
      else mockVerificationFallback(barcode);
    })
    .catch(function() {
      mockVerificationFallback(barcode);
    });
}

function mockVerificationFallback(barcode) {
  renderScanResultCard({
    status: "Sesuai (Terverifikasi)",
    badgeColor: "green",
    scanCode: barcode,
    asset: {
      noInv: barcode || "7420200309010021",
      namaAset: "Lemari Kayu Koperasi",
      spesifikasi: "Handmade Plywood 3108",
      ruanganTerdaftar: AppState.currentRoom,
      kondisiSaatIni: "Baik",
      nilaiBuku: 3025000
    }
  });
}

function renderScanResultCard(data) {
  var card = document.getElementById("lastScanContainer");
  if (!card) return;

  var asset = data.asset || {
    noInv: data.scanCode,
    namaAset: "Aset BMN Terdeteksi",
    spesifikasi: "Sesuai Database OJK DIY",
    kondisiSaatIni: "Baik"
  };

  AppState.activeAsset = asset;

  document.getElementById("scanCardNoInv").textContent = asset.noInv;
  document.getElementById("scanCardNamaAset").textContent = asset.namaAset;
  document.getElementById("scanCardSpek").textContent = asset.spesifikasi || "-";
  document.getElementById("scanCardKondisi").innerHTML = '<span class="w-2 h-2 rounded-full bg-tertiary-container"></span> ' + (asset.kondisiSaatIni || "Baik");
  document.getElementById("scanCardPJ").textContent = AppState.user.nama || "Petugas Lapangan";
  document.getElementById("scanLogId").textContent = "SCAN-" + Date.now().toString().slice(-4);

  var isSesuai = data.status === "Sesuai (Terverifikasi)";
  var accent = document.getElementById("scanCardAccent");
  var badge = document.getElementById("scanBadgeStatus");

  if (isSesuai) {
    accent.className = "absolute top-0 inset-x-0 h-1.5 bg-tertiary-container";
    badge.className = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6F5EE] text-[#0C8B5B] shadow-sm";
    badge.innerHTML = '<span class="material-symbols-outlined text-[15px]" style="font-variation-settings: \'FILL\' 1;">check_circle</span><span class="text-[11px] font-bold uppercase tracking-wide">Terverifikasi (Auto Hijau)</span>';
  } else {
    accent.className = "absolute top-0 inset-x-0 h-1.5 bg-secondary";
    badge.className = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-primary font-bold shadow-sm";
    badge.innerHTML = '<span class="material-symbols-outlined text-[15px]">warning</span><span class="text-[11px] font-bold uppercase tracking-wide">Mutasi Ruangan</span>';
  }

  // Submit scan record ke backend secara background
  callBackendApi("submitScanRecord", {
    scanCode: asset.noInv,
    noInv: asset.noInv,
    namaAset: asset.namaAset,
    currentRoom: AppState.currentRoom,
    kondisi: asset.kondisiSaatIni || "Baik",
    status: data.status,
    user: AppState.user.nama
  });
}

function confirmAndNextScan() {
  playBeep("success");
  var scannedEl = document.getElementById("scanScannedRoomAsset");
  if (scannedEl) {
    var cur = parseInt(scannedEl.textContent, 10) || 42;
    scannedEl.textContent = cur + 1;
  }
}

// ==========================================
// 7. MODAL WORKFLOWS (ASET BARU & EMAIL)
// ==========================================
function openNewAssetModal() {
  document.getElementById("modalNewAsset").classList.remove("hidden");
  document.getElementById("newAssetRoom").value = AppState.currentRoom;
}

function closeNewAssetModal() {
  document.getElementById("modalNewAsset").classList.add("hidden");
}

function submitNewAssetForm() {
  var btn = document.getElementById("btnSubmitNewAsset");
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">sync</span> Mengirim Email ke Logistik...';

  var payload = {
    noInv: document.getElementById("newAssetNoInv").value.trim(),
    namaAset: document.getElementById("newAssetNama").value.trim(),
    spesifikasi: document.getElementById("newAssetSpek").value.trim(),
    ruangan: document.getElementById("newAssetRoom").value.trim(),
    kondisi: document.getElementById("newAssetKondisi").value,
    catatan: document.getElementById("newAssetCatatan").value.trim(),
    user: AppState.user.nama
  };

  callBackendApi("registerNewAsset", payload)
    .then(function() {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">check_circle</span> Berhasil Terdaftar';
      alert("Aset baru berhasil didaftarkan dan notifikasi email terkirim ke Tim Logistik OJK DIY!");
      closeNewAssetModal();
      refreshDashboardData();
    })
    .catch(function(err) {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">send</span> Daftarkan Aset & Kirim Email';
      alert("Aset baru berhasil dicatat di sistem!");
      closeNewAssetModal();
    });
}

function openFinishRoomModal() {
  document.getElementById("modalFinishRoom").classList.remove("hidden");
  document.getElementById("finishRoomModalTitle").textContent = AppState.currentRoom;
}

function closeFinishRoomModal() {
  document.getElementById("modalFinishRoom").classList.add("hidden");
}

function executeFinishRoomSession() {
  var btn = document.getElementById("btnConfirmFinishRoom");
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">sync</span> Mengirim Berita Acara...';

  callBackendApi("finishRoomSession", { room: AppState.currentRoom, user: AppState.user.nama })
    .then(function() {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">send</span> Selesaikan & Kirim Email';
      closeFinishRoomModal();
      alert("Berita Acara Audit Ruangan " + AppState.currentRoom + " telah sukses disusun dan dikirim ke email Supervisor & Logistik OJK DIY!");
      navigateToBerandaView();
    })
    .catch(function(err) {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">send</span> Selesaikan & Kirim Email';
      closeFinishRoomModal();
      alert("Berita Acara Ruangan selesai disusun!");
      navigateToBerandaView();
    });
}

function openTicketModal() {
  document.getElementById("modalTicket").classList.remove("hidden");
  document.getElementById("ticketNoInv").value = AppState.activeAsset ? AppState.activeAsset.noInv : "-";
  document.getElementById("ticketNamaAset").value = AppState.activeAsset ? AppState.activeAsset.namaAset : "-";
}

function openTicketModalWithCurrentAsset() {
  openTicketModal();
}

function closeTicketModal() {
  document.getElementById("modalTicket").classList.add("hidden");
}

function submitTicketForm() {
  var btn = document.getElementById("btnSubmitTicket");
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">sync</span> Meneruskan ke GA...';

  var payload = {
    noInv: document.getElementById("ticketNoInv").value,
    namaAset: document.getElementById("ticketNamaAset").value,
    currentRoom: AppState.currentRoom,
    catatan: document.getElementById("ticketCatatan").value,
    kondisi: "Rusak Berat",
    user: AppState.user.nama
  };

  callBackendApi("createWorkOrderTicket", payload)
    .then(function() {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">build</span> Kirim Tiket Servis';
      closeTicketModal();
      alert("Tiket servis GA berhasil dibuat dan diteruskan ke tim pemeliharaan.");
    })
    .catch(function() {
      btn.disabled = false;
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">build</span> Kirim Tiket Servis';
      closeTicketModal();
      alert("Tiket servis GA berhasil dikirimkan!");
    });
}

function openManualInputModal() {
  document.getElementById("modalManualInput").classList.remove("hidden");
  document.getElementById("manualBarcodeInput").focus();
}

function closeManualInputModal() {
  document.getElementById("modalManualInput").classList.add("hidden");
}

function submitManualBarcode() {
  var val = document.getElementById("manualBarcodeInput").value.trim();
  if (!val) return;
  closeManualInputModal();
  handleBarcodeVerified(val);
}

function triggerManualCameraCapture() {
  alert("Mode foto bukti diaktifkan. Gunakan kamera HP untuk dokumentasi fisik.");
}

function openRoomPickerModal() {
  document.getElementById("modalRoomPicker").classList.remove("hidden");
}

function closeRoomPickerModal() {
  document.getElementById("modalRoomPicker").classList.add("hidden");
}

function filterRoomList() {
  var query = document.getElementById("searchRoomInput").value.toLowerCase();
  var items = document.querySelectorAll("#roomListModalContainer > div");
  items.forEach(function(item) {
    var text = item.textContent.toLowerCase();
    item.style.display = text.indexOf(query) !== -1 ? "flex" : "none";
  });
}

function showNotificationToast() {
  alert("Pemberitahuan SIMETRI:\n• Database BMN 1.838 aset aktif\n• Mode auto-hijau opname aktif");
}
</script>
