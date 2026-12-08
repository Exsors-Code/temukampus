/* =========================================================
   TemuKampus – Lost & Found Kampus
   Unified Base Portal + In-Place Admin/Petugas Elevation Modal
   ========================================================= */

const translations = {
  id: {
    navHome: 'Beranda', navLost: 'Hilang', navFound: 'Ditemukan', navAccount: 'Akun',
    navReport: 'Laporkan Barang', navDashboard: 'Akun Saya', navLogin: 'Masuk', navRegister: 'Daftar', navLogout: 'Keluar',
    themeLight: 'Mode terang', themeDark: 'Mode gelap',
    heroTitle: 'Kehilangan sesuatu?<br>Temukan di kampus.',
    heroSub: 'Cari, laporkan, dan temukan kembali barangmu dengan mudah.',
    searchPlaceholder: 'Cari nama barang, ciri-ciri, atau lokasi…', btnSearch: 'Cari Barang', btnLost: 'Barang Hilang', btnFound: 'Barang Temuan',
    latestItems: 'Barang Terbaru', viewAll: 'Lihat semua', noItems: 'Belum ada laporan barang di database.',
    filterCat: 'Semua Kategori', filterLoc: 'Semua Lokasi', filterDateAll: 'Semua tanggal', filterDate7: '7 hari terakhir', filterDate30: '30 hari terakhir', btnClearFilter: 'Reset',
    noResults: 'Tidak ada hasil', noResultsSub: 'Belum ada barang yang cocok dengan filter pencarianmu.',
    btnBack: 'Kembali ke daftar', lblCategory: 'Kategori', lblLocation: 'Lokasi', lblReportedDate: 'Dilaporkan', lblStatus: 'Status',
    btnClaim: 'Ajukan klaim barang',
    reportTitle: 'Laporkan Barang', reportSub: 'Isi detail barang hilang atau temuan agar segera tercatat di sistem kampus.',
    typeLost: 'Hilang', typeFound: 'Ditemukan',
    lblItemName: 'Nama barang', lblCategoryField: 'Kategori', lblPhoto: 'Foto barang (opsional)', btnAddPhoto: 'Pilih foto barang', btnChangePhoto: 'Ganti foto',
    lblDesc: 'Deskripsi ciri-ciri barang', lblLocationField: 'Lokasi', btnSubmitReport: 'Kirim Laporan'
  },
  en: {
    navHome: 'Home', navLost: 'Lost', navFound: 'Found', navAccount: 'Account',
    navReport: 'Report Item', navDashboard: 'My Account', navLogin: 'Login', navRegister: 'Register', navLogout: 'Logout',
    themeLight: 'Light mode', themeDark: 'Dark mode',
    heroTitle: 'Lost something?<br>Find it on campus.',
    heroSub: 'Search, report, and recover your items easily.',
    searchPlaceholder: 'Search item name, details, or location…', btnSearch: 'Search Items', btnLost: 'Lost Items', btnFound: 'Found Items',
    latestItems: 'Latest Items', viewAll: 'View all', noItems: 'No item reports in database yet.',
    filterCat: 'All Categories', filterLoc: 'All Locations', filterDateAll: 'All dates', filterDate7: 'Last 7 days', filterDate30: 'Last 30 days', btnClearFilter: 'Reset',
    noResults: 'No results', noResultsSub: 'No items match your search filter.',
    btnBack: 'Back to list', lblCategory: 'Category', lblLocation: 'Location', lblReportedDate: 'Reported', lblStatus: 'Status',
    btnClaim: 'Claim this item',
    reportTitle: 'Report Item', reportSub: 'Share item details to record into campus system.',
    typeLost: 'Lost', typeFound: 'Found',
    lblItemName: 'Item name', lblCategoryField: 'Category', lblPhoto: 'Photo (optional)', btnAddPhoto: 'Choose photo', btnChangePhoto: 'Change photo',
    lblDesc: 'Description', lblLocationField: 'Location', btnSubmitReport: 'Submit Report'
  }
};

let currentLang = localStorage.getItem('tk_lang') || 'id';
let currentTheme = localStorage.getItem('tk_theme') === 'dark' ? 'dark' : 'light';
const t = (key) => translations[currentLang][key] || key;

function toggleLang() {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  localStorage.setItem('tk_lang', currentLang);
  route();
}

const getItemImage = (it) => {
  if (it.image_url) return it.image_url;
  const name = (it.title || '').toLowerCase();
  if (name.includes('botol') || name.includes('bottle') || name.includes('tumbler'))
    return 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=500&q=60';
  if (name.includes('tas') || name.includes('bag'))
    return 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=500&q=60';
  if (name.includes('helm') || name.includes('helmet')) return 'helmjos.jpg';
  if (name.includes('payung') || name.includes('umbrella')) return 'payungjos.jpg';
  if (name.includes('kartu') || name.includes('ktm')) return 'ktm-ubn.webp';
  if ((it.category || '').toLowerCase().includes('elektronik'))
    return 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=60';
  return 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=500&q=60';
};

const I = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  lost: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v3.5M11 14h.01"/></svg>',
  found: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l3 3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>',
  switchUser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>'
};

// Inject style pendukung untuk dropdown akun & modal verifikasi admin di tempat
function injectUnifiedStyles() {
  if (document.getElementById('tk-unified-style')) return;
  const st = document.createElement('style');
  st.id = 'tk-unified-style';
  st.textContent = `
    .tk-pub-avatar-wrap { position: relative; display: inline-flex; align-items: center; }
    .tk-pub-avatar-btn {
      width: 36px; height: 36px; border-radius: 50%; border: 2px solid #C8102E;
      background: #C8102E; color: #fff; font-weight: 700; font-size: 14px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; transition: transform .15s ease, box-shadow .15s ease;
    }
    .tk-pub-avatar-btn:hover { transform: scale(1.05); box-shadow: 0 2px 10px rgba(200,16,46,.28); }
    .tk-pub-dropdown {
      position: absolute; right: 0; top: calc(100% + 10px); width: 270px;
      background: var(--card, #fff); color: var(--text, #111827);
      border: 1px solid var(--border, #e5e7eb); border-radius: 16px;
      box-shadow: 0 12px 32px rgba(0,0,0,.16); padding: 8px; z-index: 999;
      display: none; flex-direction: column; gap: 2px;
    }
    .tk-pub-dropdown.open { display: flex; }
    .tk-role-pill {
      display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px;
      font-size: 11px; font-weight: 700; letter-spacing: .2px;
    }
    .tk-role-student { background: #eff6ff; color: #1d4ed8; }
    .tk-role-petugas { background: #fef3c7; color: #b45309; }
    .tk-role-admin { background: #fee2e2; color: #b91c1c; }
    .tk-st-section-lbl {
      font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .6px;
      color: var(--tk-muted, #6b7280); padding: 10px 16px 4px;
    }
    .tk-otp-box {
      background: #fef2f2; border: 1px dashed #C8102E; border-radius: 12px;
      padding: 12px 14px; margin-top: 12px; font-size: 13px; color: #7f1d1d;
    }
    .tk-otp-code {
      font-family: monospace; font-size: 20px; font-weight: 800; letter-spacing: 4px;
      color: #C8102E; display: inline-block; margin-top: 4px;
    }
    .tk-lock-badge {
      display: inline-flex; align-items: center; justify-content: center;
      width: 20px; height: 20px; border-radius: 999px;
      background: rgba(200,16,46,.1); color: #C8102E; flex-shrink: 0;
    }
    .tk-lock-badge svg { width: 12px; height: 12px; }
    .tk-elevate-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 700;
      border: 1px solid #C8102E; background: #fff5f5; color: #C8102E;
      cursor: pointer; transition: all .15s ease;
    }
    .tk-elevate-pill:hover { background: #C8102E; color: #fff; }
    .tk-elevate-pill svg { width: 14px; height: 14px; }
    .tk-modal-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, .55);
      backdrop-filter: blur(3px); z-index: 2000;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      animation: tkFadeIn .15s ease;
    }
    .tk-modal-card {
      width: 100%; max-width: 410px; background: var(--card, #fff); color: var(--text, #111827);
      border: 1px solid var(--border, #e5e7eb); border-radius: 20px;
      box-shadow: 0 24px 48px rgba(0,0,0,.24); padding: 24px;
    }
    @keyframes tkFadeIn { from { opacity: 0; } to { opacity: 1; } }
  `;
  document.head.appendChild(st);
}
injectUnifiedStyles();

document.documentElement.dataset.theme = currentTheme;
const themeToggleContent = () => {
  const isDark = currentTheme === 'dark';
  return `${isDark ? I.sun : I.moon} ${t(isDark ? 'themeLight' : 'themeDark')}`;
};

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('tk_theme', currentTheme);
  document.documentElement.dataset.theme = currentTheme;
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => { btn.innerHTML = themeToggleContent(); });
}

const KEY = {
  session: 'tk_session',
  token: 'tk_token',
  prevSession: 'tk_prev_session',
  prevToken: 'tk_prev_token'
};

const authHeaders = (extra = {}) => {
  const token = localStorage.getItem(KEY.token);
  return token ? { ...extra, Authorization: `Bearer ${token}` } : extra;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const ITEMS_PER_PAGE = 8;

let categories = [];
let locations = [];
let reports = [];
let claims = [];
let usersList = [];
let session = (() => { try { return JSON.parse(localStorage.getItem(KEY.session)); } catch { return null; } })();
let prevSession = (() => { try { return JSON.parse(localStorage.getItem(KEY.prevSession)); } catch { return null; } })();

let accountTab = 'overview';
let adminTypeFilter = 'all';
let accountSearch = '';
let adminClaimIdx = 0;

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = d => { const x = new Date(d); return isNaN(x) ? '-' : `${String(x.getDate()).padStart(2, '0')} ${MONTHS[x.getMonth()]} ${x.getFullYear()}`; };
const go = h => { location.hash = h; };

function toast(msg) {
  const tEl = $('#toast');
  if (!tEl) return;
  tEl.textContent = msg;
  tEl.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => tEl.classList.remove('show'), 2800);
}

const roleLabel = r => r === 'admin' ? 'Admin' : r === 'petugas' ? 'Petugas' : 'Mahasiswa';
const roleBadge = r => {
  const cls = r === 'admin' ? 'tk-role-admin' : r === 'petugas' ? 'tk-role-petugas' : 'tk-role-student';
  return `<span class="tk-role-pill ${cls}">${roleLabel(r)}</span>`;
};

const accountRoute = () => !session ? '#/login' : '#/account';

