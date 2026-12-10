/**
 * Aplikasi Latihan Soal Metodologi Penelitian (Metopen)
 * Vanilla JavaScript — Multi-Paket Dinamis, Auto-Save per Paket, Acak Soal & Opsi
 */

(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D", "E"];
  const THEME_STORAGE_KEY = "metopen_quiz_cosmos_theme";
  const ACTIVE_PACKAGE_KEY = "metopen_quiz_active_paket";
  const STATE_KEY_PREFIX = "metopen_quiz_state_";

  // Pastikan objek daftarPaket tersedia dari soal.js
  if (typeof daftarPaket === "undefined" || !daftarPaket || Object.keys(daftarPaket).length === 0) {
    console.error("Objek daftarPaket tidak ditemukan. Pastikan file soal.js ikut ter-upload sejajar dengan index.html.");
    const qb = document.getElementById("questionBody");
    if (qb) {
      qb.innerHTML = "<p><strong>Data soal belum termuat:</strong> Pastikan file <code>soal.js</code> berada satu folder yang sama dengan <code>index.html</code> di repository GitHub Anda.</p>";
    }
    return;
  }

  // Referensi Elemen DOM
  const dom = {
    html: document.documentElement,
    viewportMeta: document.getElementById("viewportMeta"),
    auroraBackdrop: document.getElementById("auroraBackdrop"),
    cosmosCanvas: document.getElementById("cosmosCanvas"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeToggleLabel: document.getElementById("themeToggleLabel"),

    // Mobile Mode Daftar Soal (2-Kolom) <-> Mode Fokus Soal (1-Kolom)
    zoomStage: document.getElementById("zoomStage"),
    questionCard: document.getElementById("questionCard"),
    mobilePaketLabel: document.getElementById("mobilePaketLabel"),
    mobileProgressText: document.getElementById("mobileProgressText"),
    openDrawerBtn: document.getElementById("openDrawerBtn"),
    floatingDrawerBtn: document.getElementById("floatingDrawerBtn"),
    floatingBtnIcon: document.getElementById("floatingBtnIcon"),
    floatingBtnText: document.getElementById("floatingBtnText"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    sidebarDrawer: document.getElementById("sidebarDrawer"),

    // Area Soal & Penampil PDF
    topicBadge: document.getElementById("topicBadge"),
    shuffleActiveBadge: document.getElementById("shuffleActiveBadge"),
    examFinishedBadge: document.getElementById("examFinishedBadge"),
    questionCounter: document.getElementById("questionCounter"),
    questionBody: document.getElementById("questionBody"),
    pdfViewerWrap: document.getElementById("pdfViewerWrap"),
    pdfDocTitle: document.getElementById("pdfDocTitle"),
    pdfPageStatus: document.getElementById("pdfPageStatus"),
    pdfOpenNewTabBtn: document.getElementById("pdfOpenNewTabBtn"),
    pdfDownloadBtn: document.getElementById("pdfDownloadBtn"),
    pdfNativeFrame: document.getElementById("pdfNativeFrame"),
    pdfMobileContainer: document.getElementById("pdfMobileContainer"),
    pdfLoadingBanner: document.getElementById("pdfLoadingBanner"),
    pdfPagesCanvasList: document.getElementById("pdfPagesCanvasList"),
    optionsHint: document.getElementById("optionsHint"),
    optionsList: document.getElementById("optionsList"),

    // Pembahasan
    explanationBox: document.getElementById("explanationBox"),
    userAnswerVerdict: document.getElementById("userAnswerVerdict"),
    correctKeyBanner: document.getElementById("correctKeyBanner"),
    whyCorrectHeading: document.getElementById("whyCorrectHeading"),
    whyCorrectText: document.getElementById("whyCorrectText"),
    whyWrongList: document.getElementById("whyWrongList"),

    // Tombol Aksi Bawah Kartu
    cardActions: document.getElementById("cardActions"),
    prevBtn: document.getElementById("prevBtn"),
    doubtBtn: document.getElementById("doubtBtn"),
    revealBtn: document.getElementById("revealBtn"),
    revealBtnText: document.getElementById("revealBtnText"),
    nextBtn: document.getElementById("nextBtn"),

    // Sidebar Kontrol
    packageSelector: document.getElementById("packageSelector"),
    packageDescription: document.getElementById("packageDescription"),
    progressSection: document.getElementById("progressSection"),
    progressText: document.getElementById("progressText"),
    progressBarTrack: document.getElementById("progressBarTrack"),
    progressBarFill: document.getElementById("progressBarFill"),
    controlsSection: document.getElementById("controlsSection"),
    autoKeyToggle: document.getElementById("autoKeyToggle"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    shuffleBtnText: document.getElementById("shuffleBtnText"),
    restoreOrderBtn: document.getElementById("restoreOrderBtn"),
    gridHeading: document.getElementById("gridHeading"),
    questionGrid: document.getElementById("questionGrid"),
    quizLegend: document.getElementById("quizLegend"),
    materiLegend: document.getElementById("materiLegend"),
    sidebarFooter: document.getElementById("sidebarFooter"),
    finishBtn: document.getElementById("finishBtn"),
    resetSidebarBtn: document.getElementById("resetSidebarBtn"),

    // Modal Hasil Rekap
    resultModal: document.getElementById("resultModal"),
    modalPackageTag: document.getElementById("modalPackageTag"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    finalScoreValue: document.getElementById("finalScoreValue"),
    finalScoreSummary: document.getElementById("finalScoreSummary"),
    recapCorrect: document.getElementById("recapCorrect"),
    recapWrong: document.getElementById("recapWrong"),
    recapEmpty: document.getElementById("recapEmpty"),
    recapDoubt: document.getElementById("recapDoubt"),
    reviewAnswersBtn: document.getElementById("reviewAnswersBtn"),
    resetModalBtn: document.getElementById("resetModalBtn"),

    // Modal Konfirmasi
    confirmModal: document.getElementById("confirmModal"),
    confirmModalTitle: document.getElementById("confirmModalTitle"),
    confirmModalDesc: document.getElementById("confirmModalDesc"),
    confirmCancelBtn: document.getElementById("confirmCancelBtn"),
    confirmOkBtn: document.getElementById("confirmOkBtn")
  };

  let activePaketId = getInitialPackageId();
  let state = loadPackageState(activePaketId);
  let pendingConfirmCallback = null;

  /* ==========================================================================
     Utilitas Penyimpanan & Pengacakan (Fisher-Yates)
     ========================================================================== */

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      // Abaikan jika private browsing membatasi kuota
    }
  }

  function fisherYatesShuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getInitialPackageId() {
    const saved = safeStorageGet(ACTIVE_PACKAGE_KEY);
    if (saved && daftarPaket[saved]) {
      return saved;
    }
    return Object.keys(daftarPaket)[0];
  }

  function createDefaultState(paketId, shouldShuffle = false, preserveAutoKey = false) {
    const soalList = daftarPaket[paketId].soal;
    const baseOrder = soalList.map((_, idx) => idx);
    const questionOrder = shouldShuffle ? fisherYatesShuffle(baseOrder) : baseOrder;

    const optionOrders = {};
    soalList.forEach((item) => {
      const baseOpt = item.opsi.map((_, oIdx) => oIdx);
      optionOrders[item.id] = shouldShuffle ? fisherYatesShuffle(baseOpt) : baseOpt;
    });

    return {
      currentIndex: 0,
      autoKey: Boolean(preserveAutoKey),
      isShuffled: Boolean(shouldShuffle),
      isFinished: false,
      questionOrder: questionOrder,
      optionOrders: optionOrders,
      answers: {},   // { [soalId]: origOptIndex }
      doubts: {},    // { [soalId]: true/false }
      strikes: {},   // { [soalId]: [origOptIndex, ...] }
      revealed: {}   // { [soalId]: true/false }
    };
  }

  function loadPackageState(paketId) {
    const soalList = daftarPaket[paketId].soal;
    const raw = safeStorageGet(STATE_KEY_PREFIX + paketId);
    if (!raw) {
      return createDefaultState(paketId, false, false);
    }

    try {
      const parsed = JSON.parse(raw);
      const fallback = createDefaultState(paketId, false, Boolean(parsed.autoKey));

      // Validasi kesesuaian panjang dan indeks soal (antisipasi jika user menambah soal di data/soal.js)
      const validOrder =
        Array.isArray(parsed.questionOrder) &&
        parsed.questionOrder.length === soalList.length &&
        parsed.questionOrder.every((idx) => Number.isInteger(idx) && idx >= 0 && idx < soalList.length);

      const optionOrders = {};
      soalList.forEach((item) => {
        const savedOpt = parsed.optionOrders && parsed.optionOrders[item.id];
        if (
          Array.isArray(savedOpt) &&
          savedOpt.length === item.opsi.length &&
          savedOpt.every((oIdx) => Number.isInteger(oIdx) && oIdx >= 0 && oIdx < item.opsi.length)
        ) {
          optionOrders[item.id] = savedOpt;
        } else {
          optionOrders[item.id] = item.opsi.map((_, oIdx) => oIdx);
        }
      });

      const maxIdx = Math.max(0, soalList.length - 1);
      const currentIndex = Number.isInteger(parsed.currentIndex)
        ? Math.min(Math.max(0, parsed.currentIndex), maxIdx)
        : 0;

      return {
        currentIndex: currentIndex,
        autoKey: Boolean(parsed.autoKey),
        isShuffled: validOrder ? Boolean(parsed.isShuffled) : false,
        isFinished: Boolean(parsed.isFinished),
        questionOrder: validOrder ? parsed.questionOrder : fallback.questionOrder,
        optionOrders: optionOrders,
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        doubts: parsed.doubts && typeof parsed.doubts === "object" ? parsed.doubts : {},
        strikes: parsed.strikes && typeof parsed.strikes === "object" ? parsed.strikes : {},
        revealed: parsed.revealed && typeof parsed.revealed === "object" ? parsed.revealed : {}
      };
    } catch (_) {
      return createDefaultState(paketId, false, false);
    }
  }

  function saveState() {
    safeStorageSet(ACTIVE_PACKAGE_KEY, activePaketId);
    safeStorageSet(STATE_KEY_PREFIX + activePaketId, JSON.stringify(state));
  }

  /* ==========================================================================
     Tema Astronomy & Aurora Borealis Spektakuler (Auto-Active Dark & White Mode)
     ========================================================================== */

  let stars = [];
  let beaconStars = [];
  let constellationLinks = [];
  let meteors = [];
  let auroraTime = 0;
  let pauseSkyUntil = 0;

  function applyTheme(theme) {
    const validTheme = theme === "cosmos-light" ? "cosmos-light" : "cosmos-dark";
    dom.html.setAttribute("data-theme", validTheme);
    dom.themeToggleLabel.textContent = validTheme === "cosmos-dark" ? "White Mode" : "Dark Mode";
    safeStorageSet(THEME_STORAGE_KEY, validTheme);
  }

  function initTheme() {
    const savedTheme = safeStorageGet(THEME_STORAGE_KEY) || "cosmos-dark";
    applyTheme(savedTheme);

    dom.themeToggleBtn.addEventListener("click", () => {
      const current = dom.html.getAttribute("data-theme");
      applyTheme(current === "cosmos-dark" ? "cosmos-light" : "cosmos-dark");
    });
  }

  function initAstronomySky() {
    const canvas = dom.cosmosCanvas;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createStarfield() {
      const isMobileScreen = window.innerWidth < 768;
      const area = window.innerWidth * window.innerHeight;
      const count = isMobileScreen
        ? Math.min(95, Math.max(55, Math.floor(area / 8500)))
        : Math.min(220, Math.max(110, Math.floor(area / 7800)));
      const hues = [
        { dark: "255, 255, 255", light: "67, 56, 202" },   // Pure Starlight / Deep Indigo
        { dark: "103, 232, 249", light: "2, 132, 199" },   // Cyan Giant
        { dark: "52, 211, 153",  light: "5, 150, 105" },   // Aurora Emerald Star
        { dark: "196, 181, 253", light: "124, 58, 237" },  // Violet Nebula Star
        { dark: "253, 224, 71",  light: "217, 119, 6" },   // Solar Gold Star
        { dark: "249, 168, 212", light: "219, 39, 119" }   // Rosette Supergiant
      ];

      stars = [];
      beaconStars = [];

      for (let idx = 0; idx < count; idx++) {
        const isBeacon = idx % 9 === 0;
        const isMid = !isBeacon && idx % 3 === 0;
        const star = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: isBeacon
            ? Math.random() * 1.6 + 2.0
            : isMid
              ? Math.random() * 1.0 + 1.0
              : Math.random() * 0.8 + 0.45,
          isBeacon: isBeacon,
          twinkleSpeed: isBeacon ? Math.random() * 0.035 + 0.018 : Math.random() * 0.028 + 0.01,
          driftX: (Math.random() - 0.5) * 0.08,
          driftY: (Math.random() - 0.5) * 0.05,
          phase: Math.random() * Math.PI * 2,
          palette: hues[idx % hues.length]
        };
        stars.push(star);
        if (isBeacon) beaconStars.push(star);
      }

      // Bangun jaringan garis rasi bintang halus antar bintang utama terdekat
      constellationLinks = [];
      const maxDist = Math.min(220, Math.max(135, window.innerWidth * 0.14));
      for (let i = 0; i < beaconStars.length; i++) {
        let connections = 0;
        for (let j = i + 1; j < beaconStars.length; j++) {
          if (connections >= 2) break;
          const dx = beaconStars[i].x - beaconStars[j].x;
          const dy = beaconStars[i].y - beaconStars[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist && dist > 45) {
            constellationLinks.push([beaconStars[i], beaconStars[j]]);
            connections++;
          }
        }
      }
    }

    function spawnMeteor() {
      const fromRight = Math.random() > 0.25;
      meteors.push({
        x: fromRight
          ? Math.random() * canvas.width * 0.8 + canvas.width * 0.2
          : Math.random() * canvas.width * 0.6,
        y: Math.random() * canvas.height * 0.42 + 10,
        vx: fromRight ? -(Math.random() * 7 + 6.5) : Math.random() * 7 + 6.5,
        vy: Math.random() * 3.6 + 2.6,
        len: Math.random() * 115 + 85,
        life: 0,
        maxLife: Math.floor(Math.random() * 24 + 42)
      });
    }

    function drawSpectacularAurora(isDark) {
      // 3 Sabuk Tirai Sinar Vertikal Aurora Borealis Berlapis (Multi-Harmonic Ray Curtains)
      const ribbons = isDark
        ? [
            {
              yRatio: 0.22,
              heightRatio: 0.42,
              amp: 48,
              freq: 0.0028,
              speed: 0.95,
              rayFreq: 0.045,
              alphaScale: 0.28,
              topColor: "168, 85, 247",    // Ungu Korona
              midColor: "0, 245, 212",     // Sian-Zamrud Elektrik
              botColor: "0, 255, 140"      // Hijau Neon Bawah
            },
            {
              yRatio: 0.34,
              heightRatio: 0.38,
              amp: 56,
              freq: 0.0022,
              speed: -0.75,
              rayFreq: 0.038,
              alphaScale: 0.22,
              topColor: "236, 72, 153",    // Magenta Kosmik
              midColor: "56, 189, 248",    // Biru Sian Arktik
              botColor: "52, 211, 153"     // Mint Aurora
            },
            {
              yRatio: 0.14,
              heightRatio: 0.32,
              amp: 36,
              freq: 0.0036,
              speed: 0.6,
              rayFreq: 0.052,
              alphaScale: 0.19,
              topColor: "129, 140, 248",
              midColor: "192, 132, 252",
              botColor: "34, 211, 238"
            }
          ]
        : [
            {
              yRatio: 0.20,
              heightRatio: 0.40,
              amp: 46,
              freq: 0.0028,
              speed: 0.95,
              rayFreq: 0.045,
              alphaScale: 0.24,
              topColor: "139, 92, 246",
              midColor: "6, 182, 212",
              botColor: "16, 185, 129"
            },
            {
              yRatio: 0.33,
              heightRatio: 0.36,
              amp: 52,
              freq: 0.0022,
              speed: -0.75,
              rayFreq: 0.038,
              alphaScale: 0.20,
              topColor: "236, 72, 153",
              midColor: "59, 130, 246",
              botColor: "20, 184, 166"
            },
            {
              yRatio: 0.13,
              heightRatio: 0.30,
              amp: 34,
              freq: 0.0036,
              speed: 0.6,
              rayFreq: 0.052,
              alphaScale: 0.17,
              topColor: "99, 102, 241",
              midColor: "168, 85, 247",
              botColor: "14, 165, 233"
            }
          ];

      const prevComp = ctx.globalCompositeOperation;
      if (isDark) {
        ctx.globalCompositeOperation = "lighter";
      }

      const stripDivisor = window.innerWidth < 768 ? 26 : 46;
      const step = Math.max(18, Math.floor(canvas.width / stripDivisor));
      for (let r = 0; r < ribbons.length; r++) {
        const rb = ribbons[r];
        const curtainH = Math.max(180, canvas.height * rb.heightRatio);

        for (let x = 0; x <= canvas.width; x += step) {
          const fold =
            Math.sin(x * rb.freq + auroraTime * rb.speed) * rb.amp +
            Math.cos(x * rb.freq * 2.1 - auroraTime * rb.speed * 0.7) * (rb.amp * 0.45) +
            Math.sin(x * rb.freq * 0.5 + auroraTime * 0.4) * (rb.amp * 0.3);

          // Pilar sinar magnetik vertikal (ray striations)
          const rayPulse =
            0.42 +
            0.58 *
              Math.pow(
                (Math.sin(x * rb.rayFreq + auroraTime * (1.8 + r * 0.5)) +
                  Math.cos(x * rb.rayFreq * 0.63 - auroraTime * 1.3) +
                  2) *
                  0.25,
                1.4
              );

          const alpha = rb.alphaScale * rayPulse;
          const topY = canvas.height * rb.yRatio + fold - curtainH * 0.45;

          const grad = ctx.createLinearGradient(x, topY, x, topY + curtainH);
          grad.addColorStop(0, `rgba(${rb.topColor}, 0)`);
          grad.addColorStop(0.28, `rgba(${rb.topColor}, ${(alpha * 0.72).toFixed(3)})`);
          grad.addColorStop(0.62, `rgba(${rb.midColor}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.86, `rgba(${rb.botColor}, ${(alpha * 1.15).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rb.botColor}, 0)`);

          ctx.fillStyle = grad;
          ctx.fillRect(x, topY, step + 2, curtainH);
        }
      }

      ctx.globalCompositeOperation = prevComp;
    }

    function drawConstellations(isDark) {
      if (constellationLinks.length === 0) return;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < constellationLinks.length; i++) {
        const [a, b] = constellationLinks[i];
        const pulse = 0.5 + 0.5 * Math.sin(auroraTime * 0.9 + i);
        ctx.strokeStyle = isDark
          ? `rgba(125, 211, 252, ${(0.09 + 0.09 * pulse).toFixed(3)})`
          : `rgba(99, 102, 241, ${(0.08 + 0.07 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    function drawStars(isDark) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.twinkleSpeed;
        s.x += s.driftX;
        s.y += s.driftY;

        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        const twinkle = 0.25 + 0.75 * Math.pow((Math.sin(s.phase) + 1) * 0.5, 1.3);
        const rgb = isDark ? s.palette.dark : s.palette.light;
        const alpha = isDark ? twinkle * 0.96 : twinkle * 0.62;

        // Halo lembut untuk bintang terang (Beacon)
        if (s.isBeacon) {
          const haloR = s.r * 4.2;
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, haloR);
          halo.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.55).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(s.x, s.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Inti bintang
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.85 + 0.25 * twinkle), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Kilau silang 8-arah (telescopic starburst flare) pada bintang utama
        if (s.isBeacon && twinkle > 0.42) {
          const armMain = s.r * (3.8 + 2.4 * twinkle);
          const armDiag = armMain * 0.55;

          ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(s.x - armMain, s.y);
          ctx.lineTo(s.x + armMain, s.y);
          ctx.moveTo(s.x, s.y - armMain);
          ctx.lineTo(s.x, s.y + armMain);
          ctx.stroke();

          ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(s.x - armDiag, s.y - armDiag);
          ctx.lineTo(s.x + armDiag, s.y + armDiag);
          ctx.moveTo(s.x - armDiag, s.y + armDiag);
          ctx.lineTo(s.x + armDiag, s.y - armDiag);
          ctx.stroke();
        }
      }
    }

    function drawMeteors(isDark) {
      if (meteors.length < 3 && Math.random() < 0.022) {
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life++;
        m.x += m.vx;
        m.y += m.vy;

        const progress = m.life / m.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / norm) * m.len;
        const tailY = m.y - (m.vy / norm) * m.len;

        const mGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        if (isDark) {
          mGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`);
          mGrad.addColorStop(0.25, `rgba(0, 255, 179, ${(0.75 * fade).toFixed(3)})`);
          mGrad.addColorStop(0.6, `rgba(56, 189, 248, ${(0.42 * fade).toFixed(3)})`);
          mGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
        } else {
          mGrad.addColorStop(0, `rgba(79, 70, 229, ${(0.82 * fade).toFixed(3)})`);
          mGrad.addColorStop(0.3, `rgba(14, 165, 233, ${(0.58 * fade).toFixed(3)})`);
          mGrad.addColorStop(0.65, `rgba(16, 185, 129, ${(0.35 * fade).toFixed(3)})`);
          mGrad.addColorStop(1, "rgba(139, 92, 246, 0)");
        }

        ctx.strokeStyle = mGrad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Kepala meteor berpendar
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`
          : `rgba(79, 70, 229, ${(0.85 * fade).toFixed(3)})`;
        ctx.fill();

        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
        }
      }
    }

    function drawFrame(now) {
      if (now && now < pauseSkyUntil) {
        window.requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = dom.html.getAttribute("data-theme") !== "cosmos-light";
      auroraTime += 0.022;

      drawSpectacularAurora(isDark);
      drawConstellations(isDark);
      drawStars(isDark);
      drawMeteors(isDark);

      window.requestAnimationFrame(drawFrame);
    }

    resizeCanvas();
    createStarfield();
    spawnMeteor();
    drawFrame();

    window.addEventListener("resize", () => {
      resizeCanvas();
      createStarfield();
    });
  }

  /* ==========================================================================
     Helper Data Soal Aktif
     ========================================================================== */

  function isPdfPackage(paket) {
    return Boolean(paket && paket.jenis === "pdf");
  }

  function getActivePackage() {
    return daftarPaket[activePaketId];
  }

  function getCurrentQuestion() {
    const paket = getActivePackage();
    if (isPdfPackage(paket)) return null;
    const origIdx = state.questionOrder[state.currentIndex] ?? 0;
    return paket.soal[origIdx];
  }

  function hasAnyUserProgress() {
    return (
      Object.keys(state.answers).length > 0 ||
      Object.values(state.doubts).some(Boolean) ||
      state.isFinished
    );
  }

  function isQuestionRevealed(soalId) {
    return Boolean(state.autoKey || state.revealed[soalId] || state.isFinished);
  }

  /* ==========================================================================
     Render Antarmuka
     ========================================================================== */

  function renderPackageSelector() {
    const keys = Object.keys(daftarPaket);
    const existingButtons = dom.packageSelector.querySelectorAll(".package-btn");

    if (existingButtons.length === keys.length) {
      // Update tombol yang sudah ada di tempat agar tidak ada kedipan DOM saat ganti paket
      keys.forEach((paketKey, idx) => {
        const btn = existingButtons[idx];
        const isActive = paketKey === activePaketId;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    } else {
      dom.packageSelector.innerHTML = "";
      keys.forEach((paketKey) => {
        const paketObj = daftarPaket[paketKey];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.className = "package-btn" + (paketKey === activePaketId ? " is-active" : "");
        btn.setAttribute("aria-selected", paketKey === activePaketId ? "true" : "false");
        btn.textContent = paketObj.nama || paketKey;

        btn.addEventListener("click", () => {
          if (paketKey === activePaketId) return;
          pauseSkyUntil = performance.now() + 220;
          activePaketId = paketKey;
          activePdfPage = 1;
          pdfRenderedNumPages = 0;
          state = loadPackageState(activePaketId);
          saveState();
          renderAll();
        });

        dom.packageSelector.appendChild(btn);
      });
    }

    const activePaket = getActivePackage();
    dom.packageDescription.textContent = activePaket.deskripsi || `${activePaket.soal.length} soal latihan pilihan ganda.`;
    dom.mobilePaketLabel.textContent = activePaket.nama || activePaketId;
  }

  function renderProgressAndControls() {
    const paket = getActivePackage();

    if (isPdfPackage(paket)) {
      const totalHalaman = pdfRenderedNumPages || paket.jumlahHalaman || 20;
      dom.progressSection.hidden = true;
      dom.controlsSection.hidden = true;
      dom.sidebarFooter.hidden = true;
      dom.quizLegend.hidden = true;
      dom.materiLegend.hidden = true;
      dom.gridHeading.textContent = "Daftar Isi Modul PDF";
      dom.shuffleActiveBadge.hidden = true;
      dom.examFinishedBadge.hidden = true;
      dom.mobileProgressText.textContent = `Modul PDF · ${totalHalaman} Hal`;
      return;
    }

    dom.progressSection.hidden = false;
    dom.controlsSection.hidden = false;
    dom.sidebarFooter.hidden = false;
    dom.quizLegend.hidden = false;
    dom.materiLegend.hidden = true;
    dom.gridHeading.textContent = "Daftar Nomor Soal";

    const total = paket.soal.length;
    const answeredCount = paket.soal.reduce((acc, s) => {
      return acc + (state.answers[s.id] !== undefined ? 1 : 0);
    }, 0);

    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
    const text = `${answeredCount} / ${total} dijawab`;

    dom.progressText.textContent = text;
    dom.mobileProgressText.textContent = text;
    dom.progressBarFill.style.width = `${pct}%`;
    dom.progressBarTrack.setAttribute("aria-valuenow", String(pct));

    // Sinkronisasi toggle Kunci Otomatis
    dom.autoKeyToggle.checked = Boolean(state.autoKey);

    // Sinkronisasi status Acak Soal
    dom.shuffleActiveBadge.hidden = !state.isShuffled;
    dom.examFinishedBadge.hidden = !state.isFinished;
    dom.restoreOrderBtn.hidden = !state.isShuffled;

    if (state.isShuffled) {
      dom.shuffleBtn.classList.add("is-shuffled");
      dom.shuffleBtnText.textContent = "Acak Ulang Soal";
    } else {
      dom.shuffleBtn.classList.remove("is-shuffled");
      dom.shuffleBtnText.textContent = "Acak Soal & Opsi";
    }
  }

  function renderQuestionGrid() {
    const paket = getActivePackage();
    dom.questionGrid.innerHTML = "";

    if (isPdfPackage(paket)) {
      dom.questionGrid.classList.add("is-materi-toc");
      const tocItems = Array.isArray(paket.daftarIsi) ? paket.daftarIsi : [];
      tocItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "materi-toc-btn" + (activePdfPage === item.halaman ? " is-current" : "");

        const numSpan = document.createElement("span");
        numSpan.className = "materi-toc-num";
        numSpan.textContent = `H.${item.halaman}`;

        const titleSpan = document.createElement("span");
        titleSpan.className = "materi-toc-title";
        titleSpan.textContent = item.judul;

        btn.appendChild(numSpan);
        btn.appendChild(titleSpan);
        btn.addEventListener("click", () => {
          jumpToPdfPage(item.halaman);
        });
        dom.questionGrid.appendChild(btn);
      });
      return;
    }

    dom.questionGrid.classList.remove("is-materi-toc");

    state.questionOrder.forEach((origQIdx, displayIdx) => {
      const soal = paket.soal[origQIdx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-num-btn";
      btn.textContent = String(displayIdx + 1);

      const userAns = state.answers[soal.id];
      const hasAnswer = userAns !== undefined;
      const isDoubt = Boolean(state.doubts[soal.id]);
      const keyOpen = isQuestionRevealed(soal.id);

      // Penentuan warna indikator konsisten
      let statusLabel = "Belum dijawab";
      if (keyOpen && hasAnswer) {
        if (userAns === soal.kunci) {
          btn.classList.add("state-correct");
          statusLabel = "Benar";
        } else {
          btn.classList.add("state-wrong");
          statusLabel = "Salah";
        }
      } else if (isDoubt) {
        btn.classList.add("state-doubt");
        statusLabel = "Ragu-ragu";
      } else if (hasAnswer) {
        btn.classList.add("state-answered");
        statusLabel = "Dijawab";
      }

      if (displayIdx === state.currentIndex) {
        btn.classList.add("is-current");
        btn.setAttribute("aria-current", "step");
      }

      btn.setAttribute("aria-label", `Soal ${displayIdx + 1}: ${statusLabel}`);
      btn.addEventListener("click", () => {
        state.currentIndex = displayIdx;
        saveState();
        renderQuestionArea();
        renderQuestionGrid();
      });

      dom.questionGrid.appendChild(btn);
    });
  }

  function getStrikeIconSvg(isStruck) {
    if (isStruck) {
      // Ikon mata dicoret aktif / undo coretan
      return `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
          <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      </svg>
    `;
  }

  /* ==========================================================================
     Penampil PDF Inline Ter-Cache (PDF.js Canvas Tanpa Kedip Hitam + Fallback Offline)
     ========================================================================== */
  let activePdfPage = 1;
  let activePdfFile = "";
  let pdfRenderedNumPages = 0;
  let pdfJsScriptPromise = null;
  const pdfSlotsCache = {}; // { [filePdf]: { slotEl, numPages, status } }

  function ensurePdfJsLoaded() {
    if (window.pdfjsLib) {
      return Promise.resolve(window.pdfjsLib);
    }
    if (pdfJsScriptPromise) {
      return pdfJsScriptPromise;
    }

    pdfJsScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          resolve(window.pdfjsLib);
        } else {
          reject(new Error("pdfjsLib gagal dimuat"));
        }
      };
      script.onerror = () => reject(new Error("Gagal memuat PDF.js dari CDN"));
      document.head.appendChild(script);
    });

    return pdfJsScriptPromise;
  }

  function showOnlyPdfSlot(targetFile) {
    Object.keys(pdfSlotsCache).forEach((key) => {
      const entry = pdfSlotsCache[key];
      if (entry && entry.slotEl) {
        entry.slotEl.hidden = key !== targetFile;
      }
    });
  }

  function updatePdfPageCountLabels(numPages) {
    pdfRenderedNumPages = numPages;
    if (dom.pdfPageStatus) {
      dom.pdfPageStatus.textContent = `Dokumen PDF Asli · ${numPages} Halaman`;
    }
    if (dom.questionCounter) {
      dom.questionCounter.textContent = `${numPages} Halaman PDF`;
    }
    if (dom.mobileProgressText) {
      dom.mobileProgressText.textContent = `Modul PDF · ${numPages} Hal`;
    }
  }

  function renderCachedPdfCanvases(filePdf, fallbackPages) {
    if (!dom.pdfMobileContainer || !dom.pdfPagesCanvasList || !dom.pdfLoadingBanner) return;

    activePdfFile = filePdf;
    dom.pdfNativeFrame.hidden = true;
    dom.pdfMobileContainer.hidden = false;

    const existing = pdfSlotsCache[filePdf];
    if (existing && (existing.status === "ready" || existing.status === "loading")) {
      showOnlyPdfSlot(filePdf);
      dom.pdfLoadingBanner.hidden = existing.status === "ready";
      if (existing.numPages) {
        updatePdfPageCountLabels(existing.numPages);
      }
      return;
    }

    // Jika dibuka offline lewat file:// tanpa web server, langsung gunakan iframe fallback
    if (window.location.protocol === "file:") {
      dom.pdfMobileContainer.hidden = true;
      dom.pdfNativeFrame.hidden = false;
      dom.pdfNativeFrame.src = `${filePdf}#page=${activePdfPage}&view=FitH`;
      return;
    }

    const slotEl = document.createElement("div");
    slotEl.className = "pdf-doc-slot";
    slotEl.setAttribute("data-pdf-file", filePdf);
    dom.pdfPagesCanvasList.appendChild(slotEl);

    pdfSlotsCache[filePdf] = {
      slotEl: slotEl,
      numPages: fallbackPages || 0,
      status: "loading"
    };
    showOnlyPdfSlot(filePdf);

    dom.pdfLoadingBanner.hidden = false;
    dom.pdfLoadingBanner.textContent = `Memuat ${fallbackPages || ""} halaman modul PDF...`.trim();

    ensurePdfJsLoaded()
      .then((pdfjsLib) => pdfjsLib.getDocument(filePdf).promise)
      .then(async (pdfDoc) => {
        const entry = pdfSlotsCache[filePdf];
        entry.numPages = pdfDoc.numPages;

        if (activePdfFile === filePdf) {
          updatePdfPageCountLabels(pdfDoc.numPages);
        }

        const containerWidth = Math.max(
          300,
          dom.pdfPagesCanvasList.clientWidth || dom.pdfMobileContainer.clientWidth || 720
        );
        const rawDpr = window.devicePixelRatio || 1.25;
        const pixelRatio = window.innerWidth >= 768 ? Math.min(1.6, rawDpr) : Math.min(1.85, rawDpr);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          const page = await pdfDoc.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const renderScale = (containerWidth / unscaledViewport.width) * pixelRatio;
          const viewport = page.getViewport({ scale: renderScale });

          const card = document.createElement("div");
          card.className = "pdf-page-card";
          card.setAttribute("data-pdf-page", String(pageNum));

          const badge = document.createElement("span");
          badge.className = "pdf-page-badge";
          badge.textContent = `Hal ${pageNum} / ${pdfDoc.numPages}`;

          const canvas = document.createElement("canvas");
          canvas.className = "pdf-page-canvas";
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          card.appendChild(badge);
          card.appendChild(canvas);
          slotEl.appendChild(card);

          const ctx = canvas.getContext("2d");
          await page.render({ canvasContext: ctx, viewport: viewport }).promise;

          // Sembunyikan banner loading begitu halaman pertama sudah tampil agar langsung bisa dibaca
          if (pageNum === 1 && activePdfFile === filePdf) {
            dom.pdfLoadingBanner.hidden = true;
          }
        }

        entry.status = "ready";
        if (activePdfFile === filePdf) {
          dom.pdfLoadingBanner.hidden = true;
        }
      })
      .catch(() => {
        delete pdfSlotsCache[filePdf];
        if (slotEl.parentNode) slotEl.remove();
        if (activePdfFile !== filePdf) return;

        if (!isRealHandheld && dom.pdfNativeFrame) {
          dom.pdfMobileContainer.hidden = true;
          dom.pdfNativeFrame.hidden = false;
          dom.pdfNativeFrame.src = `${filePdf}#page=${activePdfPage}&view=FitH`;
        } else {
          dom.pdfLoadingBanner.hidden = false;
          dom.pdfLoadingBanner.innerHTML =
            `Pratinjau otomatis tidak tersedia pada mode offline. Ketuk <strong>&nearr; Buka Tab Penuh</strong> atau <strong>&darr; Unduh PDF</strong> di atas.`;
        }
      });
  }

  function jumpToPdfPage(pageNum) {
    const paket = getActivePackage();
    if (!isPdfPackage(paket)) return;
    activePdfPage = pageNum;
    renderQuestionGrid();

    const entry = pdfSlotsCache[paket.filePdf];
    if (entry && entry.slotEl && !dom.pdfMobileContainer.hidden) {
      const targetCard = entry.slotEl.querySelector(`[data-pdf-page="${pageNum}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (dom.pdfNativeFrame && !dom.pdfNativeFrame.hidden) {
      dom.pdfNativeFrame.src = `${paket.filePdf}#page=${pageNum}&view=FitH`;
    }
  }

  function renderPdfSection(paket) {
    dom.html.classList.add("is-pdf-mode");
    dom.topicBadge.textContent = "MODUL RANGKUMAN UAS · PDF ASLI";
    const totalHal = pdfRenderedNumPages || paket.jumlahHalaman || 20;
    dom.questionCounter.textContent = `${totalHal} Halaman PDF`;

    dom.questionBody.hidden = true;
    dom.optionsHint.hidden = true;
    dom.optionsList.hidden = true;
    dom.explanationBox.hidden = true;
    dom.cardActions.hidden = true;
    dom.pdfViewerWrap.hidden = false;

    const filePdf = paket.filePdf || "MateriV1.pdf";
    const downloadName = paket.namaUnduh || filePdf;

    if (dom.pdfDocTitle) {
      dom.pdfDocTitle.textContent = paket.nama || "MateriV1";
    }
    if (dom.pdfPageStatus) {
      dom.pdfPageStatus.textContent = paket.deskripsi || "Dokumen PDF Asli";
    }
    if (dom.pdfOpenNewTabBtn) {
      dom.pdfOpenNewTabBtn.href = filePdf;
    }
    if (dom.pdfDownloadBtn) {
      dom.pdfDownloadBtn.href = filePdf;
      dom.pdfDownloadBtn.setAttribute("download", downloadName);
    }

    renderCachedPdfCanvases(filePdf, paket.jumlahHalaman);
  }

  function renderQuestionArea() {
    const paket = getActivePackage();

    if (isPdfPackage(paket)) {
      renderPdfSection(paket);
      return;
    }

    dom.html.classList.remove("is-pdf-mode");
    dom.pdfViewerWrap.hidden = true;
    dom.questionBody.hidden = false;
    dom.optionsHint.hidden = false;
    dom.optionsList.hidden = false;
    dom.cardActions.hidden = false;

    const total = paket.soal.length;
    const soal = getCurrentQuestion();
    if (!soal) return;

    const optOrder = state.optionOrders[soal.id] || [0, 1, 2, 3, 4];
    const selectedOrigIdx = state.answers[soal.id];
    const struckArr = Array.isArray(state.strikes[soal.id]) ? state.strikes[soal.id] : [];
    const isDoubt = Boolean(state.doubts[soal.id]);
    const keyOpen = isQuestionRevealed(soal.id);

    // Header Kartu Soal
    dom.topicBadge.textContent = soal.topik || "Metodologi Penelitian";
    dom.questionCounter.textContent = `Soal ${state.currentIndex + 1} dari ${total}`;
    dom.questionBody.innerHTML = soal.pertanyaan;

    // Render 5 Pilihan Ganda (A-E)
    dom.optionsList.innerHTML = "";

    optOrder.forEach((origOptIdx, displayOptIdx) => {
      const letter = LETTERS[displayOptIdx] || String(displayOptIdx + 1);
      const optText = soal.opsi[origOptIdx];
      const isSelected = selectedOrigIdx === origOptIdx;
      const isStruck = struckArr.includes(origOptIdx);

      const optionEl = document.createElement("div");
      optionEl.className = "option-item";
      optionEl.setAttribute("role", "radio");
      optionEl.setAttribute("tabindex", "0");
      optionEl.setAttribute("aria-checked", isSelected ? "true" : "false");

      if (isStruck) {
        optionEl.classList.add("is-struck");
      }

      if (keyOpen) {
        if (origOptIdx === soal.kunci) {
          optionEl.classList.add("is-correct");
        } else if (isSelected && origOptIdx !== soal.kunci) {
          optionEl.classList.add("is-wrong");
        }
      } else if (isSelected) {
        optionEl.classList.add("is-selected");
        if (isDoubt) {
          optionEl.classList.add("is-doubt-selected");
        }
      }

      // Bagian kiri: huruf + teks opsi
      const mainDiv = document.createElement("div");
      mainDiv.className = "option-main";

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = letter;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.innerHTML = optText;

      mainDiv.appendChild(letterSpan);
      mainDiv.appendChild(textSpan);

      // Bagian kanan: Tombol Pencoret Opsi (Option Strikethrough)
      const strikeBtn = document.createElement("button");
      strikeBtn.type = "button";
      strikeBtn.className = "strike-btn";
      strikeBtn.title = isStruck ? `Batalkan coretan opsi ${letter}` : `Coret / eliminasi opsi ${letter}`;
      strikeBtn.setAttribute("aria-label", strikeBtn.title);
      strikeBtn.setAttribute("aria-pressed", isStruck ? "true" : "false");
      strikeBtn.innerHTML = getStrikeIconSvg(isStruck);

      strikeBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleStrikeOption(soal.id, origOptIdx);
      });

      // Klik opsi utama untuk memilih jawaban
      optionEl.addEventListener("click", () => {
        selectOption(soal.id, origOptIdx);
      });

      optionEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectOption(soal.id, origOptIdx);
        }
      });

      optionEl.appendChild(mainDiv);
      optionEl.appendChild(strikeBtn);
      dom.optionsList.appendChild(optionEl);
    });

    // Render Kotak Pembahasan
    renderExplanation(soal, optOrder, selectedOrigIdx, keyOpen);

    // Status Tombol Bawah Kartu
    dom.prevBtn.disabled = state.currentIndex <= 0;
    dom.nextBtn.disabled = state.currentIndex >= total - 1;

    dom.doubtBtn.classList.toggle("is-active", isDoubt);
    dom.doubtBtn.setAttribute("aria-pressed", isDoubt ? "true" : "false");

    dom.revealBtn.classList.toggle("is-open", keyOpen);
    dom.revealBtn.setAttribute("aria-expanded", keyOpen ? "true" : "false");
    if (state.isFinished) {
      dom.revealBtnText.textContent = "Pembahasan Terbuka";
      dom.revealBtn.disabled = true;
    } else {
      dom.revealBtn.disabled = false;
      dom.revealBtnText.textContent = keyOpen ? "Sembunyikan Pembahasan" : "Lihat Kunci & Pembahasan";
    }
  }

  function renderExplanation(soal, optOrder, selectedOrigIdx, keyOpen) {
    if (!keyOpen) {
      dom.explanationBox.hidden = true;
      return;
    }

    dom.explanationBox.hidden = false;

    const correctDisplayIdx = optOrder.indexOf(soal.kunci);
    const correctLetter = LETTERS[correctDisplayIdx] || "?";
    const correctOptionText = soal.opsi[soal.kunci];

    // Badge status jawaban pengguna
    dom.userAnswerVerdict.className = "verdict-badge";
    if (selectedOrigIdx === undefined) {
      dom.userAnswerVerdict.textContent = "Belum Dijawab";
    } else if (selectedOrigIdx === soal.kunci) {
      dom.userAnswerVerdict.classList.add("verdict-correct");
      dom.userAnswerVerdict.textContent = `Jawaban Anda Benar (${correctLetter})`;
    } else {
      const userDisplayIdx = optOrder.indexOf(selectedOrigIdx);
      const userLetter = LETTERS[userDisplayIdx] || "?";
      dom.userAnswerVerdict.classList.add("verdict-wrong");
      dom.userAnswerVerdict.textContent = `Jawaban Anda: ${userLetter} (Kurang Tepat)`;
    }

    // Banner Kunci Jawaban
    dom.correctKeyBanner.innerHTML = `Kunci Jawaban: <strong>${correctLetter}. ${correctOptionText}</strong>`;

    // Mengapa opsi X benar
    dom.whyCorrectHeading.textContent = `Mengapa opsi ${correctLetter} benar`;
    dom.whyCorrectText.textContent = soal.pembahasanBenar || "";

    // Daftar alasan pilihan lain salah (mengikuti urutan huruf A-E yang sedang tampil)
    dom.whyWrongList.innerHTML = "";
    optOrder.forEach((origOptIdx, displayOptIdx) => {
      if (origOptIdx === soal.kunci) return;

      const letter = LETTERS[displayOptIdx];
      const reason =
        (Array.isArray(soal.alasanSalah) && soal.alasanSalah[origOptIdx]) ||
        "Opsi ini tidak sesuai dengan konsep metodologi/perhitungan statistik pada kasus soal.";

      const li = document.createElement("li");
      const tag = document.createElement("span");
      tag.className = "wrong-opt-tag";
      tag.textContent = `Opsi ${letter}`;

      const desc = document.createElement("span");
      desc.textContent = reason;

      li.appendChild(tag);
      li.appendChild(desc);
      dom.whyWrongList.appendChild(li);
    });
  }

  function renderAll() {
    renderPackageSelector();
    renderProgressAndControls();
    renderQuestionArea();
    renderQuestionGrid();
  }

  /* ==========================================================================
     Aksi Interaktif Kuis
     ========================================================================== */

  function selectOption(soalId, origOptIdx) {
    // Jika sesi sudah diakhiri lewat Selesai & Rekap, kunci jawaban agar skor rekap tetap utuh hingga di-reset
    if (state.isFinished) return;

    state.answers[soalId] = origOptIdx;

    // Jika opsi yang dipilih sebelumnya dicoret, lepaskan coretannya secara otomatis agar tidak kontradiktif
    if (Array.isArray(state.strikes[soalId])) {
      state.strikes[soalId] = state.strikes[soalId].filter((idx) => idx !== origOptIdx);
    }

    saveState();
    renderProgressAndControls();
    renderQuestionArea();
    renderQuestionGrid();
  }

  function toggleStrikeOption(soalId, origOptIdx) {
    const currentStrikes = Array.isArray(state.strikes[soalId]) ? state.strikes[soalId].slice() : [];
    const pos = currentStrikes.indexOf(origOptIdx);

    if (pos >= 0) {
      currentStrikes.splice(pos, 1);
    } else {
      currentStrikes.push(origOptIdx);
    }

    state.strikes[soalId] = currentStrikes;
    saveState();
    renderQuestionArea();
  }

  function toggleDoubtCurrent() {
    if (state.isFinished) return;
    const soal = getCurrentQuestion();
    if (!soal) return;

    state.doubts[soal.id] = !state.doubts[soal.id];
    saveState();
    renderQuestionArea();
    renderQuestionGrid();
  }

  function toggleRevealCurrent() {
    if (state.isFinished) return;
    const soal = getCurrentQuestion();
    if (!soal) return;

    if (state.autoKey) {
      state.autoKey = false;
      state.revealed[soal.id] = false;
    } else {
      state.revealed[soal.id] = !state.revealed[soal.id];
    }
    saveState();
    renderProgressAndControls();
    renderQuestionArea();
    renderQuestionGrid();
  }

  function goToStep(delta) {
    const paket = getActivePackage();
    if (isPdfPackage(paket)) return;
    const total = paket.soal.length;
    const nextIdx = state.currentIndex + delta;
    if (nextIdx < 0 || nextIdx >= total) return;

    state.currentIndex = nextIdx;
    saveState();
    renderQuestionArea();
    renderQuestionGrid();
    if (dom.questionCard && !isMobileOverview) {
      dom.questionCard.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }

  /* ==========================================================================
     Modal Konfirmasi, Acak Soal, Rekap Skor, dan Reset Paket
     ========================================================================== */

  function openConfirmModal(title, description, okText, onConfirm) {
    dom.confirmModalTitle.textContent = title;
    dom.confirmModalDesc.textContent = description;
    dom.confirmOkBtn.textContent = okText || "Ya, Lanjutkan";
    pendingConfirmCallback = onConfirm;
    dom.confirmModal.hidden = false;
  }

  function closeConfirmModal() {
    dom.confirmModal.hidden = true;
    pendingConfirmCallback = null;
  }

  function startNewSession(shouldShuffle) {
    const keepAutoKey = state.autoKey;
    state = createDefaultState(activePaketId, shouldShuffle, keepAutoKey);
    saveState();
    dom.resultModal.hidden = true;
    renderAll();
    if (!isMobileOverview) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleShuffleClick() {
    if (hasAnyUserProgress()) {
      openConfirmModal(
        "Acak Soal & Mulai Ulang?",
        "Mengacak urutan soal dan opsi jawaban akan mereset jawaban Anda saat ini pada paket yang sedang aktif. Lanjutkan?",
        "Acak & Mulai Ulang",
        () => startNewSession(true)
      );
    } else {
      startNewSession(true);
    }
  }

  function handleRestoreOrderClick() {
    if (hasAnyUserProgress()) {
      openConfirmModal(
        "Kembalikan Urutan Asli?",
        "Mengembalikan urutan soal dan opsi ke urutan semula akan memulai ulang sesi paket ini. Lanjutkan?",
        "Kembalikan Urutan",
        () => startNewSession(false)
      );
    } else {
      startNewSession(false);
    }
  }

  function handleResetPackageClick() {
    const paketNama = getActivePackage().nama || activePaketId;
    openConfirmModal(
      `Reset ${paketNama}?`,
      `Seluruh jawaban, tanda ragu-ragu, dan coretan opsi pada paket "${paketNama}" akan dihapus untuk memulai latihan dari awal.`,
      "Ya, Reset Paket",
      () => startNewSession(state.isShuffled)
    );
  }

  function openFinishAndRecap() {
    const paket = getActivePackage();
    const total = paket.soal.length;

    let correct = 0;
    let wrong = 0;
    let empty = 0;
    let doubtCount = 0;

    paket.soal.forEach((soal) => {
      if (state.doubts[soal.id]) {
        doubtCount++;
      }

      const ans = state.answers[soal.id];
      if (ans === undefined) {
        empty++;
      } else if (ans === soal.kunci) {
        correct++;
      } else {
        wrong++;
      }

      state.revealed[soal.id] = true;
    });

    state.isFinished = true;
    saveState();

    const rawScore = total > 0 ? (correct / total) * 100 : 0;
    const formattedScore = Number.isInteger(rawScore) ? String(rawScore) : rawScore.toFixed(1).replace(".", ",");

    dom.modalPackageTag.textContent = paket.nama || activePaketId;
    dom.finalScoreValue.textContent = formattedScore;
    dom.recapCorrect.textContent = String(correct);
    dom.recapWrong.textContent = String(wrong);
    dom.recapEmpty.textContent = String(empty);
    dom.recapDoubt.textContent = String(doubtCount);

    if (rawScore >= 85) {
      dom.finalScoreSummary.textContent = "Penguasaan sangat baik! Anda siap menghadapi UAS Metodologi Penelitian.";
    } else if (rawScore >= 70) {
      dom.finalScoreSummary.textContent = "Hasil sudah baik! Tinjau kembali beberapa butir yang masih keliru atau ragu-ragu.";
    } else {
      dom.finalScoreSummary.textContent = "Mari pelajari pembahasan setiap butir soal untuk memperkuat pemahaman konsep.";
    }

    renderAll();
    dom.resultModal.hidden = false;
  }

  /* ==========================================================================
     Mode Tetap Mobile: Mode Daftar Soal (2-Kolom) <-> Mode Fokus Soal (1-Kolom)
     Menggunakan Native Hardware Viewport (width=1024 <-> width=device-width)
     Anti-Lag & TIDAK AKAN kembali otomatis saat klik soal / opsi / berikutnya
     ========================================================================== */

  const OVERVIEW_VIEWPORT_WIDTH = 1024;
  const MOBILE_VIEW_STORAGE_KEY = "metopen_quiz_mobile_view_mode";

  const initialClientW = document.documentElement.clientWidth || window.innerWidth || 390;
  const minScreenDim = Math.min(window.screen.width || 9999, window.screen.height || 9999);
  const hasTouchInput =
    "ontouchstart" in window ||
    (navigator && navigator.maxTouchPoints > 0) ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

  // Deteksi fisik perangkat HP sekali di awal (tidak terpengaruh perubahan ukuran viewport/URL bar)
  const isRealHandheld = minScreenDim < 768 || (hasTouchInput && initialClientW < 900);
  const portraitDipWidth = Math.max(
    320,
    Math.min(initialClientW, window.screen.width || initialClientW, window.screen.height || initialClientW)
  );
  const landscapeDipWidth = Math.max(
    portraitDipWidth,
    Math.max(window.screen.width || initialClientW, window.screen.height || initialClientW)
  );

  let isMobileOverview = false;

  const GRID_ICON_SVG = `
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  `;

  const ZOOM_IN_ICON_SVG = `
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>
  `;

  function getDeviceDipWidth() {
    const isLandscape =
      (window.screen && window.screen.orientation && String(window.screen.orientation.type).includes("landscape")) ||
      window.orientation === 90 ||
      window.orientation === -90;
    return isLandscape ? landscapeDipWidth : portraitDipWidth;
  }

  function syncOverviewButtons() {
    if (dom.openDrawerBtn) {
      dom.openDrawerBtn.setAttribute("aria-expanded", isMobileOverview ? "true" : "false");
    }
    if (dom.floatingBtnIcon) {
      dom.floatingBtnIcon.innerHTML = isMobileOverview ? ZOOM_IN_ICON_SVG : GRID_ICON_SVG;
    }
    if (dom.floatingBtnText) {
      dom.floatingBtnText.textContent = isMobileOverview ? "Fokus ke Soal" : "Daftar Soal";
    }
  }

  function applyViewportForMode(overviewActive) {
    if (isRealHandheld && dom.viewportMeta) {
      dom.html.classList.add("is-handheld");
      if (dom.zoomStage) {
        dom.zoomStage.style.zoom = "";
      }

      if (overviewActive) {
        const dipW = getDeviceDipWidth();
        const scale = Math.min(1, Math.max(0.25, dipW / OVERVIEW_VIEWPORT_WIDTH)).toFixed(4);
        dom.html.setAttribute("data-mobile-mode", "overview");
        dom.viewportMeta.setAttribute(
          "content",
          `width=${OVERVIEW_VIEWPORT_WIDTH}, initial-scale=${scale}, minimum-scale=${scale}, maximum-scale=3.0`
        );
      } else {
        dom.html.setAttribute("data-mobile-mode", "focus");
        dom.viewportMeta.setAttribute(
          "content",
          "width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0"
        );
        window.setTimeout(() => {
          if (!isMobileOverview && dom.viewportMeta) {
            dom.viewportMeta.setAttribute("content", "width=device-width, initial-scale=1.0");
          }
        }, 90);
      }
    } else if (dom.zoomStage) {
      // Fallback hanya bila dibuka di jendela browser PC yang dipersempit < 768px
      if (overviewActive && window.innerWidth < 768) {
        dom.html.classList.add("is-handheld");
        dom.html.setAttribute("data-mobile-mode", "overview");
        const scale = Math.min(1, window.innerWidth / OVERVIEW_VIEWPORT_WIDTH).toFixed(4);
        dom.zoomStage.style.width = OVERVIEW_VIEWPORT_WIDTH + "px";
        dom.zoomStage.style.zoom = scale;
      } else {
        if (!isRealHandheld) dom.html.classList.remove("is-handheld");
        dom.html.setAttribute("data-mobile-mode", "focus");
        dom.zoomStage.style.width = "";
        dom.zoomStage.style.zoom = "";
      }
    }
  }

  function setMobileViewMode(enableOverview, persist = true) {
    pauseSkyUntil = performance.now() + 180;
    isMobileOverview = Boolean(enableOverview);

    applyViewportForMode(isMobileOverview);
    syncOverviewButtons();

    if (persist) {
      safeStorageSet(MOBILE_VIEW_STORAGE_KEY, isMobileOverview ? "overview" : "focus");
    }
  }

  function toggleMobileOverview() {
    setMobileViewMode(!isMobileOverview, true);
  }

  function initMobileViewMode() {
    if (isRealHandheld) {
      dom.html.classList.add("is-handheld");
    }
    const savedMode = safeStorageGet(MOBILE_VIEW_STORAGE_KEY);
    if (savedMode === "overview" && (isRealHandheld || window.innerWidth < 768)) {
      setMobileViewMode(true, false);
    } else {
      dom.html.setAttribute("data-mobile-mode", "focus");
      syncOverviewButtons();
    }
  }

  /* ==========================================================================
     Pendaftaran Event Listener
     ========================================================================== */

  function bindEvents() {
    // Navigasi Soal & Aksi Kartu
    dom.prevBtn.addEventListener("click", () => goToStep(-1));
    dom.nextBtn.addEventListener("click", () => goToStep(1));
    dom.doubtBtn.addEventListener("click", toggleDoubtCurrent);
    dom.revealBtn.addEventListener("click", toggleRevealCurrent);

    // Toggle Kunci Otomatis
    dom.autoKeyToggle.addEventListener("change", (e) => {
      state.autoKey = Boolean(e.target.checked);
      saveState();
      renderProgressAndControls();
      renderQuestionArea();
      renderQuestionGrid();
    });

    // Acak Soal & Kembalikan Urutan
    dom.shuffleBtn.addEventListener("click", handleShuffleClick);
    dom.restoreOrderBtn.addEventListener("click", handleRestoreOrderClick);

    // Selesai & Rekap serta Reset
    dom.finishBtn.addEventListener("click", openFinishAndRecap);
    dom.resetSidebarBtn.addEventListener("click", handleResetPackageClick);

    // Modal Hasil
    dom.closeModalBtn.addEventListener("click", () => {
      dom.resultModal.hidden = true;
    });
    dom.reviewAnswersBtn.addEventListener("click", () => {
      dom.resultModal.hidden = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    dom.resetModalBtn.addEventListener("click", () => {
      dom.resultModal.hidden = true;
      handleResetPackageClick();
    });
    dom.resultModal.addEventListener("click", (e) => {
      if (e.target === dom.resultModal) {
        dom.resultModal.hidden = true;
      }
    });

    // Modal Konfirmasi
    dom.confirmCancelBtn.addEventListener("click", closeConfirmModal);
    dom.confirmOkBtn.addEventListener("click", () => {
      const cb = pendingConfirmCallback;
      closeConfirmModal();
      if (typeof cb === "function") cb();
    });
    dom.confirmModal.addEventListener("click", (e) => {
      if (e.target === dom.confirmModal) {
        closeConfirmModal();
      }
    });

    // Toggle Mode Mobile: Daftar Soal (2-Kolom) <-> Fokus ke Soal (1-Kolom)
    dom.openDrawerBtn.addEventListener("click", toggleMobileOverview);
    dom.floatingDrawerBtn.addEventListener("click", toggleMobileOverview);
    if (dom.closeDrawerBtn) {
      dom.closeDrawerBtn.addEventListener("click", () => setMobileViewMode(false, true));
    }

    // Saat rotasi layar HP (portrait <-> landscape), sesuaikan skala tanpa keluar dari mode overview!
    window.addEventListener("orientationchange", () => {
      if (isMobileOverview && isRealHandheld) {
        window.setTimeout(() => applyViewportForMode(true), 120);
      }
    });

    // Navigasi Keyboard (Panah Kiri/Kanan & Escape)
    document.addEventListener("keydown", (e) => {
      if (!dom.confirmModal.hidden) {
        if (e.key === "Escape") closeConfirmModal();
        return;
      }
      if (!dom.resultModal.hidden) {
        if (e.key === "Escape") dom.resultModal.hidden = true;
        return;
      }

      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowLeft") {
        goToStep(-1);
      } else if (e.key === "ArrowRight") {
        goToStep(1);
      }
    });
  }

  // Inisialisasi Aplikasi
  initTheme();
  initMobileViewMode();
  initAstronomySky();
  bindEvents();
  renderAll();
})();
