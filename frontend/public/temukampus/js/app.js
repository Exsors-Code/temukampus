/* =========================================================
   TemuKampus – Lost & Found Kampus
   Admin Portal + Public Lost & Found Board
   ========================================================= */

const translations = {
  id: {
    // nav & umum
    navHome: 'Beranda', navLost: 'Hilang', navFound: 'Ditemukan', navAccount: 'Dashboard',
    navReport: 'Laporkan Barang', navDashboard: 'Dashboard Admin', navLogin: 'Masuk Admin', navLogout: 'Keluar',
    themeLight: 'Mode terang', themeDark: 'Mode gelap', adminDashboardTitle: 'Dashboard Admin',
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
    lblDesc: 'Deskripsi ciri-ciri barang', lblLocationField: 'Lokasi', btnSubmitReport: 'Kirim Laporan',
    itemNotFound: 'Barang tidak ditemukan', sending: 'Mengirim...', saving: 'Menyimpan...', processing: 'Memproses...', verifying: 'Memverifikasi...',
    // status
    stPending: 'Menunggu Review', stActive: 'Aktif', stNeedProof: 'Butuh Bukti Tambahan', stApproved: 'Disetujui', stStored: 'Disimpan',
    stClaimed: 'Diklaim', stReturned: 'Sudah Dikembalikan', stRejected: 'Ditolak',
    roleAdmin: 'Admin', roleStaff: 'Petugas', roleStudent: 'Mahasiswa',
    // dialog umum
    dlgOk: 'OK', dlgCancel: 'Batal', dlgConfirm: 'Konfirmasi', dlgRequired: 'Kolom ini wajib diisi.',
    dlgDeleteTitle: 'Hapus laporan?', dlgDeleteMsg: 'Laporan akan dihapus permanen dan tidak dapat dikembalikan.', dlgDeleteBtn: 'Hapus',
    dlgClaimApprove: 'Setujui klaim', dlgClaimReject: 'Tolak klaim', dlgClaimMore: 'Minta bukti tambahan',
    dlgClaimMsg: 'Catatan ini akan tersimpan pada klaim dan riwayat aktivitas.', dlgNoteLabel: 'Catatan verifikasi',
    dlgNotePh: 'Tulis alasan / catatan untuk pengklaim…', dlgNoteReq: 'Catatan wajib diisi untuk keputusan ini.',
    // modal terima barang
    recvBadge: 'Penyimpanan Barang', recvTitle: 'Terima & Simpan Barang', recvItem: 'Barang', recvHint: 'Data ciri rahasia dan lokasi loker hanya terlihat oleh pengelola.',
    recvStorage: 'Lokasi Penyimpanan (Loker / Rak)', recvStoragePh: 'Contoh: Loker A-03 Pos Keamanan',
    recvCondition: 'Kondisi Fisik Barang', recvGood: 'Baik', recvDamaged: 'Rusak / Jelek', recvIncomplete: 'Tidak lengkap',
    recvCondNote: 'Catatan kondisi', recvCondNotePh: 'Contoh: Layar retak di sudut kiri, tali tas putus',
    recvSecret: 'Catatan / Ciri Rahasia (Internal Verifikasi)', recvSecretPh: 'Contoh: Berisi KTM atas nama Budi NIM 202400123',
    recvCancel: 'Batal', recvSubmit: 'Simpan Penerimaan',
    recvErrStorage: 'Lokasi penyimpanan barang wajib diisi.', recvErrCond: 'Barang dalam kondisi rusak / tidak lengkap — catatan kondisi wajib diisi.',
    recvFail: 'Gagal mencatat penerimaan barang.', recvOk: 'Penerimaan & lokasi penyimpanan berhasil dicatat',
    // modal serah terima
    hndBadge: 'Serah Terima Fisik', hndTitle: 'Verifikasi & Penyerahan Barang', hndShelf: 'Lokasi Rak', hndApprovedClaimant: 'Pengklaim Disetujui',
    hndRecipient: 'Nama Penerima', hndNim: 'NIM Penerima (Cocokkan dengan KTM)', hndNimPh: 'Masukkan NIM dari KTM fisik',
    hndCode: 'Kode Pengambilan Sekali Pakai', hndCodePh: 'Contoh: TK-XXXXXX', hndNotes: 'Catatan Serah Terima', hndNotesPh: 'Contoh: KTM fisik sesuai, barang diterima dalam kondisi baik',
    hndKtm: 'Saya sudah memeriksa KTM fisik dan mencocokkan identitas penerima.', hndSubmit: 'Selesaikan Serah Terima',
    hndErrReq: 'Nama penerima, NIM, dan kode pengambilan wajib diisi.', hndErrKtm: 'Centang verifikasi KTM fisik terlebih dahulu.',
    hndFail: 'Gagal menyelesaikan serah terima.', hndOk: 'Serah terima selesai! Barang ditandai Dikembalikan dan dihapus dari daftar utama.',
    // login
    loginPortal: 'Portal Administrator', loginAsideTitle: 'Dashboard Pengelola TemuKampus.',
    loginAsideText: 'Sistem manajemen pelaporan, moderasi barang hilang-temuan, verifikasi klaim, dan serah terima civitas UKWMS.',
    loginPerk1: 'Autentikasi terenkripsi bcrypt & sesi cookie HttpOnly 12 jam', loginPerk2: 'Kontrol penuh laporan, lokasi, kategori, tag, & klaim', loginPerk3: 'Audit serah terima barang dengan kode verifikasi',
    loginHeading: 'Login Administrator', loginSub: 'Masukkan username dan kata sandi administrator', loginNeedFirst: 'Masuk sebagai administrator terlebih dahulu untuk mengakses formulir laporan.',
    lblUsername: 'Username', phUsername: 'Masukkan username administrator', lblPassword: 'Kata Sandi', phPassword: 'Masukkan kata sandi', showPass: 'Tampilkan kata sandi',
    loginBtn: 'Masuk ke Dashboard', loginErrReq: 'Username dan kata sandi wajib diisi.', loginErrBad: 'Username atau kata sandi salah.',
    welcome: 'Selamat datang', loggedOut: 'Berhasil keluar dari sesi', sessionExpired: 'Sesi berakhir atau tidak valid. Silakan masuk kembali.', sessionVerifyFail: 'Gagal memverifikasi sesi ke server.',
    // detail & klaim
    lblCondition: 'Kondisi', lblStorage: 'Lokasi Penyimpanan', lblSecret: 'Catatan Rahasia (Internal)',
    claimName: 'Nama Lengkap Pengklaim', claimNamePh: 'Contoh: Budi Santoso', claimNim: 'NIM Mahasiswa', claimNimPh: 'Contoh: 202400123',
    claimEmail: 'Email Aktif', claimEmailPh: 'nama@student.ac.id', claimProof: 'Bukti Kepemilikan / Ciri Khusus',
    claimProofPh: 'Jelaskan ciri spesifik yang hanya diketahui pemilik (isi barang, nomor seri, stiker, wallpaper, dll)', claimPhoto: 'Foto Bukti Pendukung (opsional)',
    claimSubmit: 'Kirim Pengajuan Klaim', claimErrReq: 'Nama, NIM, email, dan deskripsi bukti kepemilikan wajib diisi.', claimFail: 'Gagal mengirim klaim.',
    claimOk: 'Klaim berhasil dikirim untuk diverifikasi Admin!', proofReady: 'Foto bukti siap diunggah',
    // form laporan
    repType: 'Jenis Laporan', repDescPh: 'Deskripsikan warna, merek, dan lokasi spesifik kejadian', repNamePh: 'Contoh: Dompet Kulit Cokelat / KTM / Tumbler',
    repTags: 'Tag Barang (pisahkan dengan koma, opsional)', repTagsPh: 'Contoh: dompet, kulit, cokelat', repReporter: 'Nama Pelapor', repReporterPh: 'Nama lengkap pelapor',
    repContact: 'Email / Kontak Pelapor', repInternal: 'DATA INTERNAL ADMINISTRATOR', repStoragePh: 'Contoh: Loker A-03 Pos Keamanan', repCondPh: 'Contoh: Baik, lengkap',
    repSecret: 'Catatan / Ciri Rahasia (Tersembunyi dari Publik)', repSecretPh: 'Detail rahasia untuk verifikasi klaim',
    repErrReq: 'Nama barang, deskripsi, dan nama pelapor wajib diisi.', repFail: 'Gagal menyimpan laporan', repOk: 'Laporan berhasil dikirim!',
    // dashboard
    tabOverview: 'Ringkasan Dashboard', tabReports: 'Kelola & Terima Barang', tabClaims: 'Verifikasi Klaim', tabHandovers: 'Riwayat Aktivitas', tabUsers: 'Kelola Pengguna',
    dashTitle: 'Dashboard Administrator', addReport: 'Tambah Laporan', statTotal: 'Total Laporan Barang', statPending: 'Menunggu Review', statClaims: 'Klaim Perlu Verifikasi', statHandovers: 'Total Serah Terima',
    reportsTitle: 'Kelola & Penerimaan Barang', allTypes: 'Semua Tipe', onlyFound: 'Barang Temuan', onlyLost: 'Barang Hilang', searchItemReporter: 'Cari barang / pelapor...',
    showReturned: 'Tampilkan yang sudah dikembalikan', thItem: 'Barang & Detail Internal', thType: 'Tipe', thStatus: 'Status', thAdminActions: 'Aksi Administrator',
    reporter: 'Pelapor', shelf: 'Rak/Loker', secretTraits: 'Ciri Rahasia', receivedAtPost: 'Diterima di Pos', notReceived: 'Belum diterima fisik',
    btnReceive: 'Terima & Simpan', btnPublish: 'Publikasikan', btnDelete: 'Hapus', noReports: 'Tidak ada data laporan.',
    claimsTitle: 'Verifikasi Klaim & Serah Terima', searchClaim: 'Cari barang / NIM / pengklaim...', thClaimant: 'Pengklaim', thProof: 'Bukti Kepemilikan', thAction: 'Tindakan',
    handedOver: 'Sudah Diserahkan', btnApprove: 'Setujui', btnAskProof: 'Minta Bukti', btnReject: 'Tolak', btnHandover: 'Serah Terima', noClaims: 'Belum ada data klaim.',
    statusUpdated: 'Status laporan berhasil diperbarui', statusFail: 'Gagal memperbarui status', reportDeleted: 'Laporan dihapus', claimUpdated: 'Status klaim diperbarui',
    claimApprovedCode: 'Klaim disetujui! Kode Ambil', claimFail2: 'Gagal memperbarui klaim',
    usersTitle: 'Kelola Pengguna', thName: 'Nama', thUserEmail: 'Username / Email', thRole: 'Role Saat Ini', thChangeRole: 'Ubah Role', noUsers: 'Tidak ada data pengguna.',
    roleUpdated: 'Role pengguna berhasil diperbarui', roleFail: 'Gagal mengubah role',
    // log aktivitas
    logTitle: 'Riwayat Aktivitas', logSub: 'Catatan siapa melakukan apa dan kapan. Entri terbaru di atas.', logTabAll: 'Semua Aktivitas', logTabHandover: 'Serah Terima',
    logEmpty: 'Belum ada aktivitas tercatat.', logHandoverEmpty: 'Belum ada riwayat serah terima.', logBy: 'Oleh', logTarget: 'Objek', logRecipient: 'Penerima', logFrom: 'Lokasi asal', logNote: 'Catatan', logKtm: 'KTM terverifikasi', logCode: 'Kode',
    logSearch: 'Cari aktivitas atau nama…', logYes: 'Ya', logTime: 'Waktu', logLoadFail: 'Gagal memuat riwayat aktivitas.',
    actCreateReport: 'Buat Laporan', actReceive: 'Terima Barang', actUpdateStatus: 'Ubah Status', actDeleteReport: 'Hapus Laporan', actCreateClaim: 'Ajukan Klaim',
    actClaimStatus: 'Keputusan Klaim', actHandover: 'Serah Terima', actUserRole: 'Ubah Role', actLogin: 'Masuk', actOther: 'Aktivitas',
    tgtReport: 'Laporan', tgtClaim: 'Klaim', tgtHandover: 'Serah terima', tgtUser: 'Pengguna',
    errNetwork: 'Gagal sinkronisasi dengan server.',
    lgCreateReport: 'Membuat laporan {type}: {item}', lgReceive: 'Menerima barang "{item}" dan menyimpannya di {storage}', lgReceiveCond: 'Kondisi: {condition}',
    lgStatus: 'Mengubah status "{item}" menjadi {status}', lgDelete: 'Menghapus laporan "{item}"', lgClaim: '{claimant} (NIM {nim}) mengajukan klaim untuk "{item}"',
    lgClaimStatus: 'Keputusan klaim untuk "{item}": {status}', lgHandover: 'Menyerahkan "{item}" kepada {recipient} (NIM {nim})', lgRole: 'Mengubah role pengguna menjadi {role}',
    lgLegacy: 'Catatan lama', lgLegacyStatus: 'Status laporan diubah menjadi {status}', lgLegacyClaimStatus: 'Status klaim diubah menjadi {status}', lgLegacyDelete: 'Menghapus laporan',
    photoInvalid: 'File bukan gambar yang valid. Pilih file JPG/PNG/WebP.', photoSelected: 'Terpilih', resultCount: '{n} barang ditemukan', resultCountOne: '1 barang ditemukan',
    dlgLogoutTitle: 'Keluar dari sesi?', dlgLogoutMsg: 'Kamu harus masuk kembali untuk mengelola laporan dan klaim.', dlgLogoutBtn: 'Keluar',
    lgLogin: '{name} masuk ke dashboard'
  },
  en: {
    navHome: 'Home', navLost: 'Lost', navFound: 'Found', navAccount: 'Dashboard',
    navReport: 'Report Item', navDashboard: 'Admin Dashboard', navLogin: 'Admin Login', navLogout: 'Logout',
    themeLight: 'Light mode', themeDark: 'Dark mode', adminDashboardTitle: 'Admin Dashboard',
    heroTitle: 'Lost something?<br>Find it on campus.',
    heroSub: 'Search, report, and recover your items easily.',
    searchPlaceholder: 'Search item name, details, or location…', btnSearch: 'Search Items', btnLost: 'Lost Items', btnFound: 'Found Items',
    latestItems: 'Latest Items', viewAll: 'View all', noItems: 'No item reports in the database yet.',
    filterCat: 'All Categories', filterLoc: 'All Locations', filterDateAll: 'All dates', filterDate7: 'Last 7 days', filterDate30: 'Last 30 days', btnClearFilter: 'Reset',
    noResults: 'No results', noResultsSub: 'No items match your search filters.',
    btnBack: 'Back to list', lblCategory: 'Category', lblLocation: 'Location', lblReportedDate: 'Reported', lblStatus: 'Status',
    btnClaim: 'Claim this item',
    reportTitle: 'Report Item', reportSub: 'Fill in the details of a lost or found item so it is recorded in the campus system.',
    typeLost: 'Lost', typeFound: 'Found',
    lblItemName: 'Item name', lblCategoryField: 'Category', lblPhoto: 'Item photo (optional)', btnAddPhoto: 'Choose photo', btnChangePhoto: 'Change photo',
    lblDesc: 'Item description', lblLocationField: 'Location', btnSubmitReport: 'Submit Report',
    itemNotFound: 'Item not found', sending: 'Sending...', saving: 'Saving...', processing: 'Processing...', verifying: 'Verifying...',
    stPending: 'Pending Review', stActive: 'Active', stNeedProof: 'More Proof Needed', stApproved: 'Approved', stStored: 'In Storage',
    stClaimed: 'Claimed', stReturned: 'Returned', stRejected: 'Rejected',
    roleAdmin: 'Admin', roleStaff: 'Staff', roleStudent: 'Student',
    dlgOk: 'OK', dlgCancel: 'Cancel', dlgConfirm: 'Confirm', dlgRequired: 'This field is required.',
    dlgDeleteTitle: 'Delete report?', dlgDeleteMsg: 'This report will be permanently deleted and cannot be restored.', dlgDeleteBtn: 'Delete',
    dlgClaimApprove: 'Approve claim', dlgClaimReject: 'Reject claim', dlgClaimMore: 'Request more proof',
    dlgClaimMsg: 'This note is saved with the claim and in the activity log.', dlgNoteLabel: 'Verification note',
    dlgNotePh: 'Write a reason / note for the claimant…', dlgNoteReq: 'A note is required for this decision.',
    recvBadge: 'Item Storage', recvTitle: 'Receive & Store Item', recvItem: 'Item', recvHint: 'Secret traits and locker location are visible to staff only.',
    recvStorage: 'Storage Location (Locker / Shelf)', recvStoragePh: 'e.g. Locker A-03 Security Post',
    recvCondition: 'Physical Condition', recvGood: 'Good', recvDamaged: 'Damaged / Poor', recvIncomplete: 'Incomplete',
    recvCondNote: 'Condition note', recvCondNotePh: 'e.g. Cracked screen at left corner, bag strap torn',
    recvSecret: 'Notes / Secret Traits (internal verification)', recvSecretPh: 'e.g. Contains a student ID card for Budi, ID 202400123',
    recvCancel: 'Cancel', recvSubmit: 'Save Receipt',
    recvErrStorage: 'Storage location is required.', recvErrCond: 'The item is damaged / incomplete — a condition note is required.',
    recvFail: 'Failed to record item receipt.', recvOk: 'Receipt and storage location recorded',
    hndBadge: 'Physical Handover', hndTitle: 'Verify & Hand Over Item', hndShelf: 'Shelf Location', hndApprovedClaimant: 'Approved Claimant',
    hndRecipient: 'Recipient Name', hndNim: 'Recipient Student ID (match with ID card)', hndNimPh: 'Enter the ID number from the physical card',
    hndCode: 'One-time Pickup Code', hndCodePh: 'e.g. TK-XXXXXX', hndNotes: 'Handover Notes', hndNotesPh: 'e.g. ID card matches, item received in good condition',
    hndKtm: 'I have checked the physical student ID card and matched the recipient\'s identity.', hndSubmit: 'Complete Handover',
    hndErrReq: 'Recipient name, student ID, and pickup code are required.', hndErrKtm: 'Please tick the physical ID verification first.',
    hndFail: 'Failed to complete the handover.', hndOk: 'Handover complete! The item is marked Returned and removed from the main list.',
    loginPortal: 'Administrator Portal', loginAsideTitle: 'TemuKampus Management Dashboard.',
    loginAsideText: 'Reporting management system for moderating lost & found items, verifying claims, and handovers for the UKWMS community.',
    loginPerk1: 'bcrypt-encrypted authentication & 12-hour HttpOnly cookie session', loginPerk2: 'Full control of reports, locations, categories, tags, & claims', loginPerk3: 'Handover audit trail with verification code',
    loginHeading: 'Administrator Login', loginSub: 'Enter the administrator username and password', loginNeedFirst: 'Sign in as an administrator first to access the report form.',
    lblUsername: 'Username', phUsername: 'Enter administrator username', lblPassword: 'Password', phPassword: 'Enter password', showPass: 'Show password',
    loginBtn: 'Sign in to Dashboard', loginErrReq: 'Username and password are required.', loginErrBad: 'Incorrect username or password.',
    welcome: 'Welcome', loggedOut: 'Signed out successfully', sessionExpired: 'Your session has expired or is invalid. Please sign in again.', sessionVerifyFail: 'Could not verify the session with the server.',
    lblCondition: 'Condition', lblStorage: 'Storage Location', lblSecret: 'Secret Notes (Internal)',
    claimName: 'Claimant Full Name', claimNamePh: 'e.g. Budi Santoso', claimNim: 'Student ID', claimNimPh: 'e.g. 202400123',
    claimEmail: 'Active Email', claimEmailPh: 'name@student.ac.id', claimProof: 'Proof of Ownership / Distinguishing Features',
    claimProofPh: 'Describe specific details only the owner would know (contents, serial number, stickers, wallpaper, etc.)', claimPhoto: 'Supporting Proof Photo (optional)',
    claimSubmit: 'Submit Claim', claimErrReq: 'Name, student ID, email, and proof of ownership are required.', claimFail: 'Failed to submit the claim.',
    claimOk: 'Claim submitted for Admin verification!', proofReady: 'Proof photo ready to upload',
    repType: 'Report Type', repDescPh: 'Describe the color, brand, and the specific place it happened', repNamePh: 'e.g. Brown Leather Wallet / ID Card / Tumbler',
    repTags: 'Item Tags (comma-separated, optional)', repTagsPh: 'e.g. wallet, leather, brown', repReporter: 'Reporter Name', repReporterPh: 'Reporter full name',
    repContact: 'Reporter Email / Contact', repInternal: 'ADMINISTRATOR INTERNAL DATA', repStoragePh: 'e.g. Locker A-03 Security Post', repCondPh: 'e.g. Good, complete',
    repSecret: 'Notes / Secret Traits (hidden from public)', repSecretPh: 'Secret details for claim verification',
    repErrReq: 'Item name, description, and reporter name are required.', repFail: 'Failed to save the report', repOk: 'Report submitted!',
    tabOverview: 'Dashboard Overview', tabReports: 'Manage & Receive Items', tabClaims: 'Claim Verification', tabHandovers: 'Activity Log', tabUsers: 'Manage Users',
    dashTitle: 'Administrator Dashboard', addReport: 'Add Report', statTotal: 'Total Item Reports', statPending: 'Pending Review', statClaims: 'Claims to Verify', statHandovers: 'Total Handovers',
    reportsTitle: 'Manage & Receive Items', allTypes: 'All Types', onlyFound: 'Found Items', onlyLost: 'Lost Items', searchItemReporter: 'Search item / reporter...',
    showReturned: 'Show returned items', thItem: 'Item & Internal Details', thType: 'Type', thStatus: 'Status', thAdminActions: 'Admin Actions',
    reporter: 'Reporter', shelf: 'Shelf/Locker', secretTraits: 'Secret Traits', receivedAtPost: 'Received at Post', notReceived: 'Not physically received',
    btnReceive: 'Receive & Store', btnPublish: 'Publish', btnDelete: 'Delete', noReports: 'No report data.',
    claimsTitle: 'Claim Verification & Handover', searchClaim: 'Search item / student ID / claimant...', thClaimant: 'Claimant', thProof: 'Proof of Ownership', thAction: 'Action',
    handedOver: 'Handed Over', btnApprove: 'Approve', btnAskProof: 'Request Proof', btnReject: 'Reject', btnHandover: 'Hand Over', noClaims: 'No claim data yet.',
    statusUpdated: 'Report status updated', statusFail: 'Failed to update status', reportDeleted: 'Report deleted', claimUpdated: 'Claim status updated',
    claimApprovedCode: 'Claim approved! Pickup code', claimFail2: 'Failed to update the claim',
    usersTitle: 'Manage Users', thName: 'Name', thUserEmail: 'Username / Email', thRole: 'Current Role', thChangeRole: 'Change Role', noUsers: 'No user data.',
    roleUpdated: 'User role updated', roleFail: 'Failed to change the role',
    logTitle: 'Activity Log', logSub: 'A record of who did what and when. Newest entries first.', logTabAll: 'All Activity', logTabHandover: 'Handovers',
    logEmpty: 'No activity recorded yet.', logHandoverEmpty: 'No handover history yet.', logBy: 'By', logTarget: 'Target', logRecipient: 'Recipient', logFrom: 'From', logNote: 'Note', logKtm: 'ID verified', logCode: 'Code',
    logSearch: 'Search activity or name…', logYes: 'Yes', logTime: 'Time', logLoadFail: 'Failed to load the activity log.',
    actCreateReport: 'Report Created', actReceive: 'Item Received', actUpdateStatus: 'Status Changed', actDeleteReport: 'Report Deleted', actCreateClaim: 'Claim Submitted',
    actClaimStatus: 'Claim Decision', actHandover: 'Handover', actUserRole: 'Role Changed', actLogin: 'Sign-in', actOther: 'Activity',
    tgtReport: 'Report', tgtClaim: 'Claim', tgtHandover: 'Handover', tgtUser: 'User',
    errNetwork: 'Failed to sync with the server.',
    lgCreateReport: 'Created {type} report: {item}', lgReceive: 'Received "{item}" and stored it at {storage}', lgReceiveCond: 'Condition: {condition}',
    lgStatus: 'Changed status of "{item}" to {status}', lgDelete: 'Deleted report "{item}"', lgClaim: '{claimant} (ID {nim}) submitted a claim for "{item}"',
    lgClaimStatus: 'Claim decision for "{item}": {status}', lgHandover: 'Handed over "{item}" to {recipient} (ID {nim})', lgRole: 'Changed user role to {role}',
    lgLegacy: 'Legacy entry', lgLegacyStatus: 'Report status changed to {status}', lgLegacyClaimStatus: 'Claim status changed to {status}', lgLegacyDelete: 'Deleted a report',
    photoInvalid: 'The file is not a valid image. Choose a JPG/PNG/WebP file.', photoSelected: 'Selected', resultCount: '{n} items found', resultCountOne: '1 item found',
    dlgLogoutTitle: 'Sign out?', dlgLogoutMsg: 'You will need to sign in again to manage reports and claims.', dlgLogoutBtn: 'Sign out',
    lgLogin: '{name} signed in to the dashboard'
  }
};