async function syncDatabase() {
  try {
    const reqs = [
      fetch('/api/v1/categories'),
      fetch('/api/v1/locations'),
      fetch('/api/v1/reports'),
      fetch('/api/v1/claims')
    ];
    if (session?.role === 'admin') {
      reqs.push(fetch('/api/v1/admin/users', { headers: authHeaders(), credentials: 'include' }));
    }
    const [catRes, locRes, repRes, clmRes, usrRes] = await Promise.all(reqs);
    if (catRes?.ok) categories = await catRes.json();
    if (locRes?.ok) locations = await locRes.json();
    if (repRes?.ok) reports = await repRes.json();
    if (clmRes?.ok) claims = await clmRes.json();
    if (usrRes?.ok) usersList = await usrRes.json();
  } catch (err) {
    console.error('Gagal sinkronisasi:', err);
  }
}

function compressImage(file, cb) {
  const r = new FileReader();
  r.onload = e => {
    const img = new Image();
    img.onload = () => {
      const max = 480, k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL('image/jpeg', 0.72));
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(file);
}

const statusBadge = s => {
  const map = {
    pending: ['b-pending', 'Menunggu Review'],
    under_verification: ['b-open', 'Aktif'],
    closed: ['b-stored', 'Disimpan'],
    claimed: ['b-claimed', 'Diklaim'],
    returned: ['b-found', 'Sudah Dikembalikan'],
    rejected: ['b-lost', 'Ditolak']
  };
  const [cls, lbl] = map[s] || ['b-open', s || 'Aktif'];
  return `<span class="badge ${cls}">${esc(lbl)}</span>`;
};
const typeBadge = tType => `<span class="badge ${tType === 'lost' ? 'b-lost' : 'b-found'}">${tType === 'lost' ? t('typeLost') : t('typeFound')}</span>`;

function shell(content, nav) {
  document.body.classList.remove('is-studio-mode');
  const navItems = [
    ['home', '#/', t('navHome'), I.home],
    ['lost', '#/lost', t('navLost'), I.lost],
    ['found', '#/found', t('navFound'), I.found],
    ['account', accountRoute(), t('navAccount'), I.user]
  ];
  const userInitial = (session?.name || session?.username || 'U').trim().charAt(0).toUpperCase();

  $('#app').innerHTML = `
    <div class="top-bar">
      <div class="top-bar-container">
        <div class="top-links"><a href="#/">One Campus</a><span class="divider">|</span><a href="#/">Lost &amp; Found</a></div>
        <div class="top-actions">
          <button class="theme-btn" type="button" data-theme-toggle>${themeToggleContent()}</button>
          <button class="lang-btn" id="langBtn">${I.globe} ${currentLang.toUpperCase()}</button>
        </div>
      </div>
    </div>

    <header class="main-navbar">
      <div class="navbar-container">
        <a class="brand" href="#/">
          <img src="logo-ukwms.png" alt="UKWMS Logo" class="campus-logo">
          <span class="tk-wordmark" style="font-size:24px">TemuKampus</span>
        </a>
        <nav class="desktop-menu">
          <a href="#/" class="${nav === 'home' ? 'active' : ''}">${t('navHome')}</a>
          <a href="#/lost" class="${nav === 'lost' ? 'active' : ''}">${t('navLost')}</a>
          <a href="#/found" class="${nav === 'found' ? 'active' : ''}">${t('navFound')}</a>
          <a href="#/report" class="btn-nav-cta">${t('navReport')}</a>
          ${session ? `
            <div class="tk-pub-avatar-wrap">
              <button type="button" class="tk-pub-avatar-btn" id="pubAvatarBtn" title="Akun Saya">${esc(userInitial)}</button>
              <div class="tk-pub-dropdown" id="pubAvatarMenu">
                <div class="tk-am-head">
                  <div class="tk-pub-avatar-btn" style="cursor:default;flex-shrink:0">${esc(userInitial)}</div>
                  <div style="min-width:0">
                    <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.name)}</div>
                    <div style="font-size:12px;color:var(--tk-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.email || session.username)}</div>
                    <div style="margin-top:4px">${roleBadge(session.role)}</div>
                  </div>
                </div>
                <a class="tk-am-item" href="#/account">${I.user} <span>Portal Akun Saya</span></a>
                ${session.role === 'student' ? `<button type="button" class="tk-am-item" id="pubElevateBtn">${I.lock} <span>Buka Mode Petugas / Admin</span></button>` : ''}
                ${prevSession ? `<button type="button" class="tk-am-item" id="pubRestoreBtn">${I.switchUser} <span>Kembali ke ${esc(prevSession.name)}</span></button>` : ''}
                <button type="button" class="tk-am-item" data-theme-toggle>${themeToggleContent()}</button>
                <button type="button" class="tk-am-item" data-logout style="color:#C8102E">${I.out} <span>${t('navLogout')}</span></button>
              </div>
            </div>
          ` : `<a href="#/login" class="${nav === 'account' ? 'active' : ''}">${t('navLogin')}</a>`}
        </nav>
        <button class="icon-btn mobile-toggle" id="menuBtn">${I.menu}</button>
      </div>
    </header>

    <nav class="mobile-menu" id="menu">
      <a href="#/">${I.home} ${t('navHome')}</a>
      <a href="#/report">${I.plus} ${t('navReport')}</a>
      <a href="${accountRoute()}">${I.user} ${session ? `Portal Akun (${roleLabel(session.role)})` : t('navLogin')}</a>
      ${session ? `<button data-logout>${I.out} ${t('navLogout')}</button>` : `<a href="#/register">${I.shield} ${t('navRegister')}</a>`}
      <button type="button" data-theme-toggle>${themeToggleContent()}</button>
    </nav>

    <main>${content}</main>
    
    <nav class="bottom-nav">
      ${navItems.map(([k, h, l, ic]) => `<a class="nav-item ${nav === k ? 'active' : ''}" href="${h}">${ic}<span>${l}</span></a>`).join('')}
    </nav>`;

  $('#menuBtn').onclick = e => { e.stopPropagation(); $('#menu').classList.toggle('open'); };
  const pubAvatarBtn = $('#pubAvatarBtn');
  if (pubAvatarBtn) {
    pubAvatarBtn.onclick = e => { e.stopPropagation(); $('#pubAvatarMenu').classList.toggle('open'); };
  }
  const pubElevateBtn = $('#pubElevateBtn');
  if (pubElevateBtn) {
    pubElevateBtn.onclick = () => {
      $('#pubAvatarMenu')?.classList.remove('open');
      openStaffElevationModal('all_reports');
    };
  }
  const pubRestoreBtn = $('#pubRestoreBtn');
  if (pubRestoreBtn) pubRestoreBtn.onclick = restorePreviousAccount;

  $('#langBtn').onclick = toggleLang;
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.onclick = toggleTheme);
  document.onclick = () => {
    $('#menu')?.classList.remove('open');
    $('#pubAvatarMenu')?.classList.remove('open');
  };
  document.querySelectorAll('[data-logout]').forEach(b => b.onclick = logout);
  window.scrollTo(0, 0);
}

async function logout() {
  try { await fetch('/api/v1/auth/logout', { method: 'POST', headers: authHeaders(), credentials: 'include' }); } catch (_) {}
  session = null;
  prevSession = null;
  accountTab = 'overview';
  localStorage.removeItem(KEY.session);
  localStorage.removeItem(KEY.token);
  localStorage.removeItem(KEY.prevSession);
  localStorage.removeItem(KEY.prevToken);
  toast('Berhasil keluar');
  go('#/');
}

function restorePreviousAccount() {
  if (!prevSession) return;
  const prevTok = localStorage.getItem(KEY.prevToken);
  session = prevSession;
  localStorage.setItem(KEY.session, JSON.stringify(session));
  if (prevTok) localStorage.setItem(KEY.token, prevTok);
  else localStorage.removeItem(KEY.token);

  prevSession = null;
  localStorage.removeItem(KEY.prevSession);
  localStorage.removeItem(KEY.prevToken);
  accountTab = 'overview';
  toast(`Kembali ke akun ${session.name} (${roleLabel(session.role)})`);
  if ((location.hash || '').startsWith('#/account')) {
    openAccount();
  } else {
    go('#/account');
  }
}

/* ---------------------------------------------------------
   MODAL VERIFIKASI PASSWORD PETUGAS / ADMIN DI TEMPAT
   (Tanpa pindah halaman / tanpa ulang dari halaman login)
   --------------------------------------------------------- */
