/* =========================================================
   TemuKampus – Lost & Found Kampus
   Admin Portal + Public Lost & Found Board
   ========================================================= */

const translations = {
  id: {
    navHome: 'Beranda', navLost: 'Hilang', navFound: 'Ditemukan', navAccount: 'Dashboard',
    navReport: 'Laporkan Barang', navDashboard: 'Dashboard Admin', navLogin: 'Masuk Admin', navLogout: 'Keluar',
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
    navHome: 'Home', navLost: 'Lost', navFound: 'Found', navAccount: 'Dashboard',
    navReport: 'Report Item', navDashboard: 'Admin Dashboard', navLogin: 'Admin Login', navLogout: 'Logout',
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
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
};

function injectUnifiedStyles() {
  if (document.getElementById('tk-unified-style')) return;
  const st = document.createElement('style');
  st.id = 'tk-unified-style';
  st.textContent = `
    .desktop-menu a:not(.btn-nav-cta) {
      background: transparent !important;
      border-radius: 8px;
      padding: 8px 12px;
      transition: color .15s ease, background .15s ease;
    }
    .desktop-menu a:not(.btn-nav-cta):hover {
      background: rgba(200, 16, 46, 0.06) !important;
      color: #C8102E !important;
    }
    .desktop-menu a:not(.btn-nav-cta).active {
      color: #C8102E !important;
      font-weight: 700;
    }

    body.is-auth-page main {
      max-width: 100% !important;
      width: 100% !important;
      margin: 0 !important;
      padding: 32px 16px 56px !important;
      min-height: calc(100vh - 112px);
      display: flex;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(circle at 12% 18%, rgba(200, 16, 46, 0.08), transparent 38%),
        radial-gradient(circle at 88% 82%, rgba(200, 16, 46, 0.07), transparent 40%),
        var(--bg, #f4f6f9) !important;
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
    }

    .tk-auth-split {
      width: 100%;
      max-width: 860px;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      background: var(--card, #ffffff);
      color: var(--text, #111827);
      border: 1px solid var(--border, #e5e7eb);
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 20px 48px rgba(15, 23, 42, 0.10);
    }
    .tk-auth-aside {
      background: linear-gradient(145deg, #C8102E 0%, #89091e 100%);
      color: #ffffff;
      padding: 36px 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
    }
    .tk-auth-aside-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.25);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      width: fit-content;
    }
    .tk-auth-aside-badge svg { width: 14px; height: 14px; }
    .tk-auth-aside h3 {
      margin: 14px 0 8px;
      font-size: 24px;
      font-weight: 800;
      line-height: 1.25;
      color: #ffffff;
    }
    .tk-auth-aside p {
      margin: 0;
      font-size: 13.5px;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.88);
    }
    .tk-auth-perks {
      display: grid;
      gap: 10px;
      margin-top: 18px;
      font-size: 13px;
    }
    .tk-auth-perk {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.10);
      padding: 9px 12px;
      border-radius: 12px;
    }
    .tk-auth-perk svg { width: 16px; height: 16px; flex-shrink: 0; }
    .tk-auth-main {
      padding: 36px 32px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    @media (max-width: 780px) {
      .tk-auth-split { grid-template-columns: 1fr; max-width: 440px; }
      .tk-auth-aside { padding: 24px 22px; }
      .tk-auth-perks { display: none; }
      .tk-auth-main { padding: 28px 22px; }
    }

    .tk-auth-head {
      text-align: center;
      margin-bottom: 22px;
    }
    .tk-auth-head h2 {
      margin: 10px 0 6px;
      font-size: 22px;
      font-weight: 800;
    }
    .tk-auth-head p {
      margin: 0;
      font-size: 13.5px;
      color: var(--tk-muted, #6b7280);
    }
    .tk-auth-notice {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
      border-radius: 10px;
      padding: 9px 12px;
      font-size: 12.5px;
      font-weight: 600;
      margin-bottom: 16px;
      text-align: center;
    }
    .tk-btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: #C8102E;
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 11px 20px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      transition: background .15s ease, transform .1s ease;
    }
    .tk-btn-primary:hover { background: #a50d26; }
    .tk-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .tk-btn-primary svg { width: 16px; height: 16px; }
    .tk-btn-soft {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: var(--bg, #f3f4f6);
      color: var(--text, #111827);
      border: 1px solid var(--border, #e5e7eb);
      border-radius: 10px;
      padding: 10px 16px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .tk-btn-soft:hover { border-color: #C8102E; color: #C8102E; }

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
    .tk-am-head {
      display: flex; align-items: center; gap: 10px;
      padding: 10px; border-bottom: 1px solid var(--border, #e5e7eb); margin-bottom: 4px;
    }
    .tk-am-item {
      display: flex; align-items: center; gap: 10px; width: 100%;
      padding: 10px 12px; border: none; background: transparent;
      color: var(--text, #111827); font-size: 13.5px; font-weight: 600;
      border-radius: 10px; text-decoration: none; text-align: left; cursor: pointer;
    }
    .tk-am-item:hover { background: var(--bg, #f3f4f6); }
    .tk-am-item svg { width: 16px; height: 16px; flex-shrink: 0; }

    .tk-portal-grid {
      display: grid;
      grid-template-columns: 240px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }
    @media (max-width: 820px) {
      .tk-portal-grid { grid-template-columns: 1fr; }
    }

    .tk-role-pill {
      display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px;
      font-size: 11px; font-weight: 700; letter-spacing: .2px;
    }
    .tk-role-student { background: #eff6ff; color: #1d4ed8; }
    .tk-role-petugas { background: #fef3c7; color: #b45309; }
    .tk-role-admin { background: #fee2e2; color: #b91c1c; }
    .tk-pickup-pill {
      margin-top: 6px; font-family: monospace; font-weight: 800; font-size: 12.5px;
      color: #C8102E; background: #fef2f2; border: 1px solid #fecaca;
      padding: 3px 8px; border-radius: 6px; display: inline-block;
    }
    .tk-secret-box {
      margin-top: 6px; padding: 8px 10px; border-radius: 8px;
      background: #fffbeb; border: 1px solid #fde68a; color: #92400e; font-size: 12px;
    }
    .tk-modal-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, .55);
      backdrop-filter: blur(3px); z-index: 2000;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      animation: tkFadeIn .15s ease;
    }
    .tk-modal-card {
      width: 100%; max-width: 440px; background: var(--card, #fff); color: var(--text, #111827);
      border: 1px solid var(--border, #e5e7eb); border-radius: 20px;
      box-shadow: 0 24px 48px rgba(0,0,0,.24); padding: 24px;
      max-height: 90vh; overflow-y: auto;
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
  token: 'tk_token'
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
let handoversList = [];
let usersList = [];
let session = (() => { try { return JSON.parse(localStorage.getItem(KEY.session)); } catch { return null; } })();

let accountTab = 'overview';
let adminTypeFilter = 'all';
let accountSearch = '';
let postLoginRedirect = '';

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

function clearLocalSession() {
  session = null;
  claims = [];
  handoversList = [];
  usersList = [];
  accountTab = 'overview';
  localStorage.removeItem(KEY.session);
  localStorage.removeItem(KEY.token);
}

async function syncDatabase() {
  try {
    const isStaffOrAdmin = session?.role === 'petugas' || session?.role === 'admin';
    const reqs = [
      fetch('/api/v1/categories', { headers: authHeaders(), credentials: 'include' }),
      fetch('/api/v1/locations', { headers: authHeaders(), credentials: 'include' }),
      fetch('/api/v1/reports', { headers: authHeaders(), credentials: 'include' }),
      session ? fetch('/api/v1/claims', { headers: authHeaders(), credentials: 'include' }) : Promise.resolve(null),
      isStaffOrAdmin ? fetch('/api/v1/staff/handovers', { headers: authHeaders(), credentials: 'include' }) : Promise.resolve(null),
      session?.role === 'admin' ? fetch('/api/v1/admin/users', { headers: authHeaders(), credentials: 'include' }) : Promise.resolve(null)
    ];

    const [catRes, locRes, repRes, clmRes, hndRes, usrRes] = await Promise.all(reqs);
    if (catRes?.ok) categories = await catRes.json();
    if (locRes?.ok) locations = await locRes.json();
    if (repRes?.ok) reports = await repRes.json();
    claims = clmRes?.ok ? await clmRes.json() : [];
    handoversList = hndRes?.ok ? await hndRes.json() : [];
    usersList = usrRes?.ok ? await usrRes.json() : [];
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
    need_more_proof: ['b-pending', 'Butuh Bukti Tambahan'],
    approved: ['b-found', 'Disetujui'],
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
  document.body.classList.toggle('is-auth-page', nav === 'auth');
  const isAccountNav = nav === 'account' || nav === 'auth';
  const navItems = [
    ['home', '#/', t('navHome'), I.home],
    ['lost', '#/lost', t('navLost'), I.lost],
    ['found', '#/found', t('navFound'), I.found],
    ['account', accountRoute(), t('navAccount'), I.user]
  ];
  const userInitial = (session?.name || session?.username || 'A').trim().charAt(0).toUpperCase();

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
              <button type="button" class="tk-pub-avatar-btn" id="pubAvatarBtn" title="Dashboard Admin">${esc(userInitial)}</button>
              <div class="tk-pub-dropdown" id="pubAvatarMenu">
                <div class="tk-am-head">
                  <div class="tk-pub-avatar-btn" style="cursor:default;flex-shrink:0">${esc(userInitial)}</div>
                  <div style="min-width:0">
                    <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.name)}</div>
                    <div style="font-size:12px;color:var(--tk-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(session.username || session.email)}</div>
                    <div style="margin-top:4px">${roleBadge(session.role)}</div>
                  </div>
                </div>
                <a class="tk-am-item" href="#/account">${I.grid} <span>${t('navDashboard')}</span></a>
                <button type="button" class="tk-am-item" data-theme-toggle>${themeToggleContent()}</button>
                <button type="button" class="tk-am-item" data-logout style="color:#C8102E">${I.out} <span>${t('navLogout')}</span></button>
              </div>
            </div>
          ` : `<a href="#/login" class="${isAccountNav ? 'active' : ''}">${t('navLogin')}</a>`}
        </nav>
        <button class="icon-btn mobile-toggle" id="menuBtn">${I.menu}</button>
      </div>
    </header>

    <nav class="mobile-menu" id="menu">
      <a href="#/">${I.home} ${t('navHome')}</a>
      <a href="#/report">${I.plus} ${t('navReport')}</a>
      <a href="${accountRoute()}">${I.shield} ${session ? t('navDashboard') : t('navLogin')}</a>
      ${session ? `<button data-logout>${I.out} ${t('navLogout')}</button>` : ''}
      <button type="button" data-theme-toggle>${themeToggleContent()}</button>
    </nav>

    <main>${content}</main>
    
    <nav class="bottom-nav">
      ${navItems.map(([k, h, l, ic]) => `<a class="nav-item ${(k === 'account' ? isAccountNav : nav === k) ? 'active' : ''}" href="${h}">${ic}<span>${l}</span></a>`).join('')}
    </nav>`;

  $('#menuBtn').onclick = e => { e.stopPropagation(); $('#menu').classList.toggle('open'); };
  const pubAvatarBtn = $('#pubAvatarBtn');
  if (pubAvatarBtn) {
    pubAvatarBtn.onclick = e => { e.stopPropagation(); $('#pubAvatarMenu').classList.toggle('open'); };
  }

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
  try {
    await fetch('/api/v1/auth/logout', { method: 'POST', headers: authHeaders(), credentials: 'include' });
  } catch {}
  clearLocalSession();
  toast('Berhasil keluar dari sesi');
  go('#/login');
}

/* ---------------------------------------------------------
   MODAL PETUGAS / ADMIN: PENERIMAAN FISIK & PENYIMPANAN BARANG
   --------------------------------------------------------- */
function openStaffReceiveModal(report) {
  document.getElementById('tkReceiveModal')?.remove();
  const modal = document.createElement('div');
  modal.id = 'tkReceiveModal';
  modal.className = 'tk-modal-backdrop';
  modal.innerHTML = `
    <div class="tk-modal-card" role="dialog" aria-modal="true">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <span class="tk-role-pill tk-role-admin" style="margin-bottom:6px">Penyimpanan Barang</span>
          <h3 style="margin:0;font-size:18px">Terima &amp; Simpan Barang</h3>
        </div>
        <button type="button" id="closeRecvBtn" style="border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--tk-muted)">&times;</button>
      </div>
      <p style="font-size:13px;color:var(--tk-muted);margin:0 0 14px">
        Barang: <b>${esc(report.title)}</b><br>
        Data ciri rahasia dan lokasi loker hanya terlihat oleh pengelola.
      </p>
      <form id="recvForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>Lokasi Penyimpanan (Loker / Rak) <span class="req">*</span></label>
          <input type="text" name="storage_location" value="${esc(report.storage_location || '')}" placeholder="Contoh: Loker A-03 Pos Keamanan">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>Kondisi Fisik Barang</label>
          <input type="text" name="item_condition" value="${esc(report.item_condition || '')}" placeholder="Contoh: Baik, layar mulus, tanpa goresan">
        </div>
        <div class="field" style="margin-bottom:8px">
          <label>Catatan / Ciri Rahasia (Internal Verifikasi)</label>
          <textarea name="secret_notes" rows="3" placeholder="Contoh: Berisi KTM atas nama Budi NIM 202400123">${esc(report.secret_notes || '')}</textarea>
        </div>
        <p class="err" id="recvErr" style="margin:6px 0 0;font-size:13px"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
          <button type="button" class="tk-btn-soft" id="cancelRecvBtn">Batal</button>
          <button type="submit" class="tk-btn-primary" id="submitRecvBtn">Simpan Penerimaan</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.remove();
  $('#closeRecvBtn', modal).onclick = close;
  $('#cancelRecvBtn', modal).onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };

  $('#recvForm', modal).onsubmit = async e => {
    e.preventDefault();
    const storage_location = e.currentTarget.storage_location.value.trim();
    const item_condition = e.currentTarget.item_condition.value.trim();
    const secret_notes = e.currentTarget.secret_notes.value.trim();
    const errEl = $('#recvErr', modal);
    const btn = $('#submitRecvBtn', modal);

    if (!storage_location) {
      errEl.textContent = 'Lokasi penyimpanan barang wajib diisi.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Menyimpan...';
    errEl.textContent = '';

    try {
      const res = await fetch(`/api/v1/staff/reports/${report.id}/receive`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ storage_location, item_condition, secret_notes })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal mencatat penerimaan barang.');

      close();
      toast('Penerimaan & lokasi penyimpanan berhasil dicatat');
      await syncDatabase();
      renderAccountPortal();
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Simpan Penerimaan';
    }
  };
}