let currentLang = localStorage.getItem('tk_lang') || 'id';
let currentTheme = localStorage.getItem('tk_theme') === 'dark' ? 'dark' : 'light';
const t = (key) => translations[currentLang][key] ?? translations.id[key] ?? key;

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
      background: var(--surface, #ffffff);
      color: var(--text-main, #111827);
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
    [data-theme="dark"] .tk-auth-notice { background: #3B1E26; border-color: #5F2938; color: #FB7185; }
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
      color: var(--text-main, #111827);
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
      background: var(--surface, #fff); color: var(--text-main, #111827);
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
      color: var(--text-main, #111827); font-size: 13.5px; font-weight: 600;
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
    [data-theme="dark"] .tk-role-student { background: #172B4B; color: #60A5FA; }
    [data-theme="dark"] .tk-role-petugas { background: #3B2B13; color: #FBBF24; }
    [data-theme="dark"] .tk-role-admin { background: #3B1E26; color: #FB7185; }
    .tk-pickup-pill {
      margin-top: 6px; font-family: monospace; font-weight: 800; font-size: 12.5px;
      color: #C8102E; background: #fef2f2; border: 1px solid #fecaca;
      padding: 3px 8px; border-radius: 6px; display: inline-block;
    }
    [data-theme="dark"] .tk-pickup-pill { color: #FB7185; background: #3B1E26; border-color: #5F2938; }
    .tk-secret-box {
      margin-top: 6px; padding: 8px 10px; border-radius: 8px;
      background: #fffbeb; border: 1px solid #fde68a; color: #92400e; font-size: 12px;
    }
    [data-theme="dark"] .tk-secret-box { background: #3B2B13; border-color: #5c4418; color: #FBBF24; }
    .tk-modal-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, .55);
      backdrop-filter: blur(3px); z-index: 2000;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      animation: tkFadeIn .15s ease;
    }
    .tk-modal-card {
      width: 100%; max-width: 440px; background: var(--surface, #fff); color: var(--text-main, #111827);
      border: 1px solid var(--border, #e5e7eb); border-radius: 20px;
      box-shadow: 0 24px 48px rgba(0,0,0,.24); padding: 24px;
      max-height: 90vh; overflow-y: auto;
    }
    @keyframes tkFadeIn { from { opacity: 0; } to { opacity: 1; } }
    .tk-dlg-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:16px; flex-wrap:wrap; }
    .tk-dlg-title { margin:0 0 6px; font-size:18px; }
    .tk-dlg-msg { margin:0 0 14px; font-size:13.5px; color:var(--tk-muted, #6b7280); line-height:1.55; }
    .tk-dlg-input { width:100%; padding:12px 14px; border:1px solid var(--border,#e5e7eb); border-radius:12px; font-size:14px; background:var(--surface,#fff); color:var(--text-main,#111827); resize:vertical; font-family:inherit; }
    .tk-dlg-input:focus { outline:none; border-color:#C8102E; box-shadow:0 0 0 3px rgba(200,16,46,.12); }
    .tk-btn-danger { display:inline-flex; align-items:center; justify-content:center; gap:6px; background:#b91c1c; color:#fff; border:none; border-radius:10px; padding:11px 20px; font-size:14px; font-weight:700; cursor:pointer; }
    .tk-btn-danger:hover { background:#991b1b; }
    .tk-btn-primary, .tk-btn-soft, .tk-btn-danger { min-height:40px; }

    /* Activity log */
    .tk-log-list { display:flex; flex-direction:column; }
    .tk-log-row { display:grid; grid-template-columns:150px minmax(0,1fr); gap:14px; padding:14px 4px; border-bottom:1px solid var(--border,#e5e7eb); }
    .tk-log-row:last-child { border-bottom:none; }
    .tk-log-time { font-family:ui-monospace,Consolas,monospace; font-size:12px; color:var(--tk-muted,#6b7280); line-height:1.5; }
    .tk-log-time b { display:block; color:var(--text-main,#111827); font-size:13px; }
    .tk-log-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:4px; }
    .tk-log-actor { font-weight:700; font-size:13.5px; }
    .tk-log-action { font-size:11px; font-weight:800; letter-spacing:.3px; padding:2px 8px; border-radius:6px; background:#eff6ff; color:#1d4ed8; text-transform:uppercase; }
    .tk-log-action.is-handover { background:#dcfce7; color:#15803d; }
    .tk-log-action.is-reject { background:#fee2e2; color:#b91c1c; }
    .tk-log-action.is-receive { background:#ede9fe; color:#6d28d9; }
    [data-theme="dark"] .tk-log-action { background:#172B4B; color:#60A5FA; }
    [data-theme="dark"] .tk-log-action.is-handover { background:#14352B; color:#34D399; }
    [data-theme="dark"] .tk-log-action.is-reject { background:#3B1E26; color:#FB7185; }
    [data-theme="dark"] .tk-log-action.is-receive { background:#2b2345; color:#b7a4f7; }
    .tk-log-actor-handle { font-size:12px; font-weight:500; color:var(--tk-muted,#6b7280); font-family:inherit; }
    .tk-log-body { font-size:13.5px; line-height:1.55; word-break:break-word; }
    .tk-log-meta { display:flex; flex-wrap:wrap; gap:6px 14px; margin-top:6px; font-size:12px; color:var(--tk-muted,#6b7280); }
    .tk-log-meta span b { color:var(--text-main,#111827); font-weight:600; }
    .tk-log-tabs { display:inline-flex; gap:4px; padding:4px; border-radius:12px; background:var(--bg,#f3f4f6); border:1px solid var(--border,#e5e7eb); }
    .tk-log-tabs button { padding:7px 14px; border-radius:9px; font-size:13px; font-weight:700; color:var(--tk-muted,#6b7280); background:transparent; border:none; cursor:pointer; }
    .tk-log-tabs button.active { background:var(--surface,#fff); color:#C8102E; box-shadow:0 1px 3px rgba(0,0,0,.1); }
    @media (max-width: 640px) {
      .tk-log-row { grid-template-columns:1fr; gap:6px; }
      .tk-log-time b { display:inline; margin-right:8px; }
    }

    /* Mobile: filter row (kategori / lokasi / tanggal) tidak boleh keluar layar */
    .tk-filter-row { display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:12px; width:100%; }
    .tk-filter-row > * { min-width:0; width:100%; max-width:100%; }
    .tk-filter-row select { text-overflow:ellipsis; }
    @media (max-width: 640px) {
      .tk-filter-row { grid-template-columns:1fr 1fr; }
      .tk-filter-row > #fReset { grid-column:auto; align-self:stretch; padding:10px 8px; }
      .tk-table-wrap table { min-width:560px; }
    }

    /* ---- tkSelect: dropdown kustom bergaya TemuKampus (menggantikan popup select bawaan browser) ---- */
    .tk-select { position: relative; width: 100%; min-width: 0; }
    .tk-select-btn {
      width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 15px 16px 15px 20px; border: 2px solid var(--border, #e5e7eb); border-radius: 12px;
      background: var(--surface, #fff); color: var(--text-main, #111827);
      font-size: 15px; font-weight: 500; font-family: inherit; cursor: pointer; text-align: left;
      transition: border-color .2s ease, box-shadow .2s ease;
    }
    .tk-select-btn > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tk-select-btn svg { width: 17px; height: 17px; flex-shrink: 0; color: #C8102E; transition: transform .2s ease; }
    .tk-select.open .tk-select-btn svg { transform: rotate(180deg); }
    .tk-select-btn:hover { border-color: #C8102E; }
    .tk-select.open .tk-select-btn, .tk-select-btn:focus-visible { outline: none; border-color: #C8102E; box-shadow: 0 0 0 4px rgba(200,16,46,.12); }
    .tk-select.compact .tk-select-btn { padding: 8px 12px 8px 14px; font-size: 13.5px; border-radius: 10px; border-width: 1px; }
    .tk-select-menu {
      position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 1500;
      background: var(--surface, #fff); color: var(--text-main, #111827);
      border: 1px solid var(--border, #e5e7eb); border-radius: 14px;
      box-shadow: 0 16px 40px rgba(0,0,0,.18); padding: 6px;
      max-height: 280px; overflow-y: auto; display: none;
      animation: tkSelIn .14s ease;
    }
    .tk-select-menu.drop-up { top: auto; bottom: calc(100% + 6px); }
    .tk-select.open .tk-select-menu { display: block; }
    @keyframes tkSelIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
    .tk-select-opt {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      width: 100%; border: none; background: transparent; cursor: pointer; text-align: left;
      padding: 10px 12px; border-radius: 9px; font-size: 14px; font-weight: 500;
      color: var(--text-main, #111827); font-family: inherit;
    }
    .tk-select-opt:hover, .tk-select-opt.focused { background: rgba(200,16,46,.08); color: #C8102E; }
    .tk-select-opt.selected { color: #C8102E; font-weight: 700; }
    .tk-select-opt svg { width: 15px; height: 15px; flex-shrink: 0; }
    .tk-select-menu::-webkit-scrollbar { width: 8px; }
    .tk-select-menu::-webkit-scrollbar-thumb { background: var(--border, #e5e7eb); border-radius: 8px; }

    /* Input file bergaya desain (menggantikan "Choose File" bawaan browser) */
    .tk-file { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .tk-file input[type="file"] { display: none; }
    .tk-file-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 16px; border: 2px dashed var(--border, #e5e7eb); border-radius: 12px;
      background: var(--surface, #fff); color: var(--text-main, #111827);
      font-size: 13.5px; font-weight: 600; font-family: inherit; cursor: pointer;
      transition: border-color .2s ease, color .2s ease;
    }
    .tk-file-btn:hover { border-color: #C8102E; color: #C8102E; }
    .tk-file-btn svg { width: 16px; height: 16px; color: #C8102E; }
    .tk-file-name { font-size: 12.5px; color: var(--tk-muted, #6b7280); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    /* Kartu statistik ringkasan yang bisa diklik sebagai pintasan tab */
    .tk-stat-card { text-align: left; cursor: pointer; font-family: inherit; color: inherit; transition: transform .15s ease, border-color .15s ease, box-shadow .15s ease; }
    .tk-stat-card:hover { transform: translateY(-2px); border-color: #C8102E; box-shadow: 0 8px 20px rgba(200,16,46,.12); }
  `;
  document.head.appendChild(st);
}
injectUnifiedStyles();

/* ---------------------------------------------------------
   tkSelect — mengganti popup <select> bawaan browser dengan
   dropdown kustom bergaya TemuKampus. Select asli disembunyikan
   namun tetap menerima nilai + event "change", sehingga seluruh
   logika lama berjalan tanpa perubahan.
   --------------------------------------------------------- */
const TK_CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
const TK_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';

function tkCloseAllSelects(except) {
  document.querySelectorAll('.tk-select.open').forEach(w => { if (w !== except) w.classList.remove('open'); });
}
document.addEventListener('click', () => tkCloseAllSelects());

function tkEnhanceSelect(sel) {
  if (sel.dataset.tkEnhanced) return;
  sel.dataset.tkEnhanced = '1';

  const wrap = document.createElement('div');
  wrap.className = 'tk-select';
  if (sel.dataset.tkCompact !== undefined || (sel.getAttribute('style') || '').includes('padding:6px') || (sel.getAttribute('style') || '').includes('padding:8px')) {
    wrap.classList.add('compact');
  }
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.style.display = 'none';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tk-select-btn';
  const menu = document.createElement('div');
  menu.className = 'tk-select-menu';
  wrap.appendChild(btn);
  wrap.appendChild(menu);

  let focusIdx = -1;

  const rebuild = () => {
    const opts = [...sel.options];
    const current = sel.selectedIndex;
    btn.innerHTML = `<span>${esc(opts[current]?.text ?? '')}</span>${TK_CHEVRON}`;
    menu.innerHTML = opts.map((o, i) => `
      <button type="button" class="tk-select-opt ${i === current ? 'selected' : ''}" data-idx="${i}" role="option" aria-selected="${i === current}">
        <span>${esc(o.text)}</span>${i === current ? TK_CHECK : ''}
      </button>`).join('');
    menu.querySelectorAll('.tk-select-opt').forEach(ob => {
      ob.onclick = e => {
        e.stopPropagation();
        const idx = Number(ob.dataset.idx);
        if (idx !== sel.selectedIndex) {
          sel.selectedIndex = idx;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        wrap.classList.remove('open');
        rebuild();
      };
    });
  };

  const openMenu = () => {
    tkCloseAllSelects(wrap);
    rebuild();
    // Buka ke atas bila ruang bawah sempit
    const r = wrap.getBoundingClientRect();
    menu.classList.toggle('drop-up', window.innerHeight - r.bottom < 300 && r.top > 300);
    wrap.classList.add('open');
    focusIdx = sel.selectedIndex;
    syncFocus();
    menu.querySelector('.tk-select-opt.selected')?.scrollIntoView({ block: 'nearest' });
  };

  const syncFocus = () => {
    menu.querySelectorAll('.tk-select-opt').forEach((ob, i) => ob.classList.toggle('focused', i === focusIdx));
  };

  btn.onclick = e => {
    e.stopPropagation();
    if (wrap.classList.contains('open')) wrap.classList.remove('open');
    else openMenu();
  };

  btn.onkeydown = e => {
    const open = wrap.classList.contains('open');
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) { openMenu(); return; }
      if (focusIdx >= 0) menu.querySelectorAll('.tk-select-opt')[focusIdx]?.click();
    } else if (e.key === 'Escape') {
      wrap.classList.remove('open');
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { openMenu(); return; }
      const max = sel.options.length - 1;
      focusIdx = e.key === 'ArrowDown' ? Math.min(max, focusIdx + 1) : Math.max(0, focusIdx - 1);
      syncFocus();
      menu.querySelectorAll('.tk-select-opt')[focusIdx]?.scrollIntoView({ block: 'nearest' });
    }
  };

  rebuild();
}

function tkEnhanceSelects(root = document) {
  root.querySelectorAll('select').forEach(tkEnhanceSelect);
}

/* Input file bergaya desain: tombol + nama file, input asli disembunyikan. */
function tkEnhanceFileInput(input) {
  if (!input || input.dataset.tkFile) return;
  input.dataset.tkFile = '1';
  const wrap = document.createElement('div');
  wrap.className = 'tk-file';
  input.parentNode.insertBefore(wrap, input);
  wrap.appendChild(input);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tk-file-btn';
  btn.innerHTML = `${I.plus} <span>${esc(t('btnAddPhoto'))}</span>`;
  const nameEl = document.createElement('span');
  nameEl.className = 'tk-file-name';
  wrap.appendChild(btn);
  wrap.appendChild(nameEl);
  btn.onclick = () => input.click();
  input.addEventListener('change', () => {
    const f = input.files?.[0];
    if (f) {
      btn.innerHTML = `${I.found} <span>${esc(t('btnChangePhoto'))}</span>`;
      nameEl.textContent = `${t('photoSelected')}: ${f.name}`;
    }
  });
}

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

/* Fetch untuk aksi terautentikasi: bila sesi kadaluarsa (401), bersihkan sesi,
   beri tahu pengguna sesuai bahasa, dan arahkan ke halaman login. */
async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: authHeaders(options.headers || {}),
    credentials: 'include'
  });
  if (res.status === 401 && session) {
    clearLocalSession();
    toast(t('sessionExpired'));
    go('#/login');
    throw new Error(t('sessionExpired'));
  }
  return res;
}

const MONTHS_BY_LANG = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};
const ITEMS_PER_PAGE = 8;

let categories = [];
let locations = [];
let reports = [];
let claims = [];
let handoversList = [];
let usersList = [];
let session = (() => { try { return JSON.parse(localStorage.getItem(KEY.session)); } catch { return null; } })();

let accountTab = 'overview';
let showReturned = false;
let logTab = 'all';
let logSearch = '';
let auditLogs = [];
let adminTypeFilter = 'all';
let accountSearch = '';
let postLoginRedirect = '';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = d => { const x = new Date(d); return isNaN(x) ? '-' : `${String(x.getDate()).padStart(2, '0')} ${MONTHS_BY_LANG[currentLang][x.getMonth()]} ${x.getFullYear()}`; };
const pad2 = n => String(n).padStart(2, '0');
const fmtTime = d => { const x = new Date(d); return isNaN(x) ? '-' : `${pad2(x.getHours())}:${pad2(x.getMinutes())}:${pad2(x.getSeconds())}`; };
const fmtDateTime = d => `${fmtDate(d)}, ${fmtTime(d)}`;
// Kondisi disimpan dengan kode netral ("[damaged] catatan") agar tampil sesuai bahasa aktif; teks lama dibiarkan.
const condLabel = { good: 'recvGood', damaged: 'recvDamaged', incomplete: 'recvIncomplete' };
const fmtCondition = c => String(c || '').replace(/^\[(good|damaged|incomplete)\]\s*/, (_, g) => `[${t(condLabel[g])}] `).replace(/^\[([^\]]+)\]\s*$/, '$1');
const go = h => { location.hash = h; };

function toast(msg) {
  const tEl = $('#toast');
  if (!tEl) return;
  tEl.textContent = msg;
  tEl.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => tEl.classList.remove('show'), 2800);
}

/* Dialog kustom pengganti window.prompt / window.confirm (tidak memakai dialog sistem). */
function askDialog({ title, message = '', input = null, confirmText, cancelText, danger = false }) {
  confirmText = confirmText || t('dlgOk');
  cancelText = cancelText || t('dlgCancel');
  return new Promise(resolve => {
    document.getElementById('tkAskDialog')?.remove();
    const modal = document.createElement('div');
    modal.id = 'tkAskDialog';
    modal.className = 'tk-modal-backdrop';
    modal.innerHTML = `
      <div class="tk-modal-card" role="dialog" aria-modal="true" aria-labelledby="tkDlgTitle">
        <h3 class="tk-dlg-title" id="tkDlgTitle">${esc(title)}</h3>
        ${message ? `<p class="tk-dlg-msg">${esc(message)}</p>` : ''}
        ${input ? `
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px">${esc(input.label || '')}${input.required ? ' <span class="req">*</span>' : ''}</label>
          <textarea class="tk-dlg-input" id="tkDlgInput" rows="${input.rows || 3}" placeholder="${esc(input.placeholder || '')}">${esc(input.value || '')}</textarea>
          <p class="err" id="tkDlgErr" style="margin:6px 0 0;font-size:13px"></p>` : ''}
        <div class="tk-dlg-actions">
          <button type="button" class="tk-btn-soft" id="tkDlgCancel">${esc(cancelText)}</button>
          <button type="button" class="${danger ? 'tk-btn-danger' : 'tk-btn-primary'}" id="tkDlgOk">${esc(confirmText)}</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const inp = $('#tkDlgInput', modal);
    const done = v => { document.removeEventListener('keydown', onKey); modal.remove(); resolve(v); };
    const submit = () => {
      if (input) {
        const val = inp.value.trim();
        if (input.required && !val) { $('#tkDlgErr', modal).textContent = input.requiredMsg || t('dlgRequired'); inp.focus(); return; }
        done(val);
      } else done(true);
    };
    const onKey = e => {
      if (e.key === 'Escape') done(input ? null : false);
      if (e.key === 'Enter' && !input) submit();
    };
    document.addEventListener('keydown', onKey);
    $('#tkDlgOk', modal).onclick = submit;
    $('#tkDlgCancel', modal).onclick = () => done(input ? null : false);
    modal.onclick = e => { if (e.target === modal) done(input ? null : false); };
    (inp || $('#tkDlgOk', modal)).focus();
  });
}

const roleLabel = r => r === 'admin' ? t('roleAdmin') : r === 'petugas' ? t('roleStaff') : t('roleStudent');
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
  auditLogs = [];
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
      session?.role === 'admin' ? fetch('/api/v1/admin/users', { headers: authHeaders(), credentials: 'include' }) : Promise.resolve(null),
      isStaffOrAdmin ? fetch('/api/v1/admin/audit-logs', { headers: authHeaders(), credentials: 'include' }) : Promise.resolve(null)
    ];

    const [catRes, locRes, repRes, clmRes, hndRes, usrRes, logRes] = await Promise.all(reqs);
    if (catRes?.ok) categories = await catRes.json();
    if (locRes?.ok) locations = await locRes.json();
    if (repRes?.ok) reports = await repRes.json();
    claims = clmRes?.ok ? await clmRes.json() : [];
    handoversList = hndRes?.ok ? await hndRes.json() : [];
    usersList = usrRes?.ok ? await usrRes.json() : [];
    auditLogs = logRes?.ok ? await logRes.json() : [];
  } catch (err) {
    console.error(t('errNetwork'), err);
  }
}

function compressImage(file, cb) {
  // File non-gambar (mis. PDF) tidak boleh gagal diam-diam.
  if (!file.type.startsWith('image/')) { toast(t('photoInvalid')); return; }
  const r = new FileReader();
  r.onload = e => {
    const img = new Image();
    img.onload = () => {
      const max = 480, k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => toast(t('photoInvalid'));
    img.src = e.target.result;
  };
  r.onerror = () => toast(t('photoInvalid'));
  r.readAsDataURL(file);
}

const statusBadge = s => {
  const map = {
    pending: ['b-pending', t('stPending')],
    under_verification: ['b-open', t('stActive')],
    need_more_proof: ['b-pending', t('stNeedProof')],
    approved: ['b-found', t('stApproved')],
    closed: ['b-stored', t('stStored')],
    claimed: ['b-claimed', t('stClaimed')],
    returned: ['b-found', t('stReturned')],
    rejected: ['b-lost', t('stRejected')]
  };
  const [cls, lbl] = map[s] || ['b-open', s || t('stActive')];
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
          <img src="logo-ukwms-emblem.png" alt="Lambang UKWMS" class="campus-emblem">
          <span class="campus-name">
            <span>Universitas Katolik</span>
            <span class="campus-name-main">Widya Mandala</span>
            <span>Surabaya</span>
          </span>
          <span class="tk-wordmark" style="font-size:24px">TemuKampus</span>
        </a>
        <nav class="desktop-menu">
          <a href="#/" class="${nav === 'home' ? 'active' : ''}">${t('navHome')}</a>
          <a href="#/lost" class="${nav === 'lost' ? 'active' : ''}">${t('navLost')}</a>
          <a href="#/found" class="${nav === 'found' ? 'active' : ''}">${t('navFound')}</a>
          <a href="#/report" class="btn-nav-cta">${t('navReport')}</a>
          ${session ? `
            <div class="tk-pub-avatar-wrap">
              <button type="button" class="tk-pub-avatar-btn" id="pubAvatarBtn" title="${t('adminDashboardTitle')}">${esc(userInitial)}</button>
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
  tkEnhanceSelects($('#app'));
  window.scrollTo(0, 0);
}

async function logout() {
  const ok = await askDialog({
    title: t('dlgLogoutTitle'),
    message: t('dlgLogoutMsg'),
    confirmText: t('dlgLogoutBtn'),
    danger: true
  });
  if (!ok) return;
  try {
    await fetch('/api/v1/auth/logout', { method: 'POST', headers: authHeaders(), credentials: 'include' });
  } catch {}
  clearLocalSession();
  toast(t('loggedOut'));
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
          <span class="tk-role-pill tk-role-admin" style="margin-bottom:6px">${t('recvBadge')}</span>
          <h3 style="margin:0;font-size:18px">${t('recvTitle')}</h3>
        </div>
        <button type="button" id="closeRecvBtn" style="border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--tk-muted)">&times;</button>
      </div>
      <p style="font-size:13px;color:var(--tk-muted);margin:0 0 14px">
        ${t('recvItem')}: <b>${esc(report.title)}</b><br>
        ${t('recvHint')}
      </p>
      <form id="recvForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>${t('recvStorage')} <span class="req">*</span></label>
          <input type="text" name="storage_location" value="${esc(report.storage_location || '')}" placeholder="${esc(t('recvStoragePh'))}">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>${t('recvCondition')} <span class="req">*</span></label>
          <select name="condition_grade" id="recvGrade">
            ${(() => { const m = /^\[(good|damaged|incomplete)\]/.exec(report.item_condition || ''); const g = m ? m[1] : 'good';
              return ['good', 'damaged', 'incomplete'].map(k => `<option value="${k}" ${k === g ? 'selected' : ''}>${t(condLabel[k])}</option>`).join(''); })()}
          </select>
        </div>
        <div class="field" style="margin-bottom:12px" id="recvCondNoteWrap">
          <label id="recvCondNoteLbl">${t('recvCondNote')}</label>
          <textarea name="item_condition" id="recvCondNote" rows="2" placeholder="${esc(t('recvCondNotePh'))}">${esc(String(report.item_condition || '').replace(/^\[[^\]]+\]\s*/, ''))}</textarea>
        </div>
        <div class="field" style="margin-bottom:8px">
          <label>${t('recvSecret')}</label>
          <textarea name="secret_notes" rows="3" placeholder="${esc(t('recvSecretPh'))}">${esc(report.secret_notes || '')}</textarea>
        </div>
        <p class="err" id="recvErr" style="margin:6px 0 0;font-size:13px"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
          <button type="button" class="tk-btn-soft" id="cancelRecvBtn">${t('recvCancel')}</button>
          <button type="submit" class="tk-btn-primary" id="submitRecvBtn">${t('recvSubmit')}</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);
  tkEnhanceSelects(modal);

  const close = () => modal.remove();
  $('#closeRecvBtn', modal).onclick = close;
  $('#cancelRecvBtn', modal).onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };

  const syncGrade = () => {
    const bad = $('#recvGrade', modal).value !== 'good';
    $('#recvCondNoteLbl', modal).innerHTML = bad ? `${esc(t('recvCondNote'))} <span class="req">*</span>` : esc(t('recvCondNote'));
    $('#recvCondNote', modal).style.borderColor = '';
    if (bad) $('#recvCondNote', modal).focus();
  };
  $('#recvGrade', modal).onchange = syncGrade;

  $('#recvForm', modal).onsubmit = async e => {
    e.preventDefault();
    const storage_location = e.currentTarget.storage_location.value.trim();
    const grade = e.currentTarget.condition_grade.value;
    const condNote = e.currentTarget.item_condition.value.trim();
    const secret_notes = e.currentTarget.secret_notes.value.trim();
    const errEl = $('#recvErr', modal);
    const btn = $('#submitRecvBtn', modal);

    if (!storage_location) {
      errEl.textContent = t('recvErrStorage');
      return;
    }
    if (grade !== 'good' && !condNote) {
      errEl.textContent = t('recvErrCond');
      $('#recvCondNote', modal).focus();
      $('#recvCondNote', modal).style.borderColor = '#C8102E';
      return;
    }
    const item_condition = grade === 'good' ? (condNote || '[good]') : `[${grade}] ${condNote}`;

    btn.disabled = true;
    btn.textContent = t('saving');
    errEl.textContent = '';

    try {
      const res = await apiFetch(`/api/v1/staff/reports/${report.id}/receive`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ storage_location, item_condition, secret_notes })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || t('recvFail'));

      close();
      toast(t('recvOk'));
      await syncDatabase();
      renderAccountPortal();
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = t('recvSubmit');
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
          <span class="tk-role-pill tk-role-admin" style="margin-bottom:6px">${t('hndBadge')}</span>
          <h3 style="margin:0;font-size:18px">${t('hndTitle')}</h3>
        </div>
        <button type="button" id="closeHndBtn" style="border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--tk-muted)">&times;</button>
      </div>
      <div class="tk-secret-box" style="margin-bottom:14px">
        <b>${t('recvItem')}:</b> ${esc(claim.report_title)}<br>
        <b>${t('hndShelf')}:</b> ${esc(rep?.storage_location || '-')}<br>
        <b>${t('hndApprovedClaimant')}:</b> ${esc(claim.claimant_name)} (${t('claimNim')}: ${esc(claim.student_id || '-')})
      </div>
      <form id="handoverForm" novalidate>
        <div class="field" style="margin-bottom:12px">
          <label>${t('hndRecipient')} <span class="req">*</span></label>
          <input type="text" name="recipient_name" value="${esc(claim.claimant_name)}">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>${t('hndNim')} <span class="req">*</span></label>
          <input type="text" name="recipient_nim" placeholder="${esc(t('hndNimPh'))}" value="${esc(claim.student_id || '')}">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>${t('hndCode')} <span class="req">*</span></label>
          <input type="text" name="pickup_code" placeholder="${esc(t('hndCodePh'))}" style="text-transform:uppercase;font-family:monospace;font-weight:700">
        </div>
        <div class="field" style="margin-bottom:12px">
          <label>${t('hndNotes')}</label>
          <input type="text" name="notes" placeholder="${esc(t('hndNotesPh'))}">
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;margin-bottom:8px">
          <input type="checkbox" name="ktm_verified" style="width:16px;height:16px">
          ${t('hndKtm')}
        </label>
        <p class="err" id="hndErr" style="margin:6px 0 0;font-size:13px"></p>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
          <button type="button" class="tk-btn-soft" id="cancelHndBtn">${t('dlgCancel')}</button>
          <button type="submit" class="tk-btn-primary" id="submitHndBtn">${t('hndSubmit')}</button>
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
      errEl.textContent = t('hndErrReq');
      return;
    }
    if (!ktm_verified) {
      errEl.textContent = t('hndErrKtm');
      return;
    }

    btn.disabled = true;
    btn.textContent = t('processing');
    errEl.textContent = '';

    try {
      const res = await apiFetch('/api/v1/staff/handovers', {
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
      if (!res.ok) throw new Error(data.error || t('hndFail'));

      close();
      toast(t('hndOk'));
      await syncDatabase();
      renderAccountPortal();
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = t('hndSubmit');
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
  const visible = reports.filter(r => r.status !== 'rejected' && r.status !== 'returned');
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
    ? `<div class="tk-auth-notice">${t('loginNeedFirst')}</div>`
    : '';

  shell(`
    <div class="tk-auth-split">
      <aside class="tk-auth-aside">
        <div>
          <span class="tk-auth-aside-badge">${I.shield} ${t('loginPortal')}</span>
          <h3>${t('loginAsideTitle')}</h3>
          <p>${t('loginAsideText')}</p>
          <div class="tk-auth-perks">
            <div class="tk-auth-perk">${I.lock} <span>${esc(t('loginPerk1'))}</span></div>
            <div class="tk-auth-perk">${I.shield} <span>${esc(t('loginPerk2'))}</span></div>
            <div class="tk-auth-perk">${I.found} <span>${esc(t('loginPerk3'))}</span></div>
          </div>
        </div>
        <div style="font-size:12px;opacity:.8">One Campus &middot; Lost &amp; Found System</div>
      </aside>
      <div class="tk-auth-main">
        <div class="tk-auth-head">
          <span class="tk-wordmark" style="font-size:28px">TemuKampus</span>
          <h2>${t('loginHeading')}</h2>
          <p>${t('loginSub')}</p>
        </div>
        ${redirectHint}
        <form id="adminLoginForm" novalidate>
          <div class="field" style="margin-bottom:14px">
            <label>${t('lblUsername')} <span class="req">*</span></label>
            <input type="text" name="username" placeholder="${esc(t('phUsername'))}" autocomplete="username" autofocus>
          </div>
          <div class="field" style="margin-bottom:10px">
            <label>${t('lblPassword')} <span class="req">*</span></label>
            <input type="password" name="password" id="adminPassInp" placeholder="${esc(t('phPassword'))}" autocomplete="current-password">
          </div>
          <div style="margin-bottom:14px">
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--tk-muted);cursor:pointer">
              <input type="checkbox" id="toggleShowPass" style="width:15px;height:15px"> ${t('showPass')}
            </label>
          </div>
          <p class="err" id="loginErr" style="margin:0 0 12px"></p>
          <button type="submit" class="tk-btn-primary" id="submitLoginBtn" style="width:100%">${t('loginBtn')}</button>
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
      errEl.textContent = t('loginErrReq');
      return;
    }

    btn.disabled = true;
    btn.textContent = t('verifying');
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
      if (!res.ok) throw new Error(data.error || t('loginErrBad'));

      session = data.user;
      localStorage.setItem(KEY.session, JSON.stringify(session));
      if (data.token || data.access_token) {
        localStorage.setItem(KEY.token, data.token || data.access_token);
      }

      accountTab = 'overview';
      toast(`${t('welcome')}, ${session.name}`);
      const nextRoute = postLoginRedirect || '#/account';
      postLoginRedirect = '';
      go(nextRoute);
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = t('loginBtn');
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
      <div class="tk-filter-row">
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
    <div id="listCount" class="hint" style="margin:0 0 12px"></div>
    <div id="listGrid" class="item-grid"></div>
    <div id="listPager" style="display:flex;justify-content:center;gap:8px;margin-top:22px"></div>
  `, isLost ? 'lost' : 'found');

  const render = () => {
    const now = Date.now();
    const filtered = reports.filter(r => {
      if (r.type !== type || r.status === 'rejected' || r.status === 'returned') return false;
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

    $('#listCount').textContent = filtered.length
      ? (filtered.length === 1 ? t('resultCountOne') : t('resultCount').replace('{n}', filtered.length))
      : '';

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
    shell(`<div class="card" style="text-align:center;padding:32px"><h3>${t('itemNotFound')}</h3><a class="btn btn-soft" style="margin-top:14px;width:auto" href="#/">${t('btnBack')}</a></div>`, 'home');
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
          ${it.item_condition ? `<div><b>${t('lblCondition')}:</b> ${esc(fmtCondition(it.item_condition))}</div>` : ''}
          ${isStaffOrAdmin && it.storage_location ? `<div><b>${t('lblStorage')}:</b> ${esc(it.storage_location)}</div>` : ''}
          ${isStaffOrAdmin && it.secret_notes ? `<div class="tk-secret-box"><b>${t('lblSecret')}:</b> ${esc(it.secret_notes)}</div>` : ''}
        </div>

        ${canClaim ? `
          <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border)">
            <h3 style="margin:0 0 8px">${t('btnClaim')}</h3>
            <form id="claimForm" novalidate>
              <div class="field" style="margin-bottom:10px">
                <label>${t('claimName')} <span class="req">*</span></label>
                <input type="text" name="claimant_name" value="${esc(session?.name || '')}" placeholder="${esc(t('claimNamePh'))}">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>${t('claimNim')} <span class="req">*</span></label>
                <input type="text" name="student_id" placeholder="${esc(t('claimNimPh'))}">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>${t('claimEmail')} <span class="req">*</span></label>
                <input type="email" name="email" value="${esc(session?.email || '')}" placeholder="${esc(t('claimEmailPh'))}">
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>${t('claimProof')} <span class="req">*</span></label>
                <textarea name="proof_description" rows="3" placeholder="${esc(t('claimProofPh'))}"></textarea>
              </div>
              <div class="field" style="margin-bottom:10px">
                <label>${t('claimPhoto')}</label>
                <input type="file" id="proofPhotoInp" accept="image/*">
              </div>
              <p class="err" id="claimErr"></p>
              <button type="submit" class="btn btn-primary" id="submitClaimBtn">${t('claimSubmit')}</button>
            </form>
          </div>
        ` : ''}
      </div>
    </div>
  `, it.type === 'lost' ? 'lost' : 'found');

  const proofPhotoInp = $('#proofPhotoInp');
  if (proofPhotoInp) {
    tkEnhanceFileInput(proofPhotoInp);
    proofPhotoInp.onchange = e => {
      const f = e.target.files?.[0];
      if (f) compressImage(f, dataUrl => { proofImgData = dataUrl; toast(t('proofReady')); });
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
        errEl.textContent = t('claimErrReq');
        return;
      }

      btn.disabled = true;
      btn.textContent = t('sending');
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
        if (!res.ok) throw new Error(data.error || t('claimFail'));

        toast(t('claimOk'));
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
        btn.textContent = t('claimSubmit');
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
          <label>${t('repType')} <span class="req">*</span></label>
          <select name="type" id="repTypeSel">
            <option value="lost">${t('typeLost')}</option>
            <option value="found">${t('typeFound')}</option>
          </select>
        </div>
        ${field(t('lblItemName'), `<input type="text" name="title" placeholder="${esc(t('repNamePh'))}">`)}
        ${field(t('lblCategoryField'), `<select name="category_id">${categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>`)}
        ${field(t('lblLocationField'), `<select name="location_id">${locations.map(l => `<option value="${l.id}">${esc(l.name)}</option>`).join('')}</select>`)}
        ${field(t('lblDesc'), `<textarea name="description" rows="3" placeholder="${esc(t('repDescPh'))}"></textarea>`)}
        <div class="field" style="margin-bottom:12px">
          <label>${t('repTags')}</label>
          <input type="text" name="tags" placeholder="${esc(t('repTagsPh'))}">
        </div>
        ${field(t('repReporter'), `<input type="text" name="reporter_name" value="${esc(session?.name || '')}" placeholder="${esc(t('repReporterPh'))}">`)}
        ${field(t('repContact'), `<input type="email" name="reporter_email" value="${esc(session?.email || '')}" placeholder="${esc(t('claimEmailPh'))}">`)}

        ${isStaffOrAdmin ? `
          <div style="padding:14px;background:var(--bg);border-radius:12px;margin-bottom:14px">
            <div style="font-size:12px;font-weight:700;color:#C8102E;margin-bottom:10px">${t('repInternal')}</div>
            <div class="field" style="margin-bottom:10px">
              <label>${t('recvStorage')}</label>
              <input type="text" name="storage_location" placeholder="${esc(t('repStoragePh'))}">
            </div>
            <div class="field" style="margin-bottom:10px">
              <label>${t('recvCondition')}</label>
              <input type="text" name="item_condition" placeholder="${esc(t('repCondPh'))}">
            </div>
            <div class="field">
              <label>${t('repSecret')}</label>
              <textarea name="secret_notes" rows="2" placeholder="${esc(t('repSecretPh'))}"></textarea>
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

  tkEnhanceFileInput($('#repPhotoInp'));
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
      errEl.textContent = t('repErrReq');
      return;
    }

    btn.disabled = true;
    btn.textContent = t('sending');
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
      if (!res.ok) throw new Error(data.error || t('repFail'));

      toast(t('repOk'));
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
      toast(t('sessionExpired'));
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
    toast(t('sessionVerifyFail'));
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
    // Barang yang sudah dikembalikan tidak muncul di daftar utama (kecuali dicentang "tampilkan")
    if (r.status === 'returned' && !showReturned) return false;
    if (adminTypeFilter !== 'all' && r.type !== adminTypeFilter) return false;
    if (accountSearch && !`${r.title} ${r.location} ${r.category} ${r.reporter_name}`.toLowerCase().includes(accountSearch.toLowerCase())) return false;
    return true;
  });
  const returnedCount = reports.filter(r => r.status === 'returned').length;

  const filteredClaims = claims.filter(c => {
    // Klaim yang sudah selesai diserahkan masuk ke log, bukan antrian kerja
    if (c.pickup_code_used) return false;
    if (accountSearch && !`${c.report_title} ${c.claimant_name} ${c.student_id} ${c.proof_description}`.toLowerCase().includes(accountSearch.toLowerCase())) return false;
    return true;
  });

  const navButtons = [
    ['overview', I.grid, t('tabOverview')],
    ...(isStaffOrAdmin ? [
      ['all_reports', I.box, t('tabReports')],
      ['all_claims', I.shield, t('tabClaims')],
      ['handovers', I.found, t('tabHandovers')]
    ] : []),
    ...(isAdmin ? [['users', I.users, t('tabUsers')]] : [])
  ];

  const typeLabel = ty => ty === 'lost' ? t('typeLost') : t('typeFound');
  const th = (k) => `<th style="padding:10px;white-space:nowrap">${t(k)}</th>`;
  const emptyRow = (cols, k) => `<tr><td colspan="${cols}" style="padding:20px;text-align:center" class="hint">${t(k)}</td></tr>`;

  let mainPanel = '';
  if (accountTab === 'overview') {
    const pendingReportsCount = reports.filter(r => r.status === 'pending').length;
    const pendingClaimsCount = claims.filter(c => c.status === 'pending' || c.status === 'need_more_proof').length;

    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px">
        <div>
          <h2 style="margin:0 0 4px">${t('dashTitle')}</h2>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${roleBadge(session.role)}
            <span class="hint">${esc(session.name)} (${esc(session.username || session.email)})</span>
          </div>
        </div>
        <a class="tk-btn-primary" href="#/report">${I.plus} ${t('addReport')}</a>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:24px">
        <button type="button" class="card tk-stat-card" data-goto-tab="all_reports">
          <div class="hint">${t('statTotal')}</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px">${reports.length}</div>
        </button>
        <button type="button" class="card tk-stat-card" data-goto-tab="all_reports">
          <div class="hint">${t('statPending')}</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#b45309">${pendingReportsCount}</div>
        </button>
        <button type="button" class="card tk-stat-card" data-goto-tab="all_claims">
          <div class="hint">${t('statClaims')}</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#C8102E">${pendingClaimsCount}</div>
        </button>
        <button type="button" class="card tk-stat-card" data-goto-tab="handovers">
          <div class="hint">${t('statHandovers')}</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;color:#15803d">${handoversList.length}</div>
        </button>
      </div>
    `;
  } else if (accountTab === 'all_reports' && isStaffOrAdmin) {
    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <h2 style="margin:0">${t('reportsTitle')}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <select id="admTypeSel" style="padding:8px 12px;border-radius:10px">
            <option value="all" ${adminTypeFilter === 'all' ? 'selected' : ''}>${t('allTypes')}</option>
            <option value="found" ${adminTypeFilter === 'found' ? 'selected' : ''}>${t('onlyFound')}</option>
            <option value="lost" ${adminTypeFilter === 'lost' ? 'selected' : ''}>${t('onlyLost')}</option>
          </select>
          <input type="text" id="accSearchInp" value="${esc(accountSearch)}" placeholder="${esc(t('searchItemReporter'))}" style="padding:8px 12px;border-radius:10px">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;cursor:pointer">
            <input type="checkbox" id="showReturnedChk" ${showReturned ? 'checked' : ''} style="width:15px;height:15px"> ${t('showReturned')}${returnedCount ? ` (${returnedCount})` : ''}
          </label>
        </div>
      </div>

      <div class="card tk-table-wrap" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              ${th('thItem')}${th('thType')}${th('thStatus')}${th('thAdminActions')}
            </tr>
          </thead>
          <tbody>
            ${filteredReports.map(r => `
              <tr style="border-bottom:1px solid var(--border);vertical-align:top">
                <td style="padding:10px">
                  <a href="#/item/${r.id}" style="font-weight:700">${esc(r.title)}</a>
                  <div class="hint">${esc(r.category)} &middot; ${esc(r.location)} &middot; ${t('reporter')}: ${esc(r.reporter_name)}</div>
                  ${r.item_condition ? `<div class="hint">${t('lblCondition')}: ${esc(fmtCondition(r.item_condition))}</div>` : ''}
                  ${r.storage_location ? `<div class="tk-secret-box"><b>${t('shelf')}:</b> ${esc(r.storage_location)}${r.secret_notes ? `<br><b>${t('secretTraits')}:</b> ${esc(r.secret_notes)}` : ''}</div>` : ''}
                </td>
                <td style="padding:10px">${typeBadge(r.type)}</td>
                <td style="padding:10px">
                  ${statusBadge(r.status)}
                  ${r.type === 'found' ? `<div style="font-size:11.5px;margin-top:4px;color:${r.received_by_staff ? '#15803d' : '#b45309'}">${r.received_by_staff ? '&#10003; ' + t('receivedAtPost') : t('notReceived')}</div>` : ''}
                </td>
                <td style="padding:10px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${r.type === 'found' && r.status !== 'returned' ? `<button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px" data-recv-id="${r.id}">${t('btnReceive')}</button>` : ''}
                    ${isAdmin && r.status === 'pending' && (r.type !== 'found' || r.received_by_staff) ? `<button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-rep-status="under_verification" data-rep-id="${r.id}">${t('btnPublish')}</button>` : ''}
                    ${isAdmin ? `<button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px;color:#C8102E" data-rep-del="${r.id}">${t('btnDelete')}</button>` : ''}
                  </div>
                </td>
              </tr>
            `).join('') || emptyRow(4, 'noReports')}
          </tbody>
        </table>
      </div>
    `;
  } else if (accountTab === 'all_claims' && isStaffOrAdmin) {
    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <h2 style="margin:0">${t('claimsTitle')}</h2>
        <input type="text" id="accSearchInp" value="${esc(accountSearch)}" placeholder="${esc(t('searchClaim'))}" style="padding:8px 12px;border-radius:10px">
      </div>

      <div class="card tk-table-wrap" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              ${th('recvItem')}${th('thClaimant')}${th('thProof')}${th('thStatus')}${th('thAction')}
            </tr>
          </thead>
          <tbody>
            ${filteredClaims.map(c => `
              <tr style="border-bottom:1px solid var(--border);vertical-align:top">
                <td style="padding:10px;font-weight:700">${esc(c.report_title)}</td>
                <td style="padding:10px">
                  <b>${esc(c.claimant_name)}</b><br>
                  <span class="hint">${t('claimNim')}: ${esc(c.student_id || '-')}</span><br>
                  <span class="hint">${esc(c.email)}</span>
                </td>
                <td style="padding:10px;max-width:280px">${esc(c.proof_description)}${c.admin_notes ? `<div class="hint" style="margin-top:4px"><b>${t('logNote')}:</b> ${esc(c.admin_notes)}</div>` : ''}</td>
                <td style="padding:10px">
                  ${statusBadge(c.status)}
                  ${c.pickup_code ? `<br><span class="tk-pickup-pill">${esc(c.pickup_code)}</span>` : ''}
                </td>
                <td style="padding:10px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${isAdmin && (c.status === 'pending' || c.status === 'need_more_proof') ? `
                      <button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-clm-act="approved" data-clm-id="${c.id}">${t('btnApprove')}</button>
                      <button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px" data-clm-act="need_more_proof" data-clm-id="${c.id}">${t('btnAskProof')}</button>
                      <button type="button" class="tk-btn-soft" style="padding:6px 10px;font-size:12px;color:#C8102E" data-clm-act="rejected" data-clm-id="${c.id}">${t('btnReject')}</button>
                    ` : ''}
                    ${c.status === 'approved' && !c.pickup_code_used ? `
                      <button type="button" class="tk-btn-primary" style="padding:6px 10px;font-size:12px" data-hnd-id="${c.id}">${t('btnHandover')}</button>
                    ` : ''}
                  </div>
                </td>
              </tr>
            `).join('') || emptyRow(5, 'noClaims')}
          </tbody>
        </table>
      </div>
    `;
  } else if (accountTab === 'handovers' && isStaffOrAdmin) {
    // ---- LOG AKTIVITAS: siapa (nama/username/role), melakukan apa, ke objek mana, kapan (tanggal + jam) ----
    const actionMeta = {
      create_report: ['actCreateReport', ''], staff_receive_item: ['actReceive', 'is-receive'],
      update_report_status: ['actUpdateStatus', ''], delete_report: ['actDeleteReport', 'is-reject'],
      create_claim: ['actCreateClaim', ''], update_claim_status: ['actClaimStatus', ''],
      complete_handover: ['actHandover', 'is-handover'], update_user_role: ['actUserRole', ''], login: ['actLogin', '']
    };
    const targetLabel = tt => ({ report: t('tgtReport'), claim: t('tgtClaim'), handover: t('tgtHandover'), user: t('tgtUser') }[tt] || tt);
    const statusWord = { approved: t('stApproved'), rejected: t('stRejected'), need_more_proof: t('stNeedProof'), pending: t('stPending'),
      under_verification: t('stActive'), claimed: t('stClaimed'), returned: t('stReturned'), closed: t('stStored') };
    const fill = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '-');
    // Detail log baru berupa JSON terstruktur -> disusun menjadi kalimat sesuai bahasa. Log lama (teks biasa) ditampilkan apa adanya.
    const buildLogText = l => {
      let d;
      try { d = JSON.parse(l.details); } catch { d = null; }
      if (!d || typeof d !== 'object') {
        // Entri lama (sebelum log terstruktur): terjemahkan pola yang dikenal, sisanya tampil apa adanya.
        let raw = String(l.details || '');
        const mStatus = /^Status(?: klaim)? diubah (?:ke|menjadi) (\w+)$/.exec(raw);
        if (mStatus) raw = fill(t(l.action === 'update_claim_status' ? 'lgLegacyClaimStatus' : 'lgLegacyStatus'), { status: statusWord[mStatus[1]] || mStatus[1] });
        else if (/^Menghapus laporan$/.test(raw)) raw = fill(t('lgLegacyDelete'), {});
        else { const mRole = /^Role diubah menjadi (\w+)$/.exec(raw); if (mRole) raw = fill(t('lgRole'), { role: roleLabel(mRole[1]) }); }
        return { text: esc(raw), extra: [] };
      }
      const o = { ...d, status: statusWord[d.status] || d.status, role: d.role ? roleLabel(d.role) : d.role, type: d.type ? typeLabel(d.type).toLowerCase() : d.type };
      const extra = [];
      let text;
      switch (l.action) {
        case 'create_report': text = fill(t('lgCreateReport'), o); break;
        case 'staff_receive_item': text = fill(t('lgReceive'), o); if (d.condition) extra.push([t('lblCondition'), esc(fmtCondition(d.condition))]); break;
        case 'update_report_status': text = fill(t('lgStatus'), o); break;
        case 'delete_report': text = fill(t('lgDelete'), o); break;
        case 'create_claim': text = fill(t('lgClaim'), o); break;
        case 'update_claim_status': text = fill(t('lgClaimStatus'), o); if (d.note) extra.push([t('logNote'), esc(d.note)]); break;
        case 'complete_handover': text = fill(t('lgHandover'), o); if (d.storage) extra.push([t('logFrom'), esc(d.storage)]); if (d.note) extra.push([t('logNote'), esc(d.note)]); break;
        case 'update_user_role': text = fill(t('lgRole'), o); break;
        case 'login': text = fill(t('lgLogin'), o); break;
        default: text = Object.entries(d).map(([k, v]) => `${k}: ${v}`).join(', ');
      }
      return { text: esc(text), extra };
    };
    const q = logSearch.toLowerCase();

    let entries;
    if (logTab === 'handover') {
      entries = handoversList.map(h => ({
        when: h.handover_date, actor: h.staff_name, username: h.staff_username, role: h.staff_role,
        action: 'complete_handover', cls: 'is-handover', label: t('actHandover'),
        text: `${esc(h.item_title)}`,
        meta: [
          [t('logRecipient'), `${esc(h.recipient_name)} (${esc(h.recipient_nim)})`],
          [t('logFrom'), esc(h.storage_location || '-')],
          [t('logKtm'), h.ktm_verified ? t('logYes') : '-'],
          [t('logCode'), esc(h.pickup_code_masked || '-')],
          ...(h.notes ? [[t('logNote'), esc(h.notes)]] : [])
        ],
        hay: `${h.item_title} ${h.recipient_name} ${h.recipient_nim} ${h.staff_name} ${h.staff_username} ${h.notes}`
      }));
    } else {
      entries = auditLogs.map(l => {
        const [labKey, cls] = actionMeta[l.action] || ['actOther', ''];
        const built = buildLogText(l);
        return {
          when: l.created_at, actor: l.actor_name, username: l.actor_username, role: l.actor_role,
          action: l.action, cls, label: t(labKey),
          text: built.text,
          meta: [...built.extra, [t('logTarget'), `${esc(targetLabel(l.target_type))} <span style="font-family:monospace">#${esc(String(l.target_id).slice(0, 8))}</span>`]],
          hay: `${l.actor_name} ${l.actor_username} ${l.action} ${built.text} ${l.target_type}`
        };
      });
    }
    entries = entries.filter(en => !q || en.hay.toLowerCase().includes(q)).sort((a, b) => new Date(b.when) - new Date(a.when));

    mainPanel = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:14px">
        <div>
          <h2 style="margin:0 0 4px">${t('logTitle')}</h2>
          <p class="hint" style="margin:0">${t('logSub')}</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <div class="tk-log-tabs">
            <button type="button" data-log-tab="all" class="${logTab === 'all' ? 'active' : ''}">${t('logTabAll')}</button>
            <button type="button" data-log-tab="handover" class="${logTab === 'handover' ? 'active' : ''}">${t('logTabHandover')} (${handoversList.length})</button>
          </div>
          <input type="text" id="logSearchInp" value="${esc(logSearch)}" placeholder="${esc(t('logSearch'))}" style="padding:8px 12px;border-radius:10px;min-width:220px;flex:1 1 220px">
        </div>
      </div>
      <div class="card">
        <div class="tk-log-list">
          ${entries.map(en => `
            <div class="tk-log-row">
              <div class="tk-log-time"><b>${fmtDate(en.when)}</b>${fmtTime(en.when)}</div>
              <div>
                <div class="tk-log-head">
                  <span class="tk-log-actor">${esc(en.actor || '-')}</span>
                  ${en.username ? `<span class="tk-log-actor-handle">@${esc(en.username)}</span>` : ''}
                  ${en.role ? roleBadge(en.role) : ''}
                  <span class="tk-log-action ${en.cls}">${esc(en.label)}</span>
                </div>
                ${en.text ? `<div class="tk-log-body">${en.text}</div>` : ''}
                <div class="tk-log-meta">${en.meta.map(([k, v]) => `<span>${k}: <b>${v}</b></span>`).join('')}</div>
              </div>
            </div>
          `).join('') || `<p class="hint" style="padding:20px;text-align:center;margin:0">${t(logTab === 'handover' ? 'logHandoverEmpty' : 'logEmpty')}</p>`}
        </div>
      </div>
    `;
  } else if (accountTab === 'users' && isAdmin) {
    mainPanel = `
      <h2 style="margin:0 0 14px">${t('usersTitle')}</h2>
      <div class="card tk-table-wrap" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          <thead>
            <tr style="text-align:left;border-bottom:1px solid var(--border)">
              ${th('thName')}${th('thUserEmail')}${th('thRole')}${th('thChangeRole')}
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
                    <option value="student" ${u.role === 'student' ? 'selected' : ''}>${t('roleStudent')}</option>
                    <option value="petugas" ${u.role === 'petugas' ? 'selected' : ''}>${t('roleStaff')}</option>
                    <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>${t('roleAdmin')}</option>
                  </select>
                </td>
              </tr>
            `).join('') || emptyRow(4, 'noUsers')}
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

  document.querySelectorAll('[data-goto-tab]').forEach(btn => {
    btn.onclick = () => {
      accountTab = btn.dataset.gotoTab;
      renderAccountPortal();
    };
  });

  const showRetChk = $('#showReturnedChk');
  if (showRetChk) showRetChk.onchange = e => { showReturned = e.target.checked; renderAccountPortal(); };

  document.querySelectorAll('[data-log-tab]').forEach(b => b.onclick = () => { logTab = b.dataset.logTab; renderAccountPortal(); });
  const logSearchInp = $('#logSearchInp');
  if (logSearchInp) {
    logSearchInp.oninput = e => {
      logSearch = e.target.value;
      renderAccountPortal();
      const r2 = $('#logSearchInp');
      if (r2) { r2.focus(); r2.setSelectionRange(logSearch.length, logSearch.length); }
    };
  }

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
      const res = await apiFetch(`/api/v1/admin/reports/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || t('statusFail')); return; }
      toast(t('statusUpdated'));
      await syncDatabase();
      renderAccountPortal();
    };
  });

  document.querySelectorAll('[data-rep-del]').forEach(btn => {
    btn.onclick = async () => {
      const okDel = await askDialog({ title: t('dlgDeleteTitle'), message: t('dlgDeleteMsg'), confirmText: t('dlgDeleteBtn'), danger: true });
      if (!okDel) return;
      const id = btn.dataset.repDel;
      const res = await apiFetch(`/api/v1/admin/reports/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ action: 'delete' })
      });
      if (res.ok) {
        toast(t('reportDeleted'));
        await syncDatabase();
        renderAccountPortal();
      }
    };
  });

  document.querySelectorAll('[data-clm-act]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.clmId;
      const status = btn.dataset.clmAct;
      const needNote = status === 'rejected' || status === 'need_more_proof';
      const noteTitle = { approved: t('dlgClaimApprove'), rejected: t('dlgClaimReject'), need_more_proof: t('dlgClaimMore') }[status];
      const noteVal = await askDialog({
        title: noteTitle,
        message: t('dlgClaimMsg'),
        input: { label: t('dlgNoteLabel'), placeholder: t('dlgNotePh'), required: needNote, requiredMsg: t('dlgNoteReq') },
        confirmText: t('dlgConfirm'),
        danger: status === 'rejected'
      });
      if (noteVal === null) return;
      const admin_notes = noteVal;
      const res = await apiFetch(`/api/v1/admin/claims/${id}`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status, admin_notes })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || t('claimFail2')); return; }
      toast(data.pickup_code ? `${t('claimApprovedCode')}: ${data.pickup_code}` : t('claimUpdated'));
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
      const res = await apiFetch(`/api/v1/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ role })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { toast(data.error || t('roleFail')); return; }
      toast(t('roleUpdated'));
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