function openStaffElevationModal(targetTab = 'all_reports', requireAdminOnly = false) {
  document.getElementById('tkElevateModal')?.remove();

  const modal = document.createElement('div');
  modal.id = 'tkElevateModal';
  modal.className = 'tk-modal-backdrop';
  modal.innerHTML = `
    <div class="tk-modal-card" role="dialog" aria-modal="true" aria-labelledby="elevateTitle">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <span class="tk-role-pill tk-role-admin" style="margin-bottom:6px">${requireAdminOnly ? 'Akses Khusus Admin' : 'Akses Petugas / Admin'}</span>
          <h3 id="elevateTitle" style="margin:0;font-size:19px">Verifikasi Kata Sandi</h3>
        </div>
        <button type="button" id="closeElevateBtn" style="border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--tk-muted)">&times;</button>
      </div>
      <p style="font-size:13.5px;color:var(--tk-muted);margin:0 0 16px;line-height:1.5">
        Masukkan kredensial <b>${requireAdminOnly ? 'Admin' : 'Petugas atau Admin'}</b> untuk membuka menu ini langsung di halaman yang sama.
      </p>
      <form id="elevateForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>Username atau Email Staf</label>
          <input type="text" name="identifier" placeholder="Contoh: admin atau petugas" value="admin" autocomplete="username">
        </div>
        <div class="field" style="margin-bottom:8px">
          <label>Kata Sandi</label>
          <input type="password" name="password" placeholder="Masukkan kata sandi" autocomplete="current-password" autofocus>
        </div>
        <p class="err" id="elevateError" style="margin:8px 0 0;font-size:13px"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:18px">
          <button type="button" class="tk-btn-soft" id="cancelElevateBtn">Batal</button>
          <button type="submit" class="tk-btn-primary" id="submitElevateBtn">Buka Akses</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.remove();
  $('#closeElevateBtn', modal).onclick = close;
  $('#cancelElevateBtn', modal).onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };

  const passInput = $('input[name="password"]', modal);
  setTimeout(() => passInput?.focus(), 30);

  $('#elevateForm', modal).onsubmit = async e => {
    e.preventDefault();
    const idVal = e.currentTarget.identifier.value.trim();
    const passVal = e.currentTarget.password.value;
    const errEl = $('#elevateError', modal);
    const btn = $('#submitElevateBtn', modal);

    if (!idVal || !passVal) {
      errEl.textContent = 'Username/email dan kata sandi wajib diisi.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Memverifikasi...';
    errEl.textContent = '';

    try {
      const payload = idVal.includes('@')
        ? { email: idVal.toLowerCase(), password: passVal }
        : { username: idVal, password: passVal };

      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Username atau kata sandi salah.');

      const newUser = data.user;
      if (!newUser || (newUser.role !== 'petugas' && newUser.role !== 'admin')) {
        throw new Error('Akun tersebut bukan akun Petugas atau Admin.');
      }
      if (requireAdminOnly && newUser.role !== 'admin') {
        throw new Error('Menu ini khusus untuk role Admin.');
      }

      // Simpan sesi mahasiswa sebelumnya agar bisa kembali 1 klik
      if (session && session.role === 'student') {
        prevSession = session;
        localStorage.setItem(KEY.prevSession, JSON.stringify(prevSession));
        const oldTok = localStorage.getItem(KEY.token);
        if (oldTok) localStorage.setItem(KEY.prevToken, oldTok);
      }

      session = newUser;
      localStorage.setItem(KEY.session, JSON.stringify(session));
      if (data.token || data.access_token) {
        localStorage.setItem(KEY.token, data.token || data.access_token);
      }

      accountTab = targetTab;
      close();
      toast(`Mode ${roleLabel(session.role)} aktif (${session.name})`);

      if ((location.hash || '').startsWith('#/account')) {
        await syncDatabase();
        renderAccountPortal();
      } else {
        go('#/account');
      }
    } catch (err) {
      errEl.textContent = err.message || 'Verifikasi gagal.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Buka Akses';
    }
  };
}

function itemCard(it) {
  return `
  <button class="item-card" data-open="${it.id}">
    <div class="photo"><img src="${getItemImage(it)}" alt="${esc(it.title)}"></div>
    <div class="item-body">
      <h3>${esc(it.title)}</h3>
      <div class="meta">${I.pin}${esc(it.location)}</div>
      <div class="meta">${I.cal}${fmtDate(it.created_at)}</div>
      <div>${typeBadge(it.type)}${statusBadge(it.status)}</div>
    </div>
  </button>`;
}
const bindOpen = () => document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('#/item/' + b.dataset.open));
const field = (label, html, required = true) => `<div class="field"><label>${label}${required ? ' <span class="req">*</span>' : ''}</label>${html}<div class="err"></div></div>`;

/* ---------------------------------------------------------
   HALAMAN BERANDA
   --------------------------------------------------------- */
async function pageHome() {
  await syncDatabase();
  const visible = reports.filter(r => r.status !== 'rejected');
  const latest = visible.slice(0, 6);

  shell(`
    <section class="hero">
      <h1>${t('heroTitle')}</h1>
      <p>${t('heroSub')}</p>
      <form class="search" id="homeSearch">${I.search}<input type="text" name="q" placeholder="${t('searchPlaceholder')}" /></form>
    </section>
    <div class="stack" style="margin-top:24px; margin-bottom: 32px;">
      <button class="btn btn-primary" id="goSearch">${I.search} ${t('btnSearch')}</button>
      <div class="btn-row">
        <a class="btn btn-ghost" href="#/lost">${I.lost} ${t('btnLost')}</a>
        <a class="btn btn-ghost" href="#/found">${I.found} ${t('btnFound')}</a>
      </div>
    </div>
    <div class="section-title"><h3>${t('latestItems')}</h3><a class="link" href="#/lost">${t('viewAll')}</a></div>
    <div class="item-grid">
      ${latest.map(itemCard).join('') || `<p class="hint">${t('noItems')}</p>`}
    </div>
    <a class="btn btn-soft" style="margin-top:24px" href="#/report">${I.plus} ${t('navReport')}</a>
  `, 'home');

  const goQ = () => { sessionStorage.setItem('tk_q', $('#homeSearch').q.value); go('#/lost'); };
  $('#homeSearch').onsubmit = e => { e.preventDefault(); goQ(); };
  $('#goSearch').onclick = goQ;
  bindOpen();
}

/* ---------------------------------------------------------
   HALAMAN LOGIN 2 LANGKAH + FITUR LUPA PASSWORD
   --------------------------------------------------------- */
function pageLogin() {
  let mode = 'step1';
  let identifier = session?.username || session?.email || '';
  let resetEmail = '';
  let generatedCode = '';
  let showPass = false;

  const draw = () => {
    const initial = (identifier || resetEmail || 'T').trim().charAt(0).toUpperCase();

    let bodyHtml = '';
    if (mode === 'step1') {
      bodyHtml = `
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>Masuk</h2>
          <p>Gunakan akun Mahasiswa, Petugas, atau Admin</p>
        </div>
        <form id="step1Form" novalidate>
          <input type="text" class="tk-auth-input" name="identifier" placeholder="Email kampus atau username" value="${esc(identifier)}" autocomplete="username" autofocus>
          <p class="err" id="loginError" role="alert" style="margin-top:10px"></p>
          <div class="tk-auth-actions">
            <a class="tk-link-btn" href="#/register">Buat akun mahasiswa</a>
            <button type="submit" class="tk-next-btn">Berikutnya</button>
          </div>
        </form>
      `;
    } else if (mode === 'step2') {
      bodyHtml = `
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>Selamat datang</h2>
          <button type="button" class="tk-account-chip" id="switchAccountBtn" title="Ganti akun">
            <span class="tk-chip-avatar">${esc(initial)}</span>
            <span>${esc(identifier)}</span>
            <span style="font-size:11px;opacity:0.7">▾</span>
          </button>
        </div>
        <form id="step2Form" novalidate>
          <input type="${showPass ? 'text' : 'password'}" class="tk-auth-input" name="password" placeholder="Masukkan kata sandi" autocomplete="current-password" autofocus>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px;flex-wrap:wrap">
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;user-select:none">
              <input type="checkbox" id="togglePassChk" ${showPass ? 'checked' : ''} style="width:16px;height:16px;accent-color:#C8102E">
              <span>Tampilkan kata sandi</span>
            </label>
            <button type="button" class="tk-link-btn" id="toForgotBtn" style="font-size:13px;padding:0">Lupa kata sandi?</button>
          </div>
          <p class="err" id="loginError" role="alert" style="margin-top:10px"></p>
          <div class="tk-auth-actions">
            <button type="button" class="tk-link-btn" id="backStepBtn">Ganti akun</button>
            <button type="submit" class="tk-next-btn" id="loginSubmit">Masuk</button>
          </div>
        </form>
      `;
    } else if (mode === 'forgot1') {
      bodyHtml = `
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>Pemulihan Akun</h2>
          <p>Masukkan email kampus atau username untuk mendapatkan kode reset kata sandi</p>
        </div>
        <form id="forgot1Form" novalidate>
          <input type="text" class="tk-auth-input" name="identifier" placeholder="Email kampus atau username" value="${esc(identifier)}" autofocus>
          <p class="err" id="loginError" role="alert" style="margin-top:10px"></p>
          <div class="tk-auth-actions">
            <button type="button" class="tk-link-btn" id="cancelForgotBtn">Kembali ke Masuk</button>
            <button type="submit" class="tk-next-btn" id="sendCodeBtn">Kirim Kode</button>
          </div>
        </form>
      `;
    } else if (mode === 'forgot2') {
      bodyHtml = `
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>Atur Ulang Kata Sandi</h2>
          <p>Masukkan kode verifikasi 6 digit dan kata sandi barumu untuk <b>${esc(resetEmail)}</b></p>
        </div>
        ${generatedCode ? `
          <div class="tk-otp-box">
            <div>Kode verifikasi pemulihan akun (berlaku 15 menit):</div>
            <div class="tk-otp-code">${esc(generatedCode)}</div>
          </div>
        ` : ''}
        <form id="forgot2Form" style="margin-top:14px" novalidate>
          <input type="text" class="tk-auth-input" name="code" placeholder="Kode verifikasi 6 digit" maxlength="6" value="${esc(generatedCode)}" style="margin-bottom:12px">
          <input type="${showPass ? 'text' : 'password'}" class="tk-auth-input" name="new_password" placeholder="Kata sandi baru (min. 6 karakter)" autofocus>
          <label style="display:inline-flex;align-items:center;gap:8px;margin-top:12px;font-size:13.5px;cursor:pointer;user-select:none">
            <input type="checkbox" id="togglePassChk" ${showPass ? 'checked' : ''} style="width:16px;height:16px;accent-color:#C8102E">
            <span>Tampilkan kata sandi</span>
          </label>
          <p class="err" id="loginError" role="alert" style="margin-top:10px"></p>
          <div class="tk-auth-actions">
            <button type="button" class="tk-link-btn" id="cancelForgotBtn">Batal</button>
            <button type="submit" class="tk-next-btn" id="resetSubmitBtn">Simpan Sandi Baru</button>
          </div>
        </form>
      `;
    }

    shell(`<div class="tk-auth-wrap">${bodyHtml}</div>`, 'account');

    if (mode === 'step1') {
      $('#step1Form').onsubmit = e => {
        e.preventDefault();
        const val = e.currentTarget.identifier.value.trim();
        if (!val) { $('#loginError').textContent = 'Masukkan email kampus atau username terlebih dahulu.'; return; }
        identifier = val;
        mode = 'step2';
        draw();
      };
    } else if (mode === 'step2') {
      $('#switchAccountBtn').onclick = () => { mode = 'step1'; draw(); };
      $('#backStepBtn').onclick = () => { mode = 'step1'; draw(); };
      $('#toForgotBtn').onclick = () => { mode = 'forgot1'; draw(); };
      $('#togglePassChk').onchange = e => {
        const curPass = $('#step2Form').password.value;
        showPass = e.target.checked;
        draw();
        const inp = $('#step2Form').password;
        inp.value = curPass;
        inp.focus();
      };
      $('#step2Form').onsubmit = async e => {
        e.preventDefault();
        const btn = $('#loginSubmit'), errEl = $('#loginError'), password = e.currentTarget.password.value;
        if (!password) { errEl.textContent = 'Masukkan kata sandi.'; return; }

        btn.disabled = true; btn.textContent = 'Memverifikasi...'; errEl.textContent = '';
        try {
          const loginPayload = identifier.includes('@')
            ? { email: identifier.toLowerCase(), password }
            : { username: identifier, password };

          const res = await fetch('/api/v1/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(loginPayload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Kata sandi atau akun tidak cocok.');

          session = data.user;
          prevSession = null;
          localStorage.removeItem(KEY.prevSession);
          localStorage.removeItem(KEY.prevToken);
          if (data.token || data.access_token) {
            localStorage.setItem(KEY.token, data.token || data.access_token);
          }
          accountTab = 'overview';
          localStorage.setItem(KEY.session, JSON.stringify(session));
          toast(`Masuk sebagai ${session.name} (${roleLabel(session.role)})`);
          go('#/account');
        } catch (err) {
          errEl.textContent = err.message || 'Tidak dapat terhubung ke server.';
        } finally {
          btn.disabled = false; btn.textContent = 'Masuk';
        }
      };
    } else if (mode === 'forgot1') {
      $('#cancelForgotBtn').onclick = () => { mode = 'step1'; draw(); };
      $('#forgot1Form').onsubmit = async e => {
        e.preventDefault();
        const btn = $('#sendCodeBtn'), errEl = $('#loginError');
        const val = e.currentTarget.identifier.value.trim();
        if (!val) { errEl.textContent = 'Masukkan email kampus atau username.'; return; }

        identifier = val;
        btn.disabled = true; btn.textContent = 'Mengirim...'; errEl.textContent = '';
        try {
          const forgotPayload = val.includes('@')
            ? { email: val.toLowerCase() }
            : { username: val };

          const res = await fetch('/api/v1/auth/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(forgotPayload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Akun tidak ditemukan.');

          resetEmail = data.email || val;
          generatedCode = data.reset_code || '';
          toast('Kode pemulihan akun telah dibuat');
          mode = 'forgot2';
          draw();
        } catch (err) {
          errEl.textContent = err.message;
        } finally {
          btn.disabled = false; btn.textContent = 'Kirim Kode';
        }
      };
    } else if (mode === 'forgot2') {
      $('#cancelForgotBtn').onclick = () => { mode = 'step1'; draw(); };
      $('#togglePassChk').onchange = e => {
        const curCode = $('#forgot2Form').code.value;
        const curNewPass = $('#forgot2Form').new_password.value;
        showPass = e.target.checked;
        draw();
        $('#forgot2Form').code.value = curCode;
        const inp = $('#forgot2Form').new_password;
        inp.value = curNewPass;
        inp.focus();
      };
      $('#forgot2Form').onsubmit = async e => {
        e.preventDefault();
        const btn = $('#resetSubmitBtn'), errEl = $('#loginError');
        const code = e.currentTarget.code.value.trim();
        const newPassword = e.currentTarget.new_password.value;
        if (!code || newPassword.length < 6) {
          errEl.textContent = 'Masukkan kode 6 digit dan kata sandi baru minimal 6 karakter.';
          return;
        }

        btn.disabled = true; btn.textContent = 'Menyimpan...'; errEl.textContent = '';
        try {
          const res = await fetch('/api/v1/auth/reset-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: resetEmail, code, new_password: newPassword })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Gagal memperbarui kata sandi.');

          toast('Kata sandi berhasil diperbarui! Silakan masuk.');
          identifier = resetEmail;
          generatedCode = '';
          mode = 'step2';
          draw();
        } catch (err) {
          errEl.textContent = err.message;
        } finally {
          btn.disabled = false; btn.textContent = 'Simpan Sandi Baru';
        }
      };
    }
  };
  draw();
}

/* ---------------------------------------------------------
   HALAMAN DAFTAR MAHASISWA
   --------------------------------------------------------- */
function pageRegister() {
  shell(`
    <div class="tk-auth-wrap">
      <div class="tk-auth-head">
        <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
        <h2>Buat Akun Mahasiswa</h2>
        <p>Daftar untuk memantau laporan dan klaim barangmu</p>
      </div>
      <form id="regForm" novalidate>
        ${field('Nama Lengkap', '<input type="text" name="name" placeholder="Nama Mahasiswa">')}
        ${field('Email Kampus', '<input type="email" name="email" placeholder="nama@student.ac.id">')}
        ${field('Kata Sandi (min. 6 karakter)', '<input type="password" name="password" placeholder="********">')}
        <p class="err" id="regError" style="margin-top:10px"></p>
        <div class="tk-auth-actions">
          <a class="tk-link-btn" href="#/login">Sudah punya akun? Masuk</a>
          <button type="submit" class="tk-next-btn" id="regSubmit">Daftar</button>
        </div>
      </form>
    </div>
  `, 'account');

  $('#regForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.currentTarget, errEl = $('#regError'), btn = $('#regSubmit');
    errEl.textContent = ''; btn.disabled = true;
    try {
      const res = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: f.name.value.trim(), email: f.email.value.trim().toLowerCase(), password: f.password.value })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal mendaftar');
      toast('Akun berhasil dibuat! Silakan masuk.');
      go('#/login');
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  };
}

/* ---------------------------------------------------------
   HALAMAN DAFTAR BARANG + PAGINASI ALA GOOGLE (TemuuuuuKampus >)
   --------------------------------------------------------- */
const filterState = {
  lost: { q: '', cat: '', loc: '', date: '', page: 1 },
  found: { q: '', cat: '', loc: '', date: '', page: 1 }
};

function buildGooglePagination(currentPage, totalPages) {
  const maxLetters = Math.min(10, Math.max(totalPages, 4));
  const pagesToShow = Array.from({ length: maxLetters }, (_, idx) => idx + 1);

  const uColumns = pagesToShow.map(p => {
    const isActive = p === currentPage;
    const isDisabled = p > totalPages;
    return `
      <span class="g-col">
        <span class="${isActive ? 'tk-red' : 'tk-amber'}">u</span>
        ${isDisabled
          ? `<span class="g-page-link" style="opacity:0.35;cursor:default">${p}</span>`
          : `<button type="button" class="g-page-link ${isActive ? 'active' : ''}" data-gpage="${p}">${p}</button>`
        }
      </span>`;
  }).join('');

  return `
    <div class="g-pagination" aria-label="Navigasi halaman">
      <div class="g-wordmark-row">
        <span class="g-col"><span class="tk-red">T</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">e</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">m</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        ${uColumns}
        <span class="g-col"><span class="tk-red">K</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">a</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">m</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">p</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">u</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        <span class="g-col"><span class="tk-red">s</span><span class="g-page-link" style="visibility:hidden">0</span></span>
        ${currentPage < totalPages ? `
          <span class="g-col" style="margin-left:10px">
            <span class="tk-red" style="font-size:24px;line-height:1.2">&rsaquo;</span>
            <button type="button" class="g-page-link" data-gpage="${currentPage + 1}">Berikutnya</button>
          </span>` : ''}
      </div>
    </div>`;
}

async function pageList(type) {
  await syncDatabase();
  const st = filterState[type];
  const pq = sessionStorage.getItem('tk_q');
  if (pq !== null) { st.q = pq; st.page = 1; sessionStorage.removeItem('tk_q'); }
  const isLost = type === 'lost';

  shell(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:12px;flex-wrap:wrap">
      <h2 style="color:var(--primary);margin:0;">${isLost ? t('btnLost') : t('btnFound')}</h2>
      <a class="btn btn-primary btn-sm" href="#/report">${I.plus} ${t('navReport')}</a>
    </div>

    <form id="filterForm" style="margin-top:8px; margin-bottom:24px;">
      <div class="g-search-bar">
        <span style="width:18px;height:18px;color:#5f6368;display:inline-flex">${I.search}</span>
        <input type="text" name="q" placeholder="${t('searchPlaceholder')}" value="${esc(st.q)}">
        ${st.q ? `<button type="button" id="clearQBtn" style="background:none;border:none;font-size:18px;color:#70757a;cursor:pointer">&times;</button>` : ''}
        <button type="submit" class="btn btn-primary btn-sm" style="border-radius:999px">${t('btnSearch')}</button>
      </div>
      <div class="filters" style="margin-top:14px">
        <select name="cat">
          <option value="">${t('filterCat')}</option>
          ${categories.map(c => `<option value="${esc(c.id)}" ${st.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
        <select name="loc">
          <option value="">${t('filterLoc')}</option>
          ${locations.map(l => `<option value="${esc(l.id)}" ${st.loc === l.id ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}
        </select>
        <select name="date">
          <option value="">${t('filterDateAll')}</option>
          <option value="7" ${st.date === '7' ? 'selected' : ''}>${t('filterDate7')}</option>
          <option value="30" ${st.date === '30' ? 'selected' : ''}>${t('filterDate30')}</option>
        </select>
      </div>
    </form>

    <div id="results"></div>
  `, type);

  const render = () => {
    const now = Date.now();
    const allFiltered = reports
      .filter(i => i.type === type && i.status !== 'rejected')
      .filter(i => !st.q || i.title.toLowerCase().includes(st.q.toLowerCase().trim()) || i.description.toLowerCase().includes(st.q.toLowerCase().trim()))
      .filter(i => !st.cat || i.category_id === st.cat)
      .filter(i => !st.loc || i.location_id === st.loc)
      .filter(i => !st.date || (now - new Date(i.created_at)) / 864e5 <= +st.date);

    const totalPages = Math.max(1, Math.ceil(allFiltered.length / ITEMS_PER_PAGE));
    if (st.page > totalPages) st.page = totalPages;
    const startIdx = (st.page - 1) * ITEMS_PER_PAGE;
    const pageItems = allFiltered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    const results = $('#results');
    if (!allFiltered.length) {
      results.innerHTML = `
        <div class="state">
          <div class="ico">${I.search}</div>
          <h3>${t('noResults')}</h3>
          <p>${t('noResultsSub')}</p>
          <div class="stack"><button type="button" class="btn btn-ghost" id="resetAllBtn">${t('btnClearFilter')}</button></div>
        </div>`;
      $('#resetAllBtn').onclick = () => { Object.assign(st, { q: '', cat: '', loc: '', date: '', page: 1 }); pageList(type); };
      return;
    }

    const popularPills = categories.slice(0, 6).map(c => `
      <button type="button" class="g-related-pill" data-quick-cat="${esc(c.id)}">
        <span style="width:16px;height:16px;color:#5f6368;display:inline-flex">${I.search}</span>
        <span>${isLost ? 'Barang hilang' : 'Barang temuan'} <b>${esc(c.name)}</b></span>
      </button>`).join('');

    results.innerHTML = `
      <p class="hint" style="margin-bottom:14px">
        Menampilkan <b>${startIdx + 1}–${Math.min(startIdx + ITEMS_PER_PAGE, allFiltered.length)}</b> dari <b>${allFiltered.length}</b> barang ${isLost ? 'hilang' : 'temuan'} (Halaman ${st.page} dari ${totalPages})
      </p>
      <div class="item-grid">${pageItems.map(itemCard).join('')}</div>
      ${popularPills ? `
        <div class="g-related-box">
          <h3 style="font-size:17px;margin:0">Pencarian kategori terkait</h3>
          <div class="g-related-grid">${popularPills}</div>
        </div>` : ''}
      ${buildGooglePagination(st.page, totalPages)}
    `;

    bindOpen();
    document.querySelectorAll('[data-gpage]').forEach(btn => {
      btn.onclick = () => { st.page = parseInt(btn.dataset.gpage, 10) || 1; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    });
    document.querySelectorAll('[data-quick-cat]').forEach(btn => {
      btn.onclick = () => { st.cat = btn.dataset.quickCat; st.page = 1; pageList(type); };
    });
  };

  $('#filterForm').onsubmit = e => {
    e.preventDefault();
    const f = e.target;
    st.q = f.q.value; st.cat = f.cat.value; st.loc = f.loc.value; st.date = f.date.value; st.page = 1;
    render();
  };
  $('#filterForm').onchange = e => {
    if (e.target.tagName === 'SELECT') {
      const f = $('#filterForm');
      st.cat = f.cat.value; st.loc = f.loc.value; st.date = f.date.value; st.page = 1;
      render();
    }
  };
  const clearQ = $('#clearQBtn');
  if (clearQ) clearQ.onclick = () => { st.q = ''; st.page = 1; pageList(type); };
  render();
}

/* ---------------------------------------------------------
   HALAMAN DETAIL BARANG
   --------------------------------------------------------- */
async function pageItem(id) {
  await syncDatabase();
  const it = reports.find(i => i.id === id);
  if (!it) {
    return shell(`<div class="state"><div class="ico bad">${I.alert}</div><h3>Barang tidak ditemukan</h3><a class="btn btn-primary" href="#/">${t('btnBack')}</a></div>`, 'home');
  }

  const canClaim = it.type === 'found' && !['claimed', 'returned', 'rejected'].includes(it.status);

  shell(`
    <button class="btn btn-ghost" id="backBtn" style="margin-bottom:20px">${I.back} ${t('btnBack')}</button>
    <div class="photo big" style="border-radius:20px;overflow:hidden;box-shadow:var(--tk-shadow)"><img src="${getItemImage(it)}" alt="${esc(it.title)}"></div>
    <div style="margin-top:22px">
      <h2 style="margin-bottom:8px">${esc(it.title)}</h2>
      <div>${typeBadge(it.type)}${statusBadge(it.status)}</div>
    </div>
    <p style="margin-top:14px; font-size:15.5px; line-height:1.6">${esc(it.description)}</p>
    <div class="card" style="margin-top:22px;border-radius:18px">
      <div class="kv"><span>${t('lblCategory')}</span><span>${esc(it.category)}</span></div>
      <div class="kv"><span>${t('lblLocation')}</span><span>${esc(it.location)}</span></div>
      <div class="kv"><span>Pelapor</span><span>${esc(it.reporter_name || 'Pelapor Publik')}</span></div>
      <div class="kv"><span>${t('lblReportedDate')}</span><span>${fmtDate(it.created_at)}</span></div>
      <div class="kv"><span>${t('lblStatus')}</span><span>${statusBadge(it.status)}</span></div>
    </div>
    <div class="stack" style="margin-top:24px">
      ${canClaim ? `<button class="btn btn-primary" id="claimBtn">${t('btnClaim')}</button>` : ''}
      ${it.type === 'lost' ? `<a class="btn btn-soft" href="#/found">${t('btnFound')}</a>` : ''}
    </div>
  `, it.type);

  $('#backBtn').onclick = () => go('#/' + it.type);
  const c = $('#claimBtn');
  if (c) c.onclick = () => go('#/claim/' + it.id);
}

/* ---------------------------------------------------------
   HALAMAN BUAT LAPORAN
   --------------------------------------------------------- */
async function pageReport() {
  await syncDatabase();
  let type = sessionStorage.getItem('tk_type') || 'lost';
  sessionStorage.removeItem('tk_type');
  let photo = '';

  shell(`
    <h2 style="color:var(--primary); margin-bottom:6px;">${t('reportTitle')}</h2>
    <p class="sub">${t('reportSub')}</p>
    <div class="segmented" id="typeSeg" style="margin:22px 0">
      <button type="button" data-t="lost" class="${type === 'lost' ? 'active' : ''}">${t('typeLost')}</button>
      <button type="button" data-t="found" class="${type === 'found' ? 'active' : ''}">${t('typeFound')}</button>
    </div>
    <form id="repForm" class="card" style="border-radius:20px;padding:24px" novalidate>
      ${field(t('lblItemName'), `<input type="text" name="title" placeholder="Contoh: Botol Minum Hitam / KTM">`)}
      ${field(t('lblCategoryField'), `
        <select name="category_id">
          <option value="">-- Pilih Kategori --</option>
          ${categories.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}
        </select>
      `)}
      ${field(t('lblLocationField'), `
        <select name="location_id">
          <option value="">-- Pilih Lokasi --</option>
          ${locations.map(l => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('')}
        </select>
      `)}
      ${field(t('lblDesc'), `<textarea name="description" placeholder="Jelaskan ciri-ciri barang, warna, atau waktu kejadian..."></textarea>`)}
      ${field('Nama Pelapor (opsional)', `<input type="text" name="reporter_name" value="${esc(session?.name || '')}" placeholder="Nama kamu">`, false)}
      ${field('Email Kontak (opsional)', `<input type="email" name="reporter_email" value="${esc(session?.email || '')}" placeholder="email@kampus.ac.id">`, false)}
      ${field(t('lblPhoto'), `<label class="upload" for="photoIn" style="margin:0"><div id="photoPreview" style="display:contents">${I.img}<span>${t('btnAddPhoto')}</span></div><input id="photoIn" type="file" accept="image/*"></label>`, false)}
      <p class="err" id="repError" style="margin-top:12px"></p>
      <button class="btn btn-primary" id="repSubmit" style="width:100%; margin-top:16px;">${t('btnSubmitReport')}</button>
    </form>
  `, 'home');

  $('#typeSeg').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    type = b.dataset.t;
    $('#typeSeg').querySelectorAll('button').forEach(btn => btn.classList.toggle('active', btn.dataset.t === type));
  };

  $('#photoIn').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    compressImage(f, d => {
      photo = d;
      $('#photoPreview').innerHTML = `<img src="${photo}"><span>${t('btnChangePhoto')}</span>`;
    });
  };

  $('#repForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.currentTarget, errEl = $('#repError'), btn = $('#repSubmit');
    errEl.textContent = '';

    const payload = {
      type,
      title: f.title.value.trim(),
      category_id: f.category_id.value,
      location_id: f.location_id.value,
      description: f.description.value.trim(),
      reporter_name: f.reporter_name.value.trim(),
      reporter_email: f.reporter_email.value.trim(),
      image_url: photo
    };

    if (!payload.title || !payload.category_id || !payload.location_id) {
      errEl.textContent = 'Nama barang, kategori, dan lokasi wajib diisi.';
      return;
    }

    btn.disabled = true; btn.textContent = 'Menyimpan ke database...';
    try {
      const res = await fetch('/api/v1/reports', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan laporan');

      toast('Laporan berhasil disimpan ke PostgreSQL!');
      go('#/' + type);
    } catch (err) {
      errEl.textContent = err.message || 'Gagal terhubung ke server.';
    } finally {
      btn.disabled = false; btn.textContent = t('btnSubmitReport');
    }
  };
}

/* ---------------------------------------------------------
   HALAMAN KLAIM BARANG
   --------------------------------------------------------- */
async function pageClaim(id) {
  await syncDatabase();
  const it = reports.find(i => i.id === id);
  if (!it) return go('#/found');
  let evidence = '';

  shell(`
    <h2 style="color:var(--primary); margin-bottom:8px;">${t('btnClaim')}</h2>
    <div class="item-card" style="cursor:default;margin:20px 0">
      <div class="photo"><img src="${getItemImage(it)}" alt="${esc(it.title)}"></div>
      <div class="item-body"><h3>${esc(it.title)}</h3><div class="meta">${I.pin}${esc(it.location)}</div>${typeBadge(it.type)}${statusBadge(it.status)}</div>
    </div>
    <form id="claimForm" class="card" style="border-radius:20px;padding:24px" novalidate>
      ${field('Nama Lengkap', `<input type="text" name="claimant_name" value="${esc(session?.name || '')}" placeholder="Nama lengkap">`)}
      ${field('NIM / ID Mahasiswa', '<input type="text" name="student_id" placeholder="Contoh: 202400123">')}
      ${field('Email', `<input type="email" name="email" value="${esc(session?.email || '')}" placeholder="nama@kampus.ac.id">`)}
      ${field('Bukti Kepemilikan', '<textarea name="proof_description" placeholder="Sebutkan ciri khusus barang yang membuktikan milikmu..."></textarea>')}
      ${field('Foto Bukti (opsional)', `<label class="upload" for="evIn" style="margin:0"><div id="evPreview" style="display:contents">${I.img}<span>Tambah foto</span></div><input id="evIn" type="file" accept="image/*"></label>`, false)}
      <p class="err" id="claimError" style="margin-top:12px"></p>
      <button class="btn btn-primary" id="claimSubmit" style="width:100%;margin-top:16px;">Kirim Pengajuan Klaim</button>
    </form>
  `, 'found');

  $('#evIn').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    compressImage(f, d => {
      evidence = d;
      $('#evPreview').innerHTML = `<img src="${evidence}"><span>Ganti foto</span>`;
    });
  };

  $('#claimForm').onsubmit = async e => {
    e.preventDefault();
    const f = e.currentTarget, errEl = $('#claimError'), btn = $('#claimSubmit');
    errEl.textContent = ''; btn.disabled = true;

    try {
      const res = await fetch('/api/v1/claims', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          report_id: it.id,
          claimant_name: f.claimant_name.value.trim(),
          student_id: f.student_id.value.trim(),
          email: f.email.value.trim(),
          proof_description: f.proof_description.value.trim(),
          proof_image_url: evidence
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal mengirim klaim');
      toast('Klaim berhasil tersimpan ke PostgreSQL!');
      go('#/item/' + it.id);
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  };
}

/* ---------------------------------------------------------
   PORTAL AKUN TERPADU (BASE SAMA UNTUK SEMUA ROLE)
   Menu Staf & Admin selalu tampil; klik akan memicu modal password
   --------------------------------------------------------- */
async function openAccount() {
  if (!session) {
    go('#/login');
    return;
  }
  try {
    const res = await fetch('/api/v1/auth/me', {
      headers: authHeaders(),
      credentials: 'include'
    });
    if (res.ok) {
      const meData = await res.json();
      if (meData.user) {
        session = meData.user;
        localStorage.setItem(KEY.session, JSON.stringify(session));
      }
    }
    await syncDatabase();
    renderAccountPortal();
  } catch (_) {
    await syncDatabase();
    renderAccountPortal();
  }
}

function renderAccountPortal() {
  document.body.classList.add('is-studio-mode');

  const role = session?.role || 'student';
  const isStaff = role === 'petugas' || role === 'admin';
  const isAdmin = role === 'admin';

  // Pastikan tab yang aktif tidak menampilkan data sensitif jika belum terverifikasi
  if (!isStaff && (accountTab === 'all_reports' || accountTab === 'all_claims')) accountTab = 'overview';
  if (!isAdmin && (accountTab === 'users' || accountTab === 'analytics')) accountTab = 'overview';

  const q = accountSearch.toLowerCase().trim();
  const userEmail = (session?.email || '').toLowerCase();

  const myReports = reports.filter(r => (r.reporter_email || '').toLowerCase() === userEmail &&
    (!q || (r.title || '').toLowerCase().includes(q) || (r.location || '').toLowerCase().includes(q)));
  const myClaims = claims.filter(c => (c.email || '').toLowerCase() === userEmail &&
    (!q || (c.report_title || '').toLowerCase().includes(q)));

  const filteredReports = reports.filter(r => {
    const matchType =
      adminTypeFilter === 'all' ? true :
      adminTypeFilter === 'pending' ? (r.status === 'pending' || r.status === 'under_verification') :
      r.type === adminTypeFilter;
    const matchQ = !q || (r.title || '').toLowerCase().includes(q) || (r.category || '').toLowerCase().includes(q) || (r.location || '').toLowerCase().includes(q);
    return matchType && matchQ;
  });

  const filteredClaims = claims.filter(c => !q || (c.report_title || '').toLowerCase().includes(q) || (c.claimant_name || '').toLowerCase().includes(q));
  const filteredUsers = usersList.filter(u => !q || (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q) || (u.role || '').toLowerCase().includes(q));

  const pendingClaimsCount = claims.filter(c => c.status === 'pending').length;
  const lostCount = reports.filter(i => i.type === 'lost').length;
  const foundCount = reports.filter(i => i.type === 'found').length;
  const activeCount = reports.filter(i => i.status === 'pending' || i.status === 'under_verification').length;
  const claimedCount = reports.filter(i => i.status === 'claimed' || i.status === 'returned').length;

  const activeClaimList = filteredClaims.length ? filteredClaims : claims;
  if (adminClaimIdx >= activeClaimList.length) adminClaimIdx = 0;
  const currentClaim = activeClaimList[adminClaimIdx] || null;
  const userInitial = (session?.name || session?.username || 'U').trim().charAt(0).toUpperCase();

  const catCounts = {};
  reports.forEach(r => { catCounts[r.category] = (catCounts[r.category] || 0) + 1; });
  const topCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const maxCat = topCats[0]?.[1] || 1;

  const latestPersonalReport = myReports[0] || reports[0] || null;
  const overviewView = `
    <div class="tk-grid-3">
      <div class="tk-card">
        <h3>${myReports.length ? 'Laporan terbaru saya' : 'Laporan terbaru kampus'}</h3>
        ${latestPersonalReport ? `
          <div style="border-radius:12px;overflow:hidden;border:1px solid var(--tk-border);margin-bottom:14px">
            <img src="${getItemImage(latestPersonalReport)}" alt="${esc(latestPersonalReport.title)}" style="width:100%;height:165px;object-fit:cover;display:block">
            <div style="padding:11px 13px;font-weight:700;font-size:14px;display:flex;justify-content:space-between;align-items:center;gap:8px">
              <span>${esc(latestPersonalReport.title)}</span>
              ${typeBadge(latestPersonalReport.type)}
            </div>
          </div>
          <div class="tk-metric-row"><span>Kategori</span><b>${esc(latestPersonalReport.category)}</b></div>
          <div class="tk-metric-row"><span>Lokasi</span><b>${esc(latestPersonalReport.location)}</b></div>
          <div class="tk-metric-row"><span>Dilaporkan</span><b>${fmtDate(latestPersonalReport.created_at)}</b></div>
          <div class="tk-metric-row"><span>Status</span>${statusBadge(latestPersonalReport.status)}</div>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="tk-btn-primary" data-tk-tab="my_reports">Laporan saya (${myReports.length})</button>
            <a class="tk-btn-soft" href="#/item/${latestPersonalReport.id}">Detail</a>
          </div>
        ` : `
          <div style="text-align:center;padding:28px 12px">
            <p class="hint" style="margin-bottom:16px">Belum ada laporan barang yang tercatat.</p>
            <a class="tk-btn-primary" href="#/report">Buat laporan pertama</a>
          </div>
        `}
      </div>

      <div class="tk-card">
        <h3>${isStaff ? 'Ringkasan operasional kampus' : 'Ringkasan aktivitas akun'}</h3>
        <div style="font-size:12.5px;color:var(--tk-muted)">${isStaff ? 'Total laporan masuk di sistem' : 'Total laporan yang kamu buat'}</div>
        <div class="tk-big-num">${isStaff ? reports.length : myReports.length}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
          <button type="button" class="tk-btn-soft" data-tk-tab="my_reports">Laporan saya (${myReports.length})</button>
          <button type="button" class="tk-btn-soft" data-tk-tab="my_claims">Klaim saya (${myClaims.length})</button>
        </div>

        <div class="tk-st-sep"></div>
        <div style="font-weight:700;font-size:14px;margin-bottom:8px">Statistik barang kampus</div>
        <div class="tk-metric-row"><span>Barang hilang</span><b>${lostCount}</b></div>
        <div class="tk-metric-row"><span>Barang ditemukan</span><b>${foundCount}</b></div>
        <div class="tk-metric-row"><span>Aktif / Ditinjau</span><b>${activeCount}</b></div>
        <div class="tk-metric-row"><span>Sudah diklaim</span><b>${claimedCount}</b></div>

        <div class="tk-st-sep"></div>
        ${isAdmin ? `
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:13px;font-weight:700">Total pengguna terdaftar</span>
            <b>${usersList.length} akun</b>
          </div>
          <button type="button" class="tk-btn-primary" data-tk-tab="users" style="margin-top:12px;width:100%">Kelola Pengguna &amp; Role</button>
        ` : `
          <button type="button" class="tk-btn-soft" data-elevate-tab="all_reports" style="width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px">
            <span style="width:15px;height:15px;display:inline-flex">${I.lock}</span>
            <span>Masuk Mode Petugas / Admin</span>
          </button>
        `}
      </div>

      <div style="display:flex;flex-direction:column;gap:20px">
        ${isStaff ? `
          <div class="tk-card">
            <h3>
              <span>Antrean verifikasi klaim</span>
              ${activeClaimList.length ? `
                <span style="font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px">
                  <button type="button" id="prevClaimBtn" style="border:none;background:none;cursor:pointer;font-size:16px;color:inherit">&lsaquo;</button>
                  ${adminClaimIdx + 1} / ${activeClaimList.length}
                  <button type="button" id="nextClaimBtn" style="border:none;background:none;cursor:pointer;font-size:16px;color:inherit">&rsaquo;</button>
                </span>` : ''}
            </h3>
            ${currentClaim ? `
              <div style="font-weight:700;font-size:15px;margin-bottom:4px">${esc(currentClaim.report_title)}</div>
              <div style="font-size:12.5px;color:var(--tk-muted);margin-bottom:8px">Pengklaim: <b>${esc(currentClaim.claimant_name)}</b> (${esc(currentClaim.email)})</div>
              <p style="font-size:13.5px;background:var(--tk-bg);padding:10px 12px;border-radius:10px;margin:0 0 12px">${esc(currentClaim.proof_description)}</p>
              <div style="margin-bottom:12px">${statusBadge(currentClaim.status)}</div>
              ${currentClaim.status === 'pending' ? `
                <div style="display:flex;gap:8px">
                  <button type="button" class="tk-btn-primary" data-clm-status="approved" data-id="${currentClaim.id}">Setujui klaim</button>
                  <button type="button" class="tk-btn-soft" data-clm-status="rejected" data-id="${currentClaim.id}">Tolak</button>
                </div>` : `<button type="button" class="tk-btn-soft" data-tk-tab="all_claims">Semua pengajuan klaim</button>`}
            ` : `<p class="hint">Belum ada pengajuan klaim dari mahasiswa.</p>`}
          </div>
        ` : `
          <div class="tk-card">
            <h3>Status klaim terbaru saya</h3>
            ${myClaims.slice(0, 2).map(c => `
              <div style="padding:10px 0;border-bottom:1px solid var(--tk-border)">
                <div style="font-weight:700;font-size:14px">${esc(c.report_title)}</div>
                <div style="font-size:12.5px;color:var(--tk-muted);margin:4px 0 8px">${esc(c.proof_description)}</div>
                ${statusBadge(c.status)}
              </div>
            `).join('') || `<p class="hint">Kamu belum pernah mengajukan klaim barang.</p>`}
            <div style="margin-top:14px">
              <a class="tk-btn-soft" href="#/found">Cari barang temuan</a>
            </div>
          </div>
        `}

        <div class="tk-card">
          <h3>Aktivitas terbaru</h3>
          ${(isStaff ? reports : myReports).slice(0, 3).map(r => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid var(--tk-border)">
              <div style="display:flex;align-items:center;gap:10px;min-width:0">
                <img src="${getItemImage(r)}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0">
                <div style="min-width:0">
                  <div style="font-weight:600;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.title)}</div>
                  <div style="font-size:12px;color:var(--tk-muted)">${esc(r.location)} · ${fmtDate(r.created_at)}</div>
                </div>
              </div>
              ${statusBadge(r.status)}
            </div>`).join('') || '<p class="hint">Belum ada aktivitas tercatat.</p>'}
        </div>
      </div>
    </div>
  `;

  const myReportsView = `
    <div class="tk-table-wrap">
      <table class="tk-table">
        <thead>
          <tr><th>Barang</th><th>Tipe</th><th>Kategori &amp; Lokasi</th><th>Status</th><th>Tanggal</th><th>Tindakan</th></tr>
        </thead>
        <tbody>
          ${myReports.map(r => `
            <tr>
              <td>
                <div class="tk-item-cell">
                  <img class="tk-thumb" src="${getItemImage(r)}" alt="${esc(r.title)}">
                  <div>
                    <div style="font-weight:700">${esc(r.title)}</div>
                    <div style="font-size:12px;color:var(--tk-muted);max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.description)}</div>
                  </div>
                </div>
              </td>
              <td>${typeBadge(r.type)}</td>
              <td><div><b>${esc(r.category)}</b></div><div style="font-size:12px;color:var(--tk-muted)">${esc(r.location)}</div></td>
              <td>${statusBadge(r.status)}</td>
              <td style="white-space:nowrap">${fmtDate(r.created_at)}</td>
              <td><a class="tk-btn-soft" href="#/item/${r.id}">Lihat Detail</a></td>
            </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--tk-muted)">Kamu belum membuat laporan barang.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const myClaimsView = `
    <div class="tk-table-wrap">
      <table class="tk-table">
        <thead>
          <tr><th>Barang Diklaim</th><th>Bukti Kepemilikan</th><th>Status</th><th>Tanggal</th><th>Tindakan</th></tr>
        </thead>
        <tbody>
          ${myClaims.map(c => `
            <tr>
              <td><b>${esc(c.report_title)}</b></td>
              <td style="max-width:340px">${esc(c.proof_description)}</td>
              <td>${statusBadge(c.status)}</td>
              <td style="white-space:nowrap">${fmtDate(c.created_at)}</td>
              <td><a class="tk-btn-soft" href="#/item/${c.report_id}">Lihat Barang</a></td>
            </tr>`).join('') || `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--tk-muted)">Kamu belum mengajukan klaim barang.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const allReportsTableView = `
    <div class="tk-chip-bar">
      <button type="button" class="tk-filter-chip ${adminTypeFilter === 'all' ? 'active' : ''}" data-type-chip="all">Semua (${reports.length})</button>
      <button type="button" class="tk-filter-chip ${adminTypeFilter === 'lost' ? 'active' : ''}" data-type-chip="lost">Barang Hilang (${lostCount})</button>
      <button type="button" class="tk-filter-chip ${adminTypeFilter === 'found' ? 'active' : ''}" data-type-chip="found">Barang Temuan (${foundCount})</button>
      <button type="button" class="tk-filter-chip ${adminTypeFilter === 'pending' ? 'active' : ''}" data-type-chip="pending">Aktif / Ditinjau (${activeCount})</button>
    </div>
    <div class="tk-table-wrap">
      <table class="tk-table">
        <thead>
          <tr><th>Barang</th><th>Tipe</th><th>Kategori &amp; Lokasi</th><th>Pelapor</th><th>Status</th><th>Tindakan</th></tr>
        </thead>
        <tbody>
          ${filteredReports.map(r => `
            <tr>
              <td>
                <div class="tk-item-cell">
                  <img class="tk-thumb" src="${getItemImage(r)}" alt="${esc(r.title)}">
                  <div>
                    <div style="font-weight:700">${esc(r.title)}</div>
                    <div style="font-size:12px;color:var(--tk-muted);max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.description)}</div>
                  </div>
                </div>
              </td>
              <td>${typeBadge(r.type)}</td>
              <td><div><b>${esc(r.category)}</b></div><div style="font-size:12px;color:var(--tk-muted)">${esc(r.location)}</div></td>
              <td><div style="font-size:13px">${esc(r.reporter_name || 'Pelapor')}</div><div style="font-size:11.5px;color:var(--tk-muted)">${fmtDate(r.created_at)}</div></td>
              <td>${statusBadge(r.status)}</td>
              <td>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="tk-btn-soft" data-rep-status="under_verification" data-id="${r.id}">Aktifkan</button>
                  <button type="button" class="tk-btn-soft" data-rep-status="closed" data-id="${r.id}">Selesai</button>
                  ${isAdmin ? `<button type="button" class="tk-btn-soft" style="color:#C8102E" data-rep-del="${r.id}">Hapus</button>` : ''}
                </div>
              </td>
            </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--tk-muted)">Tidak ada laporan barang yang cocok.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const allClaimsTableView = `
    <div class="tk-table-wrap">
      <table class="tk-table">
        <thead>
          <tr><th>Barang Diklaim</th><th>Pengklaim</th><th>Bukti Kepemilikan</th><th>Status</th><th>Tindakan</th></tr>
        </thead>
        <tbody>
          ${filteredClaims.map(c => `
            <tr>
              <td><b>${esc(c.report_title)}</b></td>
              <td><div>${esc(c.claimant_name)}</div><div style="font-size:12px;color:var(--tk-muted)">${esc(c.email)}</div></td>
              <td style="max-width:300px">${esc(c.proof_description)}</td>
              <td>${statusBadge(c.status)}</td>
              <td>
                ${c.status === 'pending' ? `
                  <div style="display:flex;gap:6px">
                    <button type="button" class="tk-btn-primary" data-clm-status="approved" data-id="${c.id}">Setujui</button>
                    <button type="button" class="tk-btn-soft" data-clm-status="rejected" data-id="${c.id}">Tolak</button>
                  </div>` : '<span class="hint">Sudah diproses</span>'}
              </td>
            </tr>`).join('') || `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--tk-muted)">Belum ada data klaim.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const usersTableView = `
    <div class="tk-table-wrap">
      <table class="tk-table">
        <thead>
          <tr><th>Nama Pengguna</th><th>Email / Username</th><th>Role Saat Ini</th><th>Terdaftar</th><th>Ubah Hak Akses (Role)</th></tr>
        </thead>
        <tbody>
          ${filteredUsers.map(u => `
            <tr>
              <td><b>${esc(u.name || '-')}</b></td>
              <td>
                <div>${esc(u.email)}</div>
                ${u.username ? `<div style="font-size:12px;color:var(--tk-muted)">@${esc(u.username)}</div>` : ''}
              </td>
              <td>${roleBadge(u.role)}</td>
              <td style="white-space:nowrap">${fmtDate(u.created_at)}</td>
              <td>
                ${u.id === session.id
                  ? `<span class="hint" style="font-size:12.5px">Akun sedang aktif</span>`
                  : `<select class="tk-btn-soft" data-role-select="${u.id}" style="padding:6px 10px;cursor:pointer">
                      <option value="student" ${u.role === 'student' ? 'selected' : ''}>Mahasiswa (student)</option>
                      <option value="petugas" ${u.role === 'petugas' ? 'selected' : ''}>Petugas (petugas)</option>
                      <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin (admin)</option>
                    </select>`
                }
              </td>
            </tr>`).join('') || `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--tk-muted)">Belum ada data pengguna.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const analyticsView = `
    <div class="tk-grid-3">
      <div class="tk-card">
        <h3>Distribusi kategori laporan</h3>
        ${topCats.length ? topCats.map(([cName, cnt]) => `
          <div style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:4px">
              <span>${esc(cName)}</span><b>${cnt} laporan</b>
            </div>
            <div class="tk-bar-track"><div class="tk-bar-fill" style="width:${Math.round((cnt / maxCat) * 100)}%"></div></div>
          </div>`).join('') : '<p class="hint">Belum ada data kategori.</p>'}
      </div>
      <div class="tk-card">
        <h3>Rasio penyelesaian</h3>
        <div class="tk-metric-row"><span>Total laporan masuk</span><b>${reports.length}</b></div>
        <div class="tk-metric-row"><span>Sedang aktif / dicari</span><b>${activeCount}</b></div>
        <div class="tk-metric-row"><span>Berhasil diklaim / kembali</span><b>${claimedCount}</b></div>
        <div class="tk-metric-row"><span>Total pengajuan klaim</span><b>${claims.length}</b></div>
      </div>
      <div class="tk-card">
        <h3>Komposisi akun sistem</h3>
        <div class="tk-metric-row"><span>Mahasiswa (student)</span><b>${usersList.filter(u => u.role === 'student').length}</b></div>
        <div class="tk-metric-row"><span>Petugas Kampus (petugas)</span><b>${usersList.filter(u => u.role === 'petugas').length}</b></div>
        <div class="tk-metric-row"><span>Administrator (admin)</span><b>${usersList.filter(u => u.role === 'admin').length}</b></div>
      </div>
    </div>
  `;

  const tabTitles = {
    overview: 'Ringkasan akun saya',
    my_reports: 'Laporan barang saya',
    my_claims: 'Riwayat klaim saya',
    all_reports: 'Kelola seluruh laporan kampus',
    all_claims: 'Verifikasi klaim mahasiswa',
    users: 'Manajemen pengguna & hak akses',
    analytics: 'Analitik sistem TemuKampus'
  };

  let activeContent = overviewView;
  if (accountTab === 'my_reports') activeContent = myReportsView;
  else if (accountTab === 'my_claims') activeContent = myClaimsView;
  else if (accountTab === 'all_reports' && isStaff) activeContent = allReportsTableView;
  else if (accountTab === 'all_claims' && isStaff) activeContent = allClaimsTableView;
  else if (accountTab === 'users' && isAdmin) activeContent = usersTableView;
  else if (accountTab === 'analytics' && isAdmin) activeContent = analyticsView;

  const lockIcon = `<span class="tk-lock-badge" title="Perlu verifikasi password">${I.lock}</span>`;

  $('#app').innerHTML = `
    <div class="tk-studio">
      <header class="tk-st-header">
        <div class="tk-st-left">
          <button type="button" class="tk-st-burger" id="tkSidebarToggle" aria-label="Menu">${I.menu}</button>
          <a class="tk-wordmark" href="#/account" style="font-size:22px">
            <span>TemuKampus</span>
            <span class="tk-studio-pill">${roleLabel(role)}</span>
          </a>
        </div>

        <div class="tk-st-search">
          ${I.search}
          <input type="text" id="tkSearchInput" placeholder="Cari di portal akun..." value="${esc(accountSearch)}">
        </div>

        <div class="tk-st-right">
          ${!isStaff ? `
            <button type="button" class="tk-elevate-pill" data-elevate-tab="all_reports">
              ${I.lock} <span>Mode Admin</span>
            </button>
          ` : prevSession ? `
            <button type="button" class="tk-st-pill" id="headerRestoreBtn" title="Kembali ke sesi mahasiswa tanpa login ulang">
              ${I.switchUser} <span>Kembali ke ${esc(prevSession.name)}</span>
            </button>
          ` : ''}
          <a class="tk-st-pill" href="#/report">${I.plus} <span>Laporkan</span></a>
          <button type="button" class="tk-st-avatar-btn" id="tkAvatarMenuBtn" title="Menu Akun">${esc(userInitial)}</button>

          <div class="tk-account-menu" id="tkAccountMenu">
            <div class="tk-am-head">
              <div class="tk-st-avatar-btn" style="width:36px;height:36px;cursor:default">${esc(userInitial)}</div>
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.name)}</div>
                <div style="font-size:12px;color:var(--tk-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.email || session.username)}</div>
                <div style="margin-top:4px">${roleBadge(role)}</div>
              </div>
            </div>
            <a class="tk-am-item" href="#/">${I.home} <span>Beranda Publik</span></a>
            ${!isStaff ? `<button type="button" class="tk-am-item" data-elevate-tab="all_reports">${I.lock} <span>Buka Mode Petugas / Admin</span></button>` : ''}
            ${prevSession ? `<button type="button" class="tk-am-item" id="menuRestoreBtn">${I.switchUser} <span>Kembali ke ${esc(prevSession.name)}</span></button>` : ''}
            <button type="button" class="tk-am-item" data-theme-toggle>${themeToggleContent()}</button>
            <button type="button" class="tk-am-item" data-logout style="color:#C8102E">${I.out} <span>Keluar</span></button>
          </div>
        </div>
      </header>

      <div class="tk-st-body">
        <aside class="tk-st-sidebar" id="tkSidebar">
          <div class="tk-st-profile">
            <div class="tk-st-avatar-lg">${esc(userInitial)}</div>
            <div style="font-size:14px;font-weight:700">${esc(session.name)}</div>
            <div style="font-size:12px;color:var(--tk-muted);margin:2px 0 6px">${esc(session.email || session.username)}</div>
            ${roleBadge(role)}
          </div>

          <div class="tk-st-section-lbl">Akun Saya</div>
          <button type="button" class="tk-st-nav ${accountTab === 'overview' ? 'active' : ''}" data-tk-tab="overview">
            <span class="tk-st-nav-label">${I.grid} <span>Ringkasan</span></span>
          </button>
          <button type="button" class="tk-st-nav ${accountTab === 'my_reports' ? 'active' : ''}" data-tk-tab="my_reports">
            <span class="tk-st-nav-label">${I.list} <span>Laporan Saya</span></span>
            ${myReports.length ? `<span class="tk-nav-badge" style="background:#e5e7eb;color:#111827">${myReports.length}</span>` : ''}
          </button>
          <button type="button" class="tk-st-nav ${accountTab === 'my_claims' ? 'active' : ''}" data-tk-tab="my_claims">
            <span class="tk-st-nav-label">${I.checkCircle} <span>Klaim Saya</span></span>
            ${myClaims.length ? `<span class="tk-nav-badge" style="background:#e5e7eb;color:#111827">${myClaims.length}</span>` : ''}
          </button>

          <div class="tk-st-sep"></div>
          <div class="tk-st-section-lbl">Operasional Kampus</div>
          <button type="button" class="tk-st-nav ${accountTab === 'all_reports' ? 'active' : ''}" ${isStaff ? 'data-tk-tab="all_reports"' : 'data-elevate-tab="all_reports"'}>
            <span class="tk-st-nav-label">${I.shield} <span>Semua Laporan</span></span>
            ${!isStaff ? lockIcon : ''}
          </button>
          <button type="button" class="tk-st-nav ${accountTab === 'all_claims' ? 'active' : ''}" ${isStaff ? 'data-tk-tab="all_claims"' : 'data-elevate-tab="all_claims"'}>
            <span class="tk-st-nav-label">${I.found} <span>Verifikasi Klaim</span></span>
            ${isStaff ? (pendingClaimsCount ? `<span class="tk-nav-badge">${pendingClaimsCount}</span>` : '') : lockIcon}
          </button>

          <div class="tk-st-sep"></div>
          <div class="tk-st-section-lbl">Khusus Administrator</div>
          <button type="button" class="tk-st-nav ${accountTab === 'users' ? 'active' : ''}" ${isAdmin ? 'data-tk-tab="users"' : 'data-elevate-admin="users"'}>
            <span class="tk-st-nav-label">${I.users} <span>Kelola Pengguna</span></span>
            ${!isAdmin ? lockIcon : ''}
          </button>
          <button type="button" class="tk-st-nav ${accountTab === 'analytics' ? 'active' : ''}" ${isAdmin ? 'data-tk-tab="analytics"' : 'data-elevate-admin="analytics"'}>
            <span class="tk-st-nav-label">${I.chart} <span>Analitik Kampus</span></span>
            ${!isAdmin ? lockIcon : ''}
          </button>

          <div class="tk-st-sep"></div>
          <a class="tk-st-nav" href="#/"><span class="tk-st-nav-label">${I.home} <span>Beranda Publik</span></span></a>
          ${prevSession ? `<button type="button" class="tk-st-nav" id="sidebarRestoreBtn"><span class="tk-st-nav-label">${I.switchUser} <span>Kembali ke Mahasiswa</span></span></button>` : ''}
          <button type="button" class="tk-st-nav" data-logout style="color:#C8102E"><span class="tk-st-nav-label">${I.out} <span>Keluar</span></span></button>
        </aside>

        <main class="tk-st-main">
          <div class="tk-st-head">
            <h1>${tabTitles[accountTab] || 'Portal Akun'}</h1>
            <a class="tk-btn-primary" href="#/report">+ Buat laporan baru</a>
          </div>
          ${activeContent}
        </main>
      </div>
    </div>
  `;

  $('#tkSidebarToggle').onclick = () => $('#tkSidebar').classList.toggle('open');
  $('#tkAvatarMenuBtn').onclick = e => { e.stopPropagation(); $('#tkAccountMenu').classList.toggle('open'); };
  document.onclick = () => $('#tkAccountMenu')?.classList.remove('open');

  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.onclick = toggleTheme);
  document.querySelectorAll('[data-logout]').forEach(btn => btn.onclick = logout);
  document.querySelectorAll('[data-tk-tab]').forEach(btn => { btn.onclick = () => { accountTab = btn.dataset.tkTab; renderAccountPortal(); }; });
  document.querySelectorAll('[data-type-chip]').forEach(btn => { btn.onclick = () => { adminTypeFilter = btn.dataset.typeChip; renderAccountPortal(); }; });

  // Tombol pembuka modal verifikasi password di tempat
  document.querySelectorAll('[data-elevate-tab]').forEach(btn => {
    btn.onclick = () => openStaffElevationModal(btn.dataset.elevateTab, false);
  });
  document.querySelectorAll('[data-elevate-admin]').forEach(btn => {
    btn.onclick = () => openStaffElevationModal(btn.dataset.elevateAdmin, true);
  });

  // Tombol kembali ke sesi mahasiswa dalam 1 klik
  ['#headerRestoreBtn', '#menuRestoreBtn', '#sidebarRestoreBtn'].forEach(sel => {
    const el = $(sel);
    if (el) el.onclick = restorePreviousAccount;
  });

  $('#tkSearchInput').oninput = e => {
    accountSearch = e.target.value;
    renderAccountPortal();
    const inp = $('#tkSearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  const prevBtn = $('#prevClaimBtn');
  if (prevBtn) prevBtn.onclick = () => { adminClaimIdx = (adminClaimIdx - 1 + activeClaimList.length) % activeClaimList.length; renderAccountPortal(); };
  const nextBtn = $('#nextClaimBtn');
  if (nextBtn) nextBtn.onclick = () => { adminClaimIdx = (adminClaimIdx + 1) % activeClaimList.length; renderAccountPortal(); };

  document.querySelectorAll('[data-rep-status]').forEach(b => b.onclick = async () => {
    const res = await fetch(`/api/v1/admin/reports/${b.dataset.id}`, {
      method: 'PATCH', headers: authHeaders({ 'Content-Type': 'application/json' }), credentials: 'include',
      body: JSON.stringify({ status: b.dataset.repStatus })
    });
    if (res.ok) { toast('Status laporan diperbarui'); await syncDatabase(); renderAccountPortal(); }
  });

  document.querySelectorAll('[data-rep-del]').forEach(b => b.onclick = async () => {
    const res = await fetch(`/api/v1/admin/reports/${b.dataset.repDel}`, {
      method: 'PATCH', headers: authHeaders({ 'Content-Type': 'application/json' }), credentials: 'include',
      body: JSON.stringify({ action: 'delete' })
    });
    if (res.ok) { toast('Laporan dihapus dari database'); await syncDatabase(); renderAccountPortal(); }
  });

  document.querySelectorAll('[data-clm-status]').forEach(b => b.onclick = async () => {
    const res = await fetch(`/api/v1/admin/claims/${b.dataset.id}`, {
      method: 'PATCH', headers: authHeaders({ 'Content-Type': 'application/json' }), credentials: 'include',
      body: JSON.stringify({ status: b.dataset.clmStatus })
    });
    if (res.ok) { toast('Status klaim diperbarui'); await syncDatabase(); renderAccountPortal(); }
  });

  document.querySelectorAll('[data-role-select]').forEach(sel => sel.onchange = async () => {
    const userId = sel.dataset.roleSelect;
    const newRole = sel.value;
    const res = await fetch(`/api/v1/admin/users/${userId}/role`, {
      method: 'PATCH', headers: authHeaders({ 'Content-Type': 'application/json' }), credentials: 'include',
      body: JSON.stringify({ role: newRole })
    });
    if (res.ok) {
      toast(`Hak akses diperbarui menjadi ${roleLabel(newRole)}`);
      await syncDatabase();
      renderAccountPortal();
    } else {
      toast('Gagal mengubah hak akses');
    }
  });
}

/* ---------------------------------------------------------
   ROUTER
   --------------------------------------------------------- */
function route() {
  const h = location.hash || '#/';
  const [, path, arg] = h.match(/^#\/([^/]*)\/?(.*)$/) || [];
  switch (path) {
    case '': return pageHome();
    case 'login': return pageLogin();
    case 'register': return pageRegister();
    case 'lost': return pageList('lost');
    case 'found': return pageList('found');
    case 'item': return pageItem(arg);
    case 'report': return pageReport();
    case 'claim': return pageClaim(arg);
    case 'account':
    case 'dashboard':
    case 'admin': return openAccount();
    default: return pageHome();
  }
}

window.addEventListener('hashchange', route);
route();