/* ---------------------------------------------------------
   MODAL SERAH TERIMA BARANG & VERIFIKASI KODE
   --------------------------------------------------------- */
function openHandoverModal(claim) {
  document.getElementById('tkHandoverModal')?.remove();
  const rep = reports.find(r => r.id === claim.report_id);
  const modal = document.createElement('div');
  modal.id = 'tkHandoverModal';
  modal.className = 'tk-modal-backdrop';
  modal.innerHTML = `
    <div class="tk-modal-card" role="dialog" aria-modal="true">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <span class="tk-role-pill tk-role-admin" style="margin-bottom:6px">Serah Terima Fisik</span>
          <h3 style="margin:0;font-size:18px">Verifikasi &amp; Penyerahan Barang</h3>
        </div>
        <button type="button" id="closeHndBtn" style="border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--tk-muted)">&times;</button>
      </div>
      <div class="tk-secret-box" style="margin-bottom:14px">
        <b>Barang:</b> ${esc(claim.report_title)}<br>
        <b>Lokasi Rak:</b> ${esc(rep?.storage_location || '-')}<br>
        <b>Pengklaim Disetujui:</b> ${esc(claim.claimant_name)} (NIM: ${esc(claim.student_id || '-')})
      </div>
      <form id="handoverForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>Nama Penerima <span class="req">*</span></label>
          <input type="text" name="recipient_name" value="${esc(claim.claimant_name)}">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>NIM Penerima (Cocokkan dengan KTM) <span class="req">*</span></label>
          <input type="text" name="recipient_nim" placeholder="Masukkan NIM dari KTM fisik" value="${esc(claim.student_id || '')}">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>Kode Pengambilan Sekali Pakai <span class="req">*</span></label>
          <input type="text" name="pickup_code" placeholder="Contoh: TK-XXXXXX" style="text-transform:uppercase;font-family:monospace;font-weight:700">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>Catatan Serah Terima</label>
          <input type="text" name="notes" placeholder="Contoh: KTM fisik sesuai, barang diterima dalam kondisi baik">
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;margin-bottom:8px">
          <input type="checkbox" name="ktm_verified" style="width:16px;height:16px">
          Saya sudah memeriksa KTM fisik dan mencocokkan identitas penerima.
        </label>
        <p class="err" id="hndErr" style="margin:6px 0 0;font-size:13px"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
          <button type="button" class="tk-btn-soft" id="cancelHndBtn">Batal</button>
          <button type="submit" class="tk-btn-primary" id="submitHndBtn">Selesaikan Serah Terima</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.remove();
  $('#closeHndBtn', modal).onclick = close;
  $('#cancelHndBtn', modal).onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };

  $('#handoverForm', modal).onsubmit = async e => {
    e.preventDefault();
    const recipient_name = e.currentTarget.recipient_name.value.trim();
    const recipient_nim = e.currentTarget.recipient_nim.value.trim();
    const pickup_code = e.currentTarget.pickup_code.value.trim().toUpperCase();
    const notes = e.currentTarget.notes.value.trim();
    const ktm_verified = e.currentTarget.ktm_verified.checked;
    const errEl = $('#hndErr', modal);
    const btn = $('#submitHndBtn', modal);

    if (!recipient_name || !recipient_nim || !pickup_code) {
      errEl.textContent = 'Nama penerima, NIM, dan kode pengambilan wajib diisi.';
      return;
    }
    if (!ktm_verified) {
      errEl.textContent = 'Centang verifikasi KTM fisik terlebih dahulu.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Memproses...';
    errEl.textContent = '';

    try {
      const res = await fetch('/api/v1/staff/handovers', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          claim_id: claim.id,
          recipient_name,
          recipient_nim,
          pickup_code,
          ktm_verified,
          storage_location: rep?.storage_location || '',
          notes
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal menyelesaikan serah terima.');

      close();
      toast('Serah terima selesai! Status barang diperbarui menjadi Dikembalikan.');
      await syncDatabase();
      renderAccountPortal();
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Selesaikan Serah Terima';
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
   HALAMAN LOGIN ADMINISTRATOR (1 HALAMAN: USERNAME + PASSWORD)
   --------------------------------------------------------- */
function pageLogin() {
  let showPass = false;
  const redirectHint = postLoginRedirect === '#/report'
    ? `<div class="tk-auth-notice">Masuk sebagai administrator terlebih dahulu untuk mengakses formulir laporan.</div>`
    : '';

  shell(`
    <div class="tk-auth-split">
      <aside class="tk-auth-aside">
        <div>
          <span class="tk-auth-aside-badge">${I.shield} Portal Administrator</span>
          <h3>Dashboard Pengelola TemuKampus.</h3>
          <p>Sistem manajemen pelaporan, moderasi barang hilang-temuan, verifikasi klaim, dan serah terima civitas UKWMS.</p>
          <div class="tk-auth-perks">
            <div class="tk-auth-perk">${I.lock} <span>Autentikasi terenkripsi bcrypt &amp; sesi cookie HttpOnly 12 jam</span></div>
            <div class="tk-auth-perk">${I.shield} <span>Kontrol penuh laporan, lokasi, kategori, tag, &amp; klaim</span></div>
            <div class="tk-auth-perk">${I.found} <span>Audit serah terima barang dengan kode verifikasi</span></div>
          </div>
        </div>
        <div style="font-size:12px;opacity:.8">One Campus &middot; Lost &amp; Found System</div>
      </aside>
      <div class="tk-auth-main">
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>Login Administrator</h2>
          <p>Masukkan username dan kata sandi administrator</p>
        </div>
        ${redirectHint}
        <form id="adminLoginForm" novalidate>
          <div class="field" style="margin-bottom:14px">
            <label>Username <span class="req">*</span></label>
            <input type="text" name="username" placeholder="Masukkan username administrator" autocomplete="username" autofocus>
          </div>
          <div class="field" style="margin-bottom:10px">
            <label>Kata Sandi <span class="req">*</span></label>
            <input type="password" name="password" id="adminPassInp" placeholder="Masukkan kata sandi" autocomplete="current-password">
          </div>
          <div style="margin-bottom:14px">
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--tk-muted);cursor:pointer">
              <input type="checkbox" id="toggleShowPass" style="width:15px;height:15px"> Tampilkan kata sandi
            </label>
          </div>
          <p class="err" id="loginErr" style="margin:0 0 12px"></p>
          <button type="submit" class="tk-btn-primary" id="submitLoginBtn" style="width:100%">Masuk ke Dashboard</button>
        </form>
      </div>
    </div>
  `, 'auth');

  $('#toggleShowPass').onchange = e => {
    showPass = e.target.checked;
    const inp = $('#adminPassInp');
    if (inp) inp.type = showPass ? 'text' : 'password';
  };

  $('#adminLoginForm').onsubmit = async e => {
    e.preventDefault();
    const username = e.currentTarget.username.value.trim();
    const password = e.currentTarget.password.value;
    const errEl = $('#loginErr');
    const btn = $('#submitLoginBtn');

    if (!username || !password) {
      errEl.textContent = 'Username dan kata sandi wajib diisi.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Memverifikasi...';
    errEl.textContent = '';

    try {
      const payload = username.includes('@')
        ? { email: username.toLowerCase(), password }
        : { username, password };

      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Username atau kata sandi salah.');

      session = data.user;
      localStorage.setItem(KEY.session, JSON.stringify(session));
      if (data.token || data.access_token) {
        localStorage.setItem(KEY.token, data.token || data.access_token);
      }

      accountTab = 'overview';
      toast(`Selamat datang, ${session.name}`);
      const nextRoute = postLoginRedirect || '#/account';
      postLoginRedirect = '';
      go(nextRoute);
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Masuk ke Dashboard';
    }
  };
}

/* ---------------------------------------------------------
   HALAMAN DAFTAR BARANG HILANG / TEMUAN
   --------------------------------------------------------- */
async function pageList(type) {
  await syncDatabase();
  let q = sessionStorage.getItem('tk_q') || '';
  sessionStorage.removeItem('tk_q');
  let cat = '';
  let loc = '';
  let days = '';
  let page = 1;

  const isLost = type === 'lost';
  shell(`
    <div class="section-title" style="margin-top:8px">
      <h2>${isLost ? t('btnLost') : t('btnFound')}</h2>
      <a class="btn btn-primary" style="width:auto;padding:10px 16px" href="#/report">${I.plus} ${t('navReport')}</a>
    </div>
    <div class="card" style="margin:14px 0 20px">
      <div class="search" style="margin-bottom:12px">${I.search}<input type="text" id="fQuery" value="${esc(q)}" placeholder="${t('searchPlaceholder')}"></div>
      <div class="btn-row" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
        <select id="fCat"><option value="">${t('filterCat')}</option>${categories.map(c => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</select>
        <select id="fLoc"><option value="">${t('filterLoc')}</option>${locations.map(l => `<option value="${esc(l.name)}">${esc(l.name)}</option>`).join('')}</select>
        <select id="fDate">
          <option value="">${t('filterDateAll')}</option>
          <option value="7">${t('filterDate7')}</option>
          <option value="30">${t('filterDate30')}</option>
        </select>
        <button type="button" class="btn btn-soft" id="fReset">${t('btnClearFilter')}</button>
      </div>
    </div>
    <div id="listGrid" class="item-grid"></div>
    <div id="listPager" style="display:flex;justify-content:center;gap:8px;margin-top:22px"></div>
  `, isLost ? 'lost' : 'found');

  const render = () => {
    const now = Date.now();
    const filtered = reports.filter(r => {
      if (r.type !== type || r.status === 'rejected') return false;
      if (q && !`${r.title} ${r.description} ${r.location} ${r.category}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat && r.category !== cat) return false;
      if (loc && r.location !== loc) return false;
      if (days) {
        const diffDays = (now - new Date(r.created_at).getTime()) / (1000 * 3600 * 24);
        if (diffDays > Number(days)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (page > totalPages) page = totalPages;
    const slice = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

    $('#listGrid').innerHTML = slice.length
      ? slice.map(itemCard).join('')
      : `<div class="card" style="grid-column:1/-1;text-align:center;padding:32px"><h3>${t('noResults')}</h3><p class="hint">${t('noResultsSub')}</p></div>`;

    $('#listPager').innerHTML = totalPages > 1
      ? Array.from({ length: totalPages }, (_, idx) => {
          const p = idx + 1;
          return `<button type="button" class="btn ${p === page ? 'btn-primary' : 'btn-soft'}" style="width:auto;padding:8px 14px" data-page="${p}">${p}</button>`;
        }).join('')
      : '';

    bindOpen();
    document.querySelectorAll('[data-page]').forEach(b => b.onclick = () => { page = Number(b.dataset.page); render(); });
  };

  $('#fQuery').oninput = e => { q = e.target.value; page = 1; render(); };
  $('#fCat').onchange = e => { cat = e.target.value; page = 1; render(); };
  $('#fLoc').onchange = e => { loc = e.target.value; page = 1; render(); };
  $('#fDate').onchange = e => { days = e.target.value; page = 1; render(); };
  $('#fReset').onclick = () => {
    q = ''; cat = ''; loc = ''; days = ''; page = 1;
    $('#fQuery').value = ''; $('#fCat').value = ''; $('#fLoc').value = ''; $('#fDate').value = '';
    render();
  };

  render();
}

/* ---------------------------------------------------------
   HALAMAN DETAIL BARANG + PENGAJUAN KLAIM
   --------------------------------------------------------- */
async function pageDetail(id) {
  await syncDatabase();
  const it = reports.find(r => r.id === id);
  if (!it) {
    shell(`<div class="card" style="text-align:center;padding:32px"><h3>Barang tidak ditemukan</h3><a class="btn btn-soft" style="margin-top:14px;width:auto" href="#/">${t('btnBack')}</a></div>`, 'home');
    return;
  }

  let proofImgData = '';
  const canClaim = it.type === 'found' && it.status === 'under_verification';
  const isStaffOrAdmin = session?.role === 'petugas' || session?.role === 'admin';

  shell(`
    <a class="btn btn-soft" style="width:auto;margin-bottom:16px" href="#/${it.type === 'lost' ? 'lost' : 'found'}">${I.back} ${t('btnBack')}</a>
    <div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;align-items:start">
      <div class="photo" style="border-radius:14px;overflow:hidden;border:1px solid var(--border)">
        <img src="${getItemImage(it)}" alt="${esc(it.title)}" style="width:100%;max-height:360px;object-fit:cover;display:block">
      </div>
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${typeBadge(it.type)}${statusBadge(it.status)}</div>
        <h2 style="margin:0 0 12px">${esc(it.title)}</h2>
        <p style="line-height:1.6;margin:0 0 16px">${esc(it.description)}</p>
        <div style="display:grid;gap:8px;font-size:14px;padding:14px;background:var(--bg);border-radius:12px">
          <div><b>${t('lblCategory')}:</b> ${esc(it.category)}</div>
          <div><b>${t('lblLocation')}:</b> ${esc(it.location)}</div>
          <div><b>${t('lblReportedDate')}:</b> ${fmtDate(it.created_at)}</div>
          ${it.item_condition ? `<div><b>Kondisi:</b> ${esc(it.item_condition)}</div>` : ''}
          ${isStaffOrAdmin && it.storage_location ? `<div><b>Lokasi Penyimpanan:</b> ${esc(it.storage_location)}</div>` : ''}
          ${isStaffOrAdmin && it.secret_notes ? `<div class="tk-secret-box"><b>Catatan Rahasia (Internal):</b> ${esc(it.secret_notes)}</div>` : ''}
        </div>

        ${canClaim ? `
          <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border)">
            <h3 style="margin:0 0 8px">${t('btnClaim')}</h3>
            <form id="claimForm" novalidate>
              <div class="field" style="margin-bottom:10px">
                <label>Nama Lengkap Pengklaim <span class="req">*</span></label>
                <input type="text" name="claimant_name" value="${esc(session?.name || '')}" placeholder="Contoh: Budi Santoso">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>NIM Mahasiswa <span class="req">*</span></label>
                <input type="text" name="student_id" placeholder="Contoh: 202400123">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>Email Aktif <span class="req">*</span></label>
                <input type="email" name="email" value="${esc(session?.email || '')}" placeholder="nama@student.ac.id">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>Bukti Kepemilikan / Ciri Khusus <span class="req">*</span></label>
                <textarea name="proof_description" rows="3" placeholder="Jelaskan ciri spesifik yang hanya diketahui pemilik (isi barang, nomor seri, stiker, wallpaper, dll)"></textarea>
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>Foto Bukti Pendukung (opsional)</label>
                <input type="file" id="proofPhotoInp" accept="image/*">
              </div>
              <p class="err" id="claimErr"></p>
              <button type="submit" class="btn btn-primary" id="submitClaimBtn">Kirim Pengajuan Klaim</button>
            </form>
          </div>
        ` : ''}
      </div>
    </div>
  `, it.type === 'lost' ? 'lost' : 'found');

  const proofPhotoInp = $('#proofPhotoInp');
  if (proofPhotoInp) {
    proofPhotoInp.onchange = e => {
      const f = e.target.files?.[0];
      if (f) compressImage(f, dataUrl => { proofImgData = dataUrl; toast('Foto bukti siap diunggah'); });
    };
  }

  const claimForm = $('#claimForm');
  if (claimForm) {
    claimForm.onsubmit = async e => {
      e.preventDefault();
      const claimant_name = e.currentTarget.claimant_name.value.trim();
      const student_id = e.currentTarget.student_id.value.trim();
      const email = e.currentTarget.email.value.trim();
      const proof_description = e.currentTarget.proof_description.value.trim();
      const errEl = $('#claimErr');
      const btn = $('#submitClaimBtn');

      if (!claimant_name || !student_id || !email || !proof_description) {
        errEl.textContent = 'Nama, NIM, email, dan deskripsi bukti kepemilikan wajib diisi.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Mengirim...';
      errEl.textContent = '';

      try {
        const res = await fetch('/api/v1/claims', {
          method: 'POST',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          credentials: 'include',
          body: JSON.stringify({
            report_id: it.id,
            claimant_name,
            student_id,
            email,
            proof_description,
            proof_image_url: proofImgData
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Gagal mengirim klaim.');

        toast('Klaim berhasil dikirim untuk diverifikasi Admin!');
        if (session) {
          accountTab = 'all_claims';
          go('#/account');
        } else {
          go('#/found');
        }
      } catch (err) {
        errEl.textContent = err.message;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Kirim Pengajuan Klaim';
      }
    };
  }
}

/* ---------------------------------------------------------
   HALAMAN BUAT LAPORAN BARANG HILANG / TEMUAN
   --------------------------------------------------------- */
async function pageReport() {
  await syncDatabase();
  let imgData = '';
  const isStaffOrAdmin = session?.role === 'petugas' || session?.role === 'admin';

  shell(`
    <div style="max-width:640px;margin:0 auto">
      <h2>${t('reportTitle')}</h2>
      <p class="hint" style="margin-bottom:18px">${t('reportSub')}</p>
      <form class="card" id="reportForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>Jenis Laporan <span class="req">*</span></label>
          <select name="type" id="repTypeSel">
            <option value="lost">${t('typeLost')}</option>
            <option value="found">${t('typeFound')}</option>
          </select>
        </div>
        ${field(t('lblItemName'), `<input type="text" name="title" placeholder="Contoh: Dompet Kulit Cokelat / KTM / Tumbler">`)}
        ${field(t('lblCategoryField'), `<select name="category_id">${categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>`)}
        ${field(t('lblLocationField'), `<select name="location_id">${locations.map(l => `<option value="${l.id}">${esc(l.name)}</option>`).join('')}</select>`)}
        ${field(t('lblDesc'), `<textarea name="description" rows="3" placeholder="Deskripsikan warna, merek, dan lokasi spesifik kejadian"></textarea>`)}
        <div class="field" style="margin-bottom:12px">
          <label>Tag Barang (pisahkan dengan koma, opsional)</label>
          <input type="text" name="tags" placeholder="Contoh: dompet, kulit, cokelat">
        </div>
        ${field('Nama Pelapor', `<input type="text" name="reporter_name" value="${esc(session?.name || '')}" placeholder="Nama lengkap pelapor">`)}
        ${field('Email / Kontak Pelapor', `<input type="email" name="reporter_email" value="${esc(session?.email || '')}" placeholder="nama@student.ac.id">`)}

        ${isStaffOrAdmin ? `
          <div style="padding:14px;background:var(--bg);border-radius:12px;margin-bottom:14px">
            <div style="font-size:12px;font-weight:700;color:#C8102E;margin-bottom:10px">DATA INTERNAL ADMINISTRATOR</div>
            <div class="field" style="margin-bottom:10px">
              <label>Lokasi Penyimpanan (Loker / Rak)</label>
              <input type="text" name="storage_location" placeholder="Contoh: Loker A-03 Pos Keamanan">
            </div>
            <div class="field" style="margin-bottom:10px">
              <label>Kondisi Fisik Barang</label>
              <input type="text" name="item_condition" placeholder="Contoh: Baik, lengkap">
            </div>
            <div class="field">
              <label>Catatan / Ciri Rahasia (Tersembunyi dari Publik)</label>
              <textarea name="secret_notes" rows="2" placeholder="Detail rahasia untuk verifikasi klaim"></textarea>
            </div>
          </div>
        ` : ''}

        <div class="field" style="margin-bottom:16px">
          <label>${t('lblPhoto')}</label>
          <input type="file" id="repPhotoInp" accept="image/*">
          <div id="repPhotoPreview" style="margin-top:8px"></div>
        </div>

        <p class="err" id="repErr"></p>
        <button type="submit" class="btn btn-primary" id="submitRepBtn">${t('btnSubmitReport')}</button>
      </form>
    </div>
  `, 'home');

  $('#repPhotoInp').onchange = e => {
    const f = e.target.files?.[0];
    if (f) {
      compressImage(f, dataUrl => {
        imgData = dataUrl;
        $('#repPhotoPreview').innerHTML = `<img src="${dataUrl}" style="max-height:140px;border-radius:10px;border:1px solid var(--border)">`;
      });
    }
  };

  $('#reportForm').onsubmit = async e => {
    e.preventDefault();
    const fd = e.currentTarget;
    const type = fd.type.value;
    const title = fd.title.value.trim();
    const category_id = fd.category_id.value;
    const location_id = fd.location_id.value;
    const description = fd.description.value.trim();
    const tags = fd.tags.value.split(',').map(x => x.trim()).filter(Boolean);
    const reporter_name = fd.reporter_name.value.trim();
    const reporter_email = fd.reporter_email.value.trim();
    const storage_location = fd.storage_location ? fd.storage_location.value.trim() : '';
    const item_condition = fd.item_condition ? fd.item_condition.value.trim() : '';
    const secret_notes = fd.secret_notes ? fd.secret_notes.value.trim() : '';
    const errEl = $('#repErr');
    const btn = $('#submitRepBtn');

    if (!title || !description || !reporter_name) {
      errEl.textContent = 'Nama barang, deskripsi, dan nama pelapor wajib diisi.';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Mengirim...';
    errEl.textContent = '';

    try {
      const res = await fetch('/api/v1/reports', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          type,
          title,
          category_id,
          location_id,
          description,
          tags,
          storage_location,
          item_condition,
          secret_notes,
          image_url: imgData,
          reporter_name,
          reporter_email
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan laporan');

      toast('Laporan berhasil dikirim!');
      if (session) {
        accountTab = 'all_reports';
        go('#/account');
      } else {
        go(type === 'lost' ? '#/lost' : '#/found');
      }
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = t('btnSubmitReport');
    }
  };
}

/* ---------------------------------------------------------
   DASHBOARD ADMIN (DENGAN VALIDASI SESI KE BACKEND)
   --------------------------------------------------------- */
async function openAccount() {
  try {
    const res = await fetch('/api/v1/auth/me', {
      headers: authHeaders(),
      credentials: 'include'
    });
    if (!res.ok) {
      clearLocalSession();
      toast('Sesi berakhir atau tidak valid. Silakan masuk kembali.');
      go('#/login');
      return;
    }
    const data = await res.json();
    if (!data.user) {
      clearLocalSession();
      go('#/login');
      return;
    }
    session = data.user;
    localStorage.setItem(KEY.session, JSON.stringify(session));
  } catch {
    clearLocalSession();
    toast('Gagal memverifikasi sesi ke server.');
    go('#/login');
    return;
  }

  await syncDatabase();
  renderAccountPortal();
}

function renderAccountPortal() {
  if (!session) {
    go('#/login');
    return;
  }

  const isAdmin = session.role === 'admin';
  const isPetugas = session.role === 'petugas';
  const isStaffOrAdmin = isAdmin || isPetugas;

  const filteredReports = reports.filter(r => {
    if (adminTypeFilter !== 'all' && r.type !== adminTypeFilter) return false;
    if (accountSearch && !`${r.title} ${r.location} ${r.category} ${r.reporter_name}`.toLowerCase().includes(accountSearch.toLowerCase())) return false;
    return true;
  });

  const filteredClaims = claims.filter(c => {
    if (accountSearch && !`${c.report_title} ${c.claimant_name} ${c.student_id} ${c.proof_description}`.toLowerCase().includes(accountSearch.toLowerCase())) return false;
    return true;
  });

  const navButtons = [
    ['overview', I.grid, 'Ringkasan Dashboard'],
    ...(isStaffOrAdmin ? [
      ['all_reports', I.box, 'Kelola & Terima Barang'],
      ['all_claims', I.shield, 'Verifikasi Klaim'],
      ['handovers', I.found, 'Riwayat Serah Terima']
    ] : []),
    ...(isAdmin ? [['users', I.users, 'Kelola Pengguna']] : [])
  ];

  let mainPanel = '';
  if (accountTab === 'overview') {
    const pendingReportsCount = reports.filter(r => r.status === 'pending').length;
    const pendingClaimsCount = claims.filter(c => c.status === 'pending' || c.status === 'need_more_proof').length;

    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
        <div>
          <h2 style="margin:0 0 4px">Dashboard Administrator</h2>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${roleBadge(session.role)}
            <span class="hint">${esc(session.name)} (${esc(session.username || session.email)})</span>
          </div>
        </div>
        <a class="tk-btn-primary" href="#/report">${I.plus} Tambah Laporan</a>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:14px;margin-bottom:24px">
        <div class="card">
          <div class="hint">Total Laporan Barang</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px">${reports.length}</div>
        </div>
        <div class="card">
          <div class="hint">Menunggu Review</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#b45309">${pendingReportsCount}</div>
        </div>
        <div class="card">
          <div class="hint">Klaim Perlu Verifikasi</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#C8102E">${pendingClaimsCount}</div>
        </div>
        <div class="card">
          <div class="hint">Total Serah Terima</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#15803d">${handoversList.length}</div>
        </div>
      </div>
    `;
  } else if (accountTab === 'all_reports' && isStaffOrAdmin) {
    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <h2 style="margin:0">Kelola &amp; Penerimaan Barang</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <select id="admTypeSel" style="padding:8px 12px;border-radius:10px">
            <option value="all" ${adminTypeFilter === 'all' ? 'selected' : ''}>Semua Tipe</option>
            <option value="found" ${adminTypeFilter === 'found' ? 'selected' : ''}>Barang Temuan</option>
            <option value="lost" ${adminTypeFilter === 'lost' ? 'selected' : ''}>Barang Hilang</option>
          </select>
          <input type="text" id="accSearchInp" value="${esc(accountSearch)}" placeholder="Cari barang / pelapor..." style="padding:8px 12px;border-radius:10px">
        </div>
      </div>

      <div class="card" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              <th style="padding:10px">Barang &amp; Detail Internal</th>
              <th style="padding:10px">Tipe</th>
              <th style="padding:10px">Status</th>
              <th style="padding:10px">Aksi Administrator</th>
            </tr>
          </thead>
          <tbody>
            ${filteredReports.map(r => `
              <tr style="border-bottom:1px solid var(--border);vertical-align:top">
                <td style="padding:10px">
                  <a href="#/item/${r.id}" style="font-weight:700">${esc(r.title)}</a>
                  <div class="hint">${esc(r.category)} &middot; ${esc(r.location)} &middot; Pelapor: ${esc(r.reporter_name)}</div>
                  ${r.storage_location ? `<div class="tk-secret-box"><b>Rak/Loker:</b> ${esc(r.storage_location)}${r.secret_notes ? `<br><b>Ciri Rahasia:</b> ${esc(r.secret_notes)}` : ''}</div>` : ''}
                </td>
                <td style="padding:10px">${typeBadge(r.type)}</td>
                <td style="padding:10px">
                  ${statusBadge(r.status)}
                  ${r.type === 'found' ? `<div style="font-size:11.5px;margin-top:4px;color:${r.received_by_staff ? '#15803d' : '#b45309'}">${r.received_by_staff ? '&#10003; Diterima di Pos' : 'Belum diterima fisik'}</div>` : ''}
                </td>
                <td style="padding:10px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${r.type === 'found' && r.status !== 'returned' ? `<button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px" data-recv-id="${r.id}">Terima &amp; Simpan</button>` : ''}
                    ${isAdmin && r.status === 'pending' ? `<button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-rep-status="under_verification" data-rep-id="${r.id}">Publikasikan</button>` : ''}
                    ${isAdmin ? `<button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px;color:#C8102E" data-rep-del="${r.id}">Hapus</button>` : ''}
                  </div>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="4" style="padding:20px;text-align:center" class="hint">Tidak ada data laporan.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  } else if (accountTab === 'all_claims' && isStaffOrAdmin) {
    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <h2 style="margin:0">Verifikasi Klaim &amp; Serah Terima</h2>
        <input type="text" id="accSearchInp" value="${esc(accountSearch)}" placeholder="Cari barang / NIM / pengklaim..." style="padding:8px 12px;border-radius:10px">
      </div>

      <div class="card" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              <th style="padding:10px">Barang</th>
              <th style="padding:10px">Pengklaim</th>
              <th style="padding:10px">Bukti Kepemilikan</th>
              <th style="padding:10px">Status</th>
              <th style="padding:10px">Tindakan</th>
            </tr>
          </thead>
          <tbody>
            ${filteredClaims.map(c => `
              <tr style="border-bottom:1px solid var(--border);vertical-align:top">
                <td style="padding:10px;font-weight:700">${esc(c.report_title)}</td>
                <td style="padding:10px">
                  <b>${esc(c.claimant_name)}</b><br>
                  <span class="hint">NIM: ${esc(c.student_id || '-')}</span><br>
                  <span class="hint">${esc(c.email)}</span>
                </td>
                <td style="padding:10px;max-width:280px">${esc(c.proof_description)}</td>
                <td style="padding:10px">
                  ${statusBadge(c.status)}
                  ${c.pickup_code ? `<br><span class="tk-pickup-pill">${esc(c.pickup_code)}</span>` : ''}
                  ${c.pickup_code_used ? `<div style="font-size:11.5px;color:#15803d;margin-top:4px">&#10003; Sudah Diserahkan</div>` : ''}
                </td>
                <td style="padding:10px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${isAdmin && (c.status === 'pending' || c.status === 'need_more_proof') ? `
                      <button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-clm-act="approved" data-clm-id="${c.id}">Setujui</button>
                      <button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px" data-clm-act="need_more_proof" data-clm-id="${c.id}">Minta Bukti</button>
                      <button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px;color:#C8102E" data-clm-act="rejected" data-clm-id="${c.id}">Tolak</button>
                    ` : ''}
                    ${c.status === 'approved' && !c.pickup_code_used ? `
                      <button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-hnd-id="${c.id}">Serah Terima</button>
                    ` : ''}
                  </div>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="5" style="padding:20px;text-align:center" class="hint">Belum ada data klaim.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  } else if (accountTab === 'handovers' && isStaffOrAdmin) {
    mainPanel = `
      <h2 style="margin:0 0 14px">Riwayat Serah Terima Barang</h2>
      <div class="card" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              <th style="padding:10px">Barang</th>
              <th style="padding:10px">Penerima &amp; NIM</th>
              <th style="padding:10px">Lokasi Asal</th>
              <th style="padding:10px">Petugas / Admin</th>
              <th style="padding:10px">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            ${handoversList.map(h => `
              <tr style="border-bottom:1px solid var(--border)">
                <td style="padding:10px;font-weight:700">${esc(h.item_title)}</td>
                <td style="padding:10px">${esc(h.recipient_name)} (${esc(h.recipient_nim)})</td>
                <td style="padding:10px">${esc(h.storage_location || '-')}</td>
                <td style="padding:10px">${esc(h.staff_name)}</td>
                <td style="padding:10px">${fmtDate(h.handover_date)}</td>
              </tr>
            `).join('') || `<tr><td colspan="5" style="padding:20px;text-align:center" class="hint">Belum ada riwayat serah terima.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  } else if (accountTab === 'users' && isAdmin) {
    mainPanel = `
      <h2 style="margin:0 0 14px">Kelola Pengguna</h2>
      <div class="card" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              <th style="padding:10px">Nama</th>
              <th style="padding:10px">Username / Email</th>
              <th style="padding:10px">Role Saat Ini</th>
              <th style="padding:10px">Ubah Role</th>
            </tr>
          </thead>
          <tbody>
            ${usersList.map(u => `
              <tr style="border-bottom:1px solid var(--border)">
                <td style="padding:10px;font-weight:700">${esc(u.name || '-')}</td>
                <td style="padding:10px">${esc(u.username || u.email)}</td>
                <td style="padding:10px">${roleBadge(u.role)}</td>
                <td style="padding:10px">
                  <select data-user-role="${u.id}" style="padding:6px 10px;border-radius:8px">
                    <option value="student" ${u.role === 'student' ? 'selected' : ''}>Mahasiswa</option>
                    <option value="petugas" ${u.role === 'petugas' ? 'selected' : ''}>Petugas</option>
                    <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin</option>
                  </select>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="4" style="padding:20px;text-align:center" class="hint">Tidak ada data pengguna.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  shell(`
    <div class="tk-portal-grid">
      <aside class="card" style="padding:12px">
        <div style="padding:8px 10px 14px;border-bottom:1px solid var(--border);margin-bottom:8px">
          <div style="font-weight:800;font-size:15px">${esc(session.name)}</div>
          <div style="margin-top:4px">${roleBadge(session.role)}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          ${navButtons.map(([tabKey, icon, label]) => `
            <button type="button" class="tk-am-item ${accountTab === tabKey ? 'active' : ''}" data-acc-tab="${tabKey}" style="${accountTab === tabKey ? 'background:rgba(200,16,46,.1);color:#C8102E;font-weight:700' : ''}">
              ${icon} <span>${label}</span>
            </button>
          `).join('')}
          <button type="button" class="tk-am-item" data-logout style="color:#C8102E;margin-top:8px">${I.out} <span>${t('navLogout')}</span></button>
        </div>
      </aside>
      <section style="min-width:0">${mainPanel}</section>
    </div>
  `, 'account');

  document.querySelectorAll('[data-acc-tab]').forEach(btn => {
    btn.onclick = () => {
      accountTab = btn.dataset.accTab;
      renderAccountPortal();
    };
  });

  const admTypeSel = $('#admTypeSel');
  if (admTypeSel) admTypeSel.onchange = e => { adminTypeFilter = e.target.value; renderAccountPortal(); };

  const accSearchInp = $('#accSearchInp');
  if (accSearchInp) {
    accSearchInp.oninput = e => {
      accountSearch = e.target.value;
      renderAccountPortal();
      const restored = $('#accSearchInp');
      if (restored) { restored.focus(); restored.setSelectionRange(accountSearch.length, accountSearch.length); }
    };
  }

  document.querySelectorAll('[data-recv-id]').forEach(btn => {
    btn.onclick = () => {
      const rep = reports.find(x => x.id === btn.dataset.recvId);
      if (rep) openStaffReceiveModal(rep);
    };
  });

  document.querySelectorAll('[data-rep-status]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.repId;
      const status = btn.dataset.repStatus;
      const res = await fetch(`/api/v1/admin/reports/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || 'Gagal memperbarui status'); return; }
      toast('Status laporan berhasil diperbarui');
      await syncDatabase();
      renderAccountPortal();
    };
  });

  document.querySelectorAll('[data-rep-del]').forEach(btn => {
    btn.onclick = async () => {
      if (!confirm('Hapus laporan ini secara permanen?')) return;
      const id = btn.dataset.repDel;
      const res = await fetch(`/api/v1/admin/reports/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ action: 'delete' })
      });
      if (res.ok) {
        toast('Laporan dihapus');
        await syncDatabase();
        renderAccountPortal();
      }
    };
  });

  document.querySelectorAll('[data-clm-act]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.clmId;
      const status = btn.dataset.clmAct;
      const admin_notes = prompt('Catatan verifikasi untuk pengklaim (opsional):') || '';
      const res = await fetch(`/api/v1/admin/claims/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status, admin_notes })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || 'Gagal memperbarui klaim'); return; }
      toast(data.pickup_code ? `Klaim disetujui! Kode Ambil: ${data.pickup_code}` : 'Status klaim diperbarui');
      await syncDatabase();
      renderAccountPortal();
    };
  });

  document.querySelectorAll('[data-hnd-id]').forEach(btn => {
    btn.onclick = () => {
      const clm = claims.find(x => x.id === btn.dataset.hndId);
      if (clm) openHandoverModal(clm);
    };
  });

  document.querySelectorAll('[data-user-role]').forEach(sel => {
    sel.onchange = async () => {
      const userId = sel.dataset.userRole;
      const role = sel.value;
      const res = await fetch(`/api/v1/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ role })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || 'Gagal mengubah role'); return; }
      toast('Role pengguna berhasil diperbarui');
      await syncDatabase();
      renderAccountPortal();
    };
  });
}

/* ---------------------------------------------------------
   ROUTER HASH SPA
   --------------------------------------------------------- */
function route() {
  const h = (location.hash || '#/').replace(/^#/, '');
  if (h === '/' || h === '') return pageHome();
  if (h === '/lost') return pageList('lost');
  if (h === '/found') return pageList('found');
  if (h === '/report') return pageReport();
  if (h === '/login' || h === '/register') return pageLogin();
  if (h === '/account') return openAccount();
  if (h.startsWith('/item/')) return pageDetail(h.slice(6));
  return pageHome();
}

window.addEventListener('hashchange', route);
route();