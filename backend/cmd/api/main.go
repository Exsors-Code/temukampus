package main

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	_ "github.com/jackc/pgx/v5/stdlib"
	"golang.org/x/crypto/bcrypt"
)

type server struct{ db *sql.DB }

type authUser struct {
	ID       string
	Email    string
	Username string
	Name     string
	Role     string
}

type loginRequest struct {
	Username string `json:"username"`
	Email    string `json:"email"`
	Password string `json:"password"`
}

type createReportRequest struct {
	Type            string   `json:"type"`
	Title           string   `json:"title"`
	Description     string   `json:"description"`
	Tags            []string `json:"tags"`
	SecretNotes     string   `json:"secret_notes"`
	StorageLocation string   `json:"storage_location"`
	ItemCondition   string   `json:"item_condition"`
	IncidentDate    string   `json:"incident_date"`
	CategoryID      string   `json:"category_id"`
	LocationID      string   `json:"location_id"`
	ImageURL        string   `json:"image_url"`
	ReporterName    string   `json:"reporter_name"`
	ReporterEmail   string   `json:"reporter_email"`
}

type staffReceiveRequest struct {
	StorageLocation string `json:"storage_location"`
	ItemCondition   string `json:"item_condition"`
	SecretNotes     string `json:"secret_notes"`
	ImageURL        string `json:"image_url"`
}

type updateStatusRequest struct {
	Status     string `json:"status"`
	Action     string `json:"action"`
	AdminNotes string `json:"admin_notes"`
}

type createClaimRequest struct {
	ReportID         string `json:"report_id"`
	ClaimantName     string `json:"claimant_name"`
	StudentID        string `json:"student_id"`
	Email            string `json:"email"`
	ProofDescription string `json:"proof_description"`
	ProofImageURL    string `json:"proof_image_url"`
}

type handoverRequest struct {
	ClaimID         string `json:"claim_id"`
	RecipientName   string `json:"recipient_name"`
	RecipientNIM    string `json:"recipient_nim"`
	PickupCode      string `json:"pickup_code"`
	KTMVerified     bool   `json:"ktm_verified"`
	StorageLocation string `json:"storage_location"`
	Notes           string `json:"notes"`
}

type updateRoleRequest struct {
	Role string `json:"role"`
}

func main() {
	loadDotEnv(".env")
	dsn := "host=" + env("DB_HOST", "localhost") +
		" port=" + env("DB_PORT", "5432") +
		" user=" + env("DB_USER", "postgres") +
		" password=" + env("DB_PASSWORD", "") +
		" dbname=" + env("DB_NAME", "temukampus") +
		" sslmode=" + env("DB_SSLMODE", "disable")

	db, err := sql.Open("pgx", dsn)
	if err != nil {
		log.Fatal("Gagal membuka koneksi PostgreSQL: ", err)
	}
	db.SetMaxOpenConns(10)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(30 * time.Minute)

	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()
	if err := db.PingContext(ctx); err != nil {
		log.Fatal("Database PostgreSQL tidak dapat diakses: ", err)
	}
	log.Println("Database PostgreSQL terhubung")

	s := &server{db: db}
	s.ensureSchemaAndDefaults()

	r := chi.NewRouter()
	r.Use(middleware.RequestID, middleware.RealIP, middleware.Logger, middleware.Recoverer, middleware.Timeout(30*time.Second))
	r.Use(corsMiddleware)

	r.Get("/healthz", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, 200, map[string]string{"status": "ok", "database": "connected"})
	})

	r.Route("/api/v1", func(r chi.Router) {
		r.Get("/ping", func(w http.ResponseWriter, _ *http.Request) {
			writeJSON(w, 200, map[string]string{"message": "pong"})
		})

		// Autentikasi & Sesi Administrator (Cookie HttpOnly 12 Jam)
		r.Post("/auth/login", s.login)
		r.Get("/auth/me", s.me)
		r.Post("/auth/logout", s.logout)

		// Master Data
		r.Get("/categories", s.listCategories)
		r.Get("/locations", s.listLocations)
		r.Get("/tags", s.listTags)

		// Reports (Publik dapat melihat & melapor, Admin mengelola)
		r.Get("/reports", s.listReports)
		r.Post("/reports", s.createReport)

		// Operasional Penyimpanan & Serah Terima Barang
		r.Patch("/staff/reports/{id}/receive", s.staffReceiveItem)
		r.Get("/staff/handovers", s.listHandovers)
		r.Post("/staff/handovers", s.createHandover)

		// Khusus Admin (Publikasi, Moderasi, Verifikasi Klaim, Manajemen User, Audit Log)
		r.Patch("/admin/reports/{id}", s.adminUpdateReport)
		r.Get("/admin/users", s.adminListUsers)
		r.Patch("/admin/users/{id}/role", s.adminUpdateUserRole)
		r.Get("/admin/audit-logs", s.adminListAuditLogs)

		// Claims (Publik mengajukan klaim, Admin memverifikasi)
		r.Get("/claims", s.listClaims)
		r.Post("/claims", s.createClaim)
		r.Patch("/admin/claims/{id}", s.adminUpdateClaim)
	})

	port := env("PORT", "8080")
	log.Printf("TemuKampus API berjalan di http://localhost:%s", port)
	log.Fatal(http.ListenAndServe(":"+port, r))
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if origin != "" {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Credentials", "true")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func (s *server) ensureSchemaAndDefaults() {
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()

	stmts := []string{
		`ALTER TABLE reports ALTER COLUMN image_url TYPE TEXT`,
		`ALTER TABLE claims ALTER COLUMN proof_image_url TYPE TEXT`,
		`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check`,
		`UPDATE users SET role = 'petugas' WHERE role = 'campus_staff'`,
		`ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('student', 'petugas', 'campus_staff', 'admin'))`,
		`ALTER TABLE claims DROP CONSTRAINT IF EXISTS claims_status_check`,
		`ALTER TABLE claims ADD CONSTRAINT claims_status_check CHECK (status IN ('pending', 'need_more_proof', 'approved', 'rejected'))`,
		`ALTER TABLE reports ADD COLUMN IF NOT EXISTS secret_notes TEXT NOT NULL DEFAULT ''`,
		`ALTER TABLE reports ADD COLUMN IF NOT EXISTS storage_location VARCHAR(255) NOT NULL DEFAULT ''`,
		`ALTER TABLE reports ADD COLUMN IF NOT EXISTS item_condition VARCHAR(255) NOT NULL DEFAULT ''`,
		`ALTER TABLE reports ADD COLUMN IF NOT EXISTS incident_date VARCHAR(100) NOT NULL DEFAULT ''`,
		`ALTER TABLE reports ADD COLUMN IF NOT EXISTS received_by_staff BOOLEAN NOT NULL DEFAULT FALSE`,
		`ALTER TABLE claims ADD COLUMN IF NOT EXISTS student_id VARCHAR(50) NOT NULL DEFAULT ''`,
		`ALTER TABLE claims ADD COLUMN IF NOT EXISTS admin_notes TEXT NOT NULL DEFAULT ''`,
		`ALTER TABLE claims ADD COLUMN IF NOT EXISTS pickup_code VARCHAR(32) NOT NULL DEFAULT ''`,
		`ALTER TABLE claims ADD COLUMN IF NOT EXISTS pickup_code_used BOOLEAN NOT NULL DEFAULT FALSE`,
		`ALTER TABLE handovers ADD COLUMN IF NOT EXISTS recipient_name VARCHAR(255) NOT NULL DEFAULT ''`,
		`ALTER TABLE handovers ADD COLUMN IF NOT EXISTS recipient_nim VARCHAR(50) NOT NULL DEFAULT ''`,
		`ALTER TABLE handovers ADD COLUMN IF NOT EXISTS ktm_verified BOOLEAN NOT NULL DEFAULT FALSE`,
		`ALTER TABLE handovers ADD COLUMN IF NOT EXISTS pickup_code VARCHAR(32) NOT NULL DEFAULT ''`,
		`CREATE TABLE IF NOT EXISTS tags (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name VARCHAR(100) UNIQUE NOT NULL
		)`,
		`CREATE TABLE IF NOT EXISTS report_tags (
			report_id UUID NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
			tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
			PRIMARY KEY (report_id, tag_id)
		)`,
		`CREATE TABLE IF NOT EXISTS audit_logs (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
			actor_role VARCHAR(50) NOT NULL,
			action VARCHAR(100) NOT NULL,
			target_type VARCHAR(50) NOT NULL,
			target_id VARCHAR(100) NOT NULL,
			details TEXT NOT NULL DEFAULT '',
			created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
		)`,
	}
	for _, q := range stmts {
		if _, err := s.db.ExecContext(ctx, q); err != nil {
			log.Printf("Info migrasi schema (%s): %v", q[:min(len(q), 55)], err)
		}
	}

	defaultCats := []string{"Dokumen", "Elektronik", "Tas", "Barang Pribadi", "Pakaian", "Kunci", "Lainnya"}
	for _, c := range defaultCats {
		_, _ = s.db.ExecContext(ctx, `INSERT INTO categories(name) VALUES($1) ON CONFLICT (name) DO NOTHING`, c)
	}

	defaultLocs := []string{"Perpustakaan", "Laboratorium", "Kantin", "Auditorium", "Gazebo", "Area Parkir", "Ruang Kelas", "Gedung Olahraga", "Pos Keamanan / Layanan Kampus"}
	for _, l := range defaultLocs {
		_, _ = s.db.ExecContext(ctx, `INSERT INTO locations(name) VALUES($1) ON CONFLICT (name) DO NOTHING`, l)
	}

	// Akun Administrator default jika belum ada di database
	adminUser := env("ADMIN_USERNAME", "admin")
	adminPass := env("ADMIN_PASSWORD", "AdminTemuKampus123!")
	if hash, err := bcrypt.GenerateFromPassword([]byte(adminPass), bcrypt.DefaultCost); err == nil {
		_, _ = s.db.ExecContext(ctx, `
			INSERT INTO users(username, email, password_hash, role, full_name)
			VALUES($1, $2, $3, 'admin', 'Administrator Kampus')
			ON CONFLICT (username) DO NOTHING
		`, adminUser, adminUser+"@temukampus.local", string(hash))
	}

	// Akun fallback untuk pelapor publik agar constraint NOT NULL user_id tetap terjaga
	if hash, err := bcrypt.GenerateFromPassword([]byte("PublicSystemPlaceholder!"), bcrypt.DefaultCost); err == nil {
		_, _ = s.db.ExecContext(ctx, `
			INSERT INTO users(username, email, password_hash, role, full_name)
			VALUES('public_reporter', 'publik@temukampus.local', $1, 'student', 'Pelapor Publik')
			ON CONFLICT (email) DO NOTHING
		`, string(hash))
	}
}

func (s *server) resolvePublicUserID(ctx context.Context, name, email string) (string, error) {
	cleanEmail := strings.ToLower(strings.TrimSpace(email))
	cleanName := strings.TrimSpace(name)
	if cleanName == "" {
		cleanName = "Pelapor Publik"
	}

	if cleanEmail != "" {
		var existingID string
		err := s.db.QueryRowContext(ctx, `SELECT id::text FROM users WHERE LOWER(email) = $1 LIMIT 1`, cleanEmail).Scan(&existingID)
		if err == nil {
			return existingID, nil
		}

		hash, _ := bcrypt.GenerateFromPassword([]byte("PublicPortalUser!"), bcrypt.DefaultCost)
		var newID string
		err = s.db.QueryRowContext(ctx, `
			INSERT INTO users(email, username, password_hash, role, full_name)
			VALUES($1, NULL, $2, 'student', $3)
			ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name
			RETURNING id::text
		`, cleanEmail, string(hash), cleanName).Scan(&newID)
		if err == nil {
			return newID, nil
		}
	}

	var fallbackID string
	err := s.db.QueryRowContext(ctx, `SELECT id::text FROM users WHERE email = 'publik@temukampus.local' LIMIT 1`).Scan(&fallbackID)
	return fallbackID, err
}

// auditDetails membentuk detail log terstruktur (JSON) agar frontend dapat menyusun kalimat
// sesuai bahasa pengguna. Pasangan key/value dilewatkan berurutan: auditDetails("item", "Dompet", "status", "approved").
func auditDetails(kv ...string) string {
	m := map[string]string{}
	for i := 0; i+1 < len(kv); i += 2 {
		if strings.TrimSpace(kv[i+1]) != "" {
			m[kv[i]] = strings.TrimSpace(kv[i+1])
		}
	}
	b, _ := json.Marshal(m)
	return string(b)
}

// reportTitle mengambil judul laporan untuk dicantumkan di log (kosong bila tidak ditemukan).
func (s *server) reportTitle(ctx context.Context, reportID string) string {
	var title string
	_ = s.db.QueryRowContext(ctx, `SELECT title FROM reports WHERE id = $1::uuid`, reportID).Scan(&title)
	return title
}

func (s *server) logAudit(ctx context.Context, actor *authUser, action, targetType, targetID, details string) {
	var actorID any = nil
	actorRole := "public"
	if actor != nil {
		actorID = actor.ID
		actorRole = actor.Role
	}
	_, _ = s.db.ExecContext(ctx, `
		INSERT INTO audit_logs(actor_id, actor_role, action, target_type, target_id, details)
		VALUES($1::uuid, $2, $3, $4, $5, $6)
	`, actorID, actorRole, action, targetType, targetID, details)
}

func (s *server) currentUser(r *http.Request) (*authUser, error) {
	var rawToken string
	if c, err := r.Cookie("tk_session"); err == nil && c.Value != "" {
		rawToken = c.Value
	} else if c, err := r.Cookie("tk_admin_session"); err == nil && c.Value != "" {
		rawToken = c.Value
	}
	if rawToken == "" {
		if auth := r.Header.Get("Authorization"); strings.HasPrefix(auth, "Bearer ") {
			rawToken = strings.TrimSpace(strings.TrimPrefix(auth, "Bearer "))
		}
	}
	if rawToken == "" {
		return nil, sql.ErrNoRows
	}

	sum := sha256.Sum256([]byte(rawToken))
	var u authUser
	err := s.db.QueryRowContext(r.Context(), `
		SELECT u.id::text, COALESCE(u.email, ''), COALESCE(u.username, ''), COALESCE(u.full_name, ''), COALESCE(u.role, 'student')
		FROM admin_sessions a
		JOIN users u ON u.id = a.user_id
		WHERE a.token_hash = $1 AND a.expires_at > NOW()
	`, hex.EncodeToString(sum[:])).Scan(&u.ID, &u.Email, &u.Username, &u.Name, &u.Role)
	if err != nil {
		return nil, err
	}
	if u.Role == "campus_staff" {
		u.Role = "petugas"
	}
	return &u, nil
}

func (s *server) requireAuth(w http.ResponseWriter, r *http.Request) *authUser {
	u, err := s.currentUser(r)
	if err != nil {
		writeJSON(w, 401, map[string]string{"error": "Sesi tidak valid atau telah berakhir. Silakan login kembali."})
		return nil
	}
	return u
}

func (s *server) requireRole(w http.ResponseWriter, r *http.Request, roles ...string) *authUser {
	u := s.requireAuth(w, r)
	if u == nil {
		return nil
	}
	for _, allowed := range roles {
		if u.Role == allowed {
			return u
		}
	}
	writeJSON(w, 403, map[string]string{"error": "Akses ditolak: hanya administrator yang memiliki izin"})
	return nil
}

func (s *server) login(w http.ResponseWriter, r *http.Request) {
	var req loginRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	identifier := strings.ToLower(strings.TrimSpace(req.Username))
	if identifier == "" {
		identifier = strings.ToLower(strings.TrimSpace(req.Email))
	}
	if identifier == "" || req.Password == "" {
		writeJSON(w, 400, map[string]string{"error": "Username dan password wajib diisi"})
		return
	}

	var id, email, usernameVal, name, hash, role string
	err := s.db.QueryRowContext(r.Context(), `
		SELECT id::text,
		       COALESCE(email, ''),
		       COALESCE(username, ''),
		       COALESCE(full_name, ''),
		       password_hash,
		       COALESCE(role, 'student')
		FROM users
		WHERE LOWER(COALESCE(username, '')) = $1 OR LOWER(COALESCE(email, '')) = $1
		LIMIT 1
	`, identifier).Scan(&id, &email, &usernameVal, &name, &hash, &role)
	if err != nil {
		if err == sql.ErrNoRows {
			writeJSON(w, 401, map[string]string{"error": "Username atau password administrator salah"})
		} else {
			writeJSON(w, 500, map[string]string{"error": "Terjadi kesalahan server saat memeriksa akun"})
		}
		return
	}

	if err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(req.Password)); err != nil {
		writeJSON(w, 401, map[string]string{"error": "Username atau password administrator salah"})
		return
	}
	if role == "campus_staff" {
		role = "petugas"
	}
	if role != "admin" && role != "petugas" {
		writeJSON(w, 403, map[string]string{"error": "Akses ditolak: akun ini bukan akun administrator"})
		return
	}

	raw := make([]byte, 32)
	if _, err := rand.Read(raw); err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal membuat sesi"})
		return
	}
	token := hex.EncodeToString(raw)
	sum := sha256.Sum256([]byte(token))
	exp := time.Now().Add(12 * time.Hour)

	_, err = s.db.ExecContext(r.Context(), `
		INSERT INTO admin_sessions(token_hash, user_id, expires_at)
		VALUES($1, $2::uuid, $3)
	`, hex.EncodeToString(sum[:]), id, exp)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan sesi ke PostgreSQL"})
		return
	}

	http.SetCookie(w, &http.Cookie{
		Name:     "tk_session",
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		Secure:   strings.EqualFold(os.Getenv("COOKIE_SECURE"), "true"),
		Expires:  exp,
		MaxAge:   12 * 3600,
	})

	s.logAudit(r.Context(), &authUser{ID: id, Email: email, Username: usernameVal, Name: name, Role: role},
		"login", "user", id, auditDetails("name", name))

	writeJSON(w, 200, map[string]any{
		"token": token,
		"user": map[string]string{
			"id":       id,
			"name":     name,
			"username": usernameVal,
			"email":    email,
			"role":     role,
		},
	})
}

func (s *server) me(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin", "petugas")
	if u == nil {
		return
	}
	writeJSON(w, 200, map[string]any{
		"user": map[string]string{
			"id":       u.ID,
			"name":     u.Name,
			"username": u.Username,
			"email":    u.Email,
			"role":     u.Role,
		},
	})
}

func (s *server) logout(w http.ResponseWriter, r *http.Request) {
	var rawToken string
	if c, err := r.Cookie("tk_session"); err == nil && c.Value != "" {
		rawToken = c.Value
	} else if auth := r.Header.Get("Authorization"); strings.HasPrefix(auth, "Bearer ") {
		rawToken = strings.TrimSpace(strings.TrimPrefix(auth, "Bearer "))
	}
	if rawToken != "" {
		sum := sha256.Sum256([]byte(rawToken))
		_, _ = s.db.ExecContext(r.Context(), `DELETE FROM admin_sessions WHERE token_hash = $1`, hex.EncodeToString(sum[:]))
	}
	for _, name := range []string{"tk_session", "tk_admin_session"} {
		http.SetCookie(w, &http.Cookie{Name: name, Value: "", Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode, MaxAge: -1, Expires: time.Unix(0, 0)})
	}
	writeJSON(w, 200, map[string]string{"message": "Berhasil logout"})
}

func (s *server) listCategories(w http.ResponseWriter, r *http.Request) {
	rows, err := s.db.QueryContext(r.Context(), `SELECT id::text, name FROM categories ORDER BY name ASC`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat kategori"})
		return
	}
	defer rows.Close()

	list := []map[string]string{}
	for rows.Next() {
		var id, name string
		if err := rows.Scan(&id, &name); err == nil {
			list = append(list, map[string]string{"id": id, "name": name})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) listLocations(w http.ResponseWriter, r *http.Request) {
	rows, err := s.db.QueryContext(r.Context(), `SELECT id::text, name FROM locations ORDER BY name ASC`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat lokasi"})
		return
	}
	defer rows.Close()

	list := []map[string]string{}
	for rows.Next() {
		var id, name string
		if err := rows.Scan(&id, &name); err == nil {
			list = append(list, map[string]string{"id": id, "name": name})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) listTags(w http.ResponseWriter, r *http.Request) {
	rows, err := s.db.QueryContext(r.Context(), `SELECT id::text, name FROM tags ORDER BY name ASC`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat tag"})
		return
	}
	defer rows.Close()

	list := []map[string]string{}
	for rows.Next() {
		var id, name string
		if err := rows.Scan(&id, &name); err == nil {
			list = append(list, map[string]string{"id": id, "name": name})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) listReports(w http.ResponseWriter, r *http.Request) {
	caller, _ := s.currentUser(r)
	isStaff := caller != nil && (caller.Role == "petugas" || caller.Role == "admin")

	rows, err := s.db.QueryContext(r.Context(), `
		SELECT r.id::text, r.type, r.title, r.description,
		       COALESCE(r.secret_notes, ''), COALESCE(r.storage_location, ''),
		       COALESCE(r.item_condition, ''), COALESCE(r.incident_date, ''),
		       COALESCE(r.received_by_staff, FALSE),
		       r.category_id::text, c.name,
		       r.location_id::text, l.name,
		       COALESCE(r.image_url, ''), COALESCE(r.status, 'pending'),
		       r.user_id::text, COALESCE(u.full_name, 'Pelapor'), COALESCE(u.email, ''),
		       COALESCE((
		           SELECT string_agg(t.name, ',' ORDER BY t.name)
		           FROM report_tags rt
		           JOIN tags t ON t.id = rt.tag_id
		           WHERE rt.report_id = r.id
		       ), ''),
		       r.created_at
		FROM reports r
		JOIN categories c ON c.id = r.category_id
		JOIN locations l ON l.id = r.location_id
		LEFT JOIN users u ON u.id = r.user_id
		ORDER BY r.created_at DESC
	`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal mengambil data laporan: " + err.Error()})
		return
	}
	defer rows.Close()

	list := []map[string]any{}
	for rows.Next() {
		var id, rType, title, desc, secretNotes, storageLoc, itemCond, incidentDate string
		var receivedByStaff bool
		var catID, catName, locID, locName, imgURL, status, ownerID, repName, repEmail, tagsCSV string
		var createdAt time.Time
		if err := rows.Scan(
			&id, &rType, &title, &desc, &secretNotes, &storageLoc, &itemCond, &incidentDate,
			&receivedByStaff, &catID, &catName, &locID, &locName, &imgURL, &status,
			&ownerID, &repName, &repEmail, &tagsCSV, &createdAt,
		); err == nil {
			if !isStaff && rType == "found" && status == "pending" {
				continue
			}
			// Barang yang sudah dikembalikan tidak tampil di daftar publik / non-staff.
			if !isStaff && status == "returned" {
				continue
			}

			tagsList := []string{}
			if tagsCSV != "" {
				tagsList = strings.Split(tagsCSV, ",")
			}

			item := map[string]any{
				"id":                id,
				"type":              rType,
				"title":             title,
				"description":       desc,
				"tags":              tagsList,
				"item_condition":    itemCond,
				"incident_date":     incidentDate,
				"received_by_staff": receivedByStaff,
				"category_id":       catID,
				"category":          catName,
				"location_id":       locID,
				"location":          locName,
				"image_url":         imgURL,
				"status":            status,
				"reporter_name":     repName,
				"created_at":        createdAt.Format(time.RFC3339),
			}
			if isStaff {
				item["secret_notes"] = secretNotes
				item["storage_location"] = storageLoc
				item["reporter_email"] = repEmail
			}
			list = append(list, item)
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) createReport(w http.ResponseWriter, r *http.Request) {
	u, _ := s.currentUser(r)

	var req createReportRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 5<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format data laporan tidak valid"})
		return
	}

	req.Type = strings.ToLower(strings.TrimSpace(req.Type))
	req.Title = strings.TrimSpace(req.Title)
	req.Description = strings.TrimSpace(req.Description)
	req.CategoryID = strings.TrimSpace(req.CategoryID)
	req.LocationID = strings.TrimSpace(req.LocationID)

	if req.Type != "lost" && req.Type != "found" {
		writeJSON(w, 400, map[string]string{"error": "Tipe laporan harus 'lost' atau 'found'"})
		return
	}
	if req.Title == "" || req.CategoryID == "" || req.LocationID == "" {
		writeJSON(w, 400, map[string]string{"error": "Nama barang, kategori, dan lokasi wajib diisi"})
		return
	}
	if req.Description == "" {
		req.Description = "-"
	}

	var userID string
	var err error
	if u != nil {
		userID = u.ID
	} else {
		userID, err = s.resolvePublicUserID(r.Context(), req.ReporterName, req.ReporterEmail)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal menyiapkan identitas pelapor"})
			return
		}
	}

	isStaff := u != nil && (u.Role == "petugas" || u.Role == "admin")
	secretNotes := ""
	storageLoc := ""
	receivedByStaff := false
	initialStatus := "pending"

	if isStaff {
		secretNotes = strings.TrimSpace(req.SecretNotes)
		storageLoc = strings.TrimSpace(req.StorageLocation)
		if req.Type == "found" {
			receivedByStaff = true
			initialStatus = "pending"
		} else {
			initialStatus = "under_verification"
		}
	} else if req.Type == "lost" {
		initialStatus = "under_verification"
	}

	var id string
	var createdAt time.Time
	err = s.db.QueryRowContext(r.Context(), `
		INSERT INTO reports(
			type, user_id, category_id, location_id, title, description,
			secret_notes, storage_location, item_condition, incident_date,
			received_by_staff, image_url, status
		)
		VALUES($1, $2::uuid, $3::uuid, $4::uuid, $5, $6, $7, $8, $9, $10, $11, NULLIF($12, ''), $13)
		RETURNING id::text, created_at
	`, req.Type, userID, req.CategoryID, req.LocationID, req.Title, req.Description,
		secretNotes, storageLoc, strings.TrimSpace(req.ItemCondition), strings.TrimSpace(req.IncidentDate),
		receivedByStaff, req.ImageURL, initialStatus,
	).Scan(&id, &createdAt)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan laporan ke database: " + err.Error()})
		return
	}

	for _, rawTag := range req.Tags {
		tagName := strings.TrimSpace(rawTag)
		if tagName == "" {
			continue
		}
		var tagID string
		if err := s.db.QueryRowContext(r.Context(), `
			INSERT INTO tags(name) VALUES($1)
			ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
			RETURNING id::text
		`, tagName).Scan(&tagID); err == nil {
			_, _ = s.db.ExecContext(r.Context(), `
				INSERT INTO report_tags(report_id, tag_id)
				VALUES($1::uuid, $2::uuid)
				ON CONFLICT DO NOTHING
			`, id, tagID)
		}
	}

	s.logAudit(r.Context(), u, "create_report", "report", id, auditDetails("item", req.Title, "type", req.Type))
	writeJSON(w, 201, map[string]any{
		"id":         id,
		"status":     initialStatus,
		"created_at": createdAt.Format(time.RFC3339),
		"message":    "Laporan berhasil disimpan ke PostgreSQL",
	})
}

func (s *server) staffReceiveItem(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "petugas", "admin")
	if u == nil {
		return
	}
	id := chi.URLParam(r, "id")

	var req staffReceiveRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 5<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	if strings.TrimSpace(req.StorageLocation) == "" {
		writeJSON(w, 400, map[string]string{"error": "Lokasi penyimpanan barang wajib diisi"})
		return
	}

	res, err := s.db.ExecContext(r.Context(), `
		UPDATE reports
		SET storage_location = $1,
		    item_condition = COALESCE(NULLIF($2, ''), item_condition),
		    secret_notes = COALESCE(NULLIF($3, ''), secret_notes),
		    image_url = COALESCE(NULLIF($4, ''), image_url),
		    received_by_staff = TRUE
		WHERE id = $5::uuid AND status NOT IN ('returned', 'rejected')
	`, strings.TrimSpace(req.StorageLocation), strings.TrimSpace(req.ItemCondition),
		strings.TrimSpace(req.SecretNotes), req.ImageURL, id)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal mencatat penerimaan barang"})
		return
	}
	if n, _ := res.RowsAffected(); n == 0 {
		writeJSON(w, 404, map[string]string{"error": "Laporan tidak ditemukan atau sudah selesai"})
		return
	}

	s.logAudit(r.Context(), u, "staff_receive_item", "report", id, auditDetails("item", s.reportTitle(r.Context(), id), "storage", req.StorageLocation, "condition", req.ItemCondition))
	writeJSON(w, 200, map[string]string{"message": "Penerimaan & lokasi penyimpanan barang berhasil dicatat"})
}

func (s *server) adminUpdateReport(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin")
	if u == nil {
		return
	}

	id := chi.URLParam(r, "id")
	var req updateStatusRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}

	if req.Action == "delete" {
		deletedTitle := s.reportTitle(r.Context(), id)
		_, err := s.db.ExecContext(r.Context(), `DELETE FROM reports WHERE id = $1::uuid`, id)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal menghapus laporan"})
			return
		}
		s.logAudit(r.Context(), u, "delete_report", "report", id, auditDetails("item", deletedTitle))
		writeJSON(w, 200, map[string]string{"message": "Laporan dihapus"})
		return
	}

	allowed := map[string]bool{
		"pending":            true,
		"under_verification": true,
		"claimed":            true,
		"returned":           true,
		"closed":             true,
		"rejected":           true,
	}
	if !allowed[req.Status] {
		writeJSON(w, 400, map[string]string{"error": "Status tidak valid"})
		return
	}

	var rType string
	var received bool
	err := s.db.QueryRowContext(r.Context(), `SELECT type, received_by_staff FROM reports WHERE id = $1::uuid`, id).Scan(&rType, &received)
	if err != nil {
		writeJSON(w, 404, map[string]string{"error": "Laporan tidak ditemukan"})
		return
	}

	if req.Status == "under_verification" && rType == "found" && !received {
		writeJSON(w, 400, map[string]string{"error": "Barang temuan belum dicatat penerimaan fisiknya (Terima & Simpan)"})
		return
	}

	_, err = s.db.ExecContext(r.Context(), `UPDATE reports SET status = $1 WHERE id = $2::uuid`, req.Status, id)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memperbarui status laporan"})
		return
	}
	s.logAudit(r.Context(), u, "update_report_status", "report", id, auditDetails("item", s.reportTitle(r.Context(), id), "status", req.Status))
	writeJSON(w, 200, map[string]string{"message": "Status laporan diperbarui"})
}

func (s *server) listClaims(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin", "petugas")
	if u == nil {
		return
	}

	rows, err := s.db.QueryContext(r.Context(), `
		SELECT cl.id::text, cl.report_id::text, r.title,
		       u.full_name, u.email, COALESCE(cl.student_id, ''),
		       cl.proof_description, COALESCE(cl.proof_image_url, ''),
		       cl.status, COALESCE(cl.admin_notes, ''),
		       COALESCE(cl.pickup_code, ''), COALESCE(cl.pickup_code_used, FALSE),
		       cl.created_at
		FROM claims cl
		JOIN reports r ON r.id = cl.report_id
		JOIN users u ON u.id = cl.user_id
		ORDER BY cl.created_at DESC
	`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat data klaim"})
		return
	}
	defer rows.Close()

	list := []map[string]any{}
	for rows.Next() {
		var id, reportID, reportTitle, claimantName, email, studentID, proofDesc, proofImg, status, adminNotes, pickupCode string
		var pickupUsed bool
		var createdAt time.Time
		if err := rows.Scan(&id, &reportID, &reportTitle, &claimantName, &email, &studentID, &proofDesc, &proofImg, &status, &adminNotes, &pickupCode, &pickupUsed, &createdAt); err == nil {
			item := map[string]any{
				"id":                id,
				"report_id":         reportID,
				"report_title":      reportTitle,
				"claimant_name":     claimantName,
				"email":             email,
				"student_id":        studentID,
				"proof_description": proofDesc,
				"proof_image_url":   proofImg,
				"status":            status,
				"admin_notes":       adminNotes,
				"pickup_code_used":  pickupUsed,
				"created_at":        createdAt.Format(time.RFC3339),
			}
			if status == "approved" {
				item["pickup_code"] = pickupCode
			}
			list = append(list, item)
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) createClaim(w http.ResponseWriter, r *http.Request) {
	u, _ := s.currentUser(r)

	var req createClaimRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 5<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format klaim tidak valid"})
		return
	}
	req.ReportID = strings.TrimSpace(req.ReportID)
	req.ClaimantName = strings.TrimSpace(req.ClaimantName)
	req.StudentID = strings.TrimSpace(req.StudentID)
	req.Email = strings.ToLower(strings.TrimSpace(req.Email))
	req.ProofDescription = strings.TrimSpace(req.ProofDescription)

	if req.ReportID == "" || req.ClaimantName == "" || req.StudentID == "" || req.Email == "" || req.ProofDescription == "" {
		writeJSON(w, 400, map[string]string{"error": "Nama lengkap, NIM, email, dan deskripsi bukti kepemilikan wajib diisi"})
		return
	}

	claimantUserID, err := s.resolvePublicUserID(r.Context(), req.ClaimantName, req.Email)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memproses identitas pengklaim"})
		return
	}

	tx, err := s.db.BeginTx(r.Context(), nil)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memulai transaksi"})
		return
	}
	defer tx.Rollback()

	var rType, rStatus string
	err = tx.QueryRowContext(r.Context(), `SELECT type, status FROM reports WHERE id = $1::uuid FOR UPDATE`, req.ReportID).Scan(&rType, &rStatus)
	if err != nil {
		writeJSON(w, 404, map[string]string{"error": "Barang tidak ditemukan"})
		return
	}
	if rType != "found" || rStatus != "under_verification" {
		writeJSON(w, 400, map[string]string{"error": "Barang ini tidak tersedia untuk diklaim (status saat ini: " + rStatus + ")"})
		return
	}

	var dupExists bool
	_ = tx.QueryRowContext(r.Context(), `
		SELECT EXISTS(
			SELECT 1 FROM claims
			WHERE report_id = $1::uuid
			  AND (user_id = $2::uuid OR student_id = $3)
			  AND status IN ('pending', 'need_more_proof', 'approved')
		)
	`, req.ReportID, claimantUserID, req.StudentID).Scan(&dupExists)
	if dupExists {
		writeJSON(w, 409, map[string]string{"error": "Sudah ada pengajuan klaim aktif untuk barang ini dengan identitas tersebut"})
		return
	}

	var id string
	err = tx.QueryRowContext(r.Context(), `
		INSERT INTO claims(report_id, user_id, student_id, proof_description, proof_image_url, status)
		VALUES($1::uuid, $2::uuid, $3, $4, NULLIF($5, ''), 'pending')
		RETURNING id::text
	`, req.ReportID, claimantUserID, req.StudentID, req.ProofDescription, req.ProofImageURL).Scan(&id)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan klaim: " + err.Error()})
		return
	}

	if err := tx.Commit(); err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyelesaikan transaksi klaim"})
		return
	}

	s.logAudit(r.Context(), u, "create_claim", "claim", id, auditDetails("item", s.reportTitle(r.Context(), req.ReportID), "claimant", req.ClaimantName, "nim", req.StudentID))
	writeJSON(w, 201, map[string]string{"id": id, "message": "Klaim berhasil dikirim untuk verifikasi Admin"})
}

func (s *server) adminUpdateClaim(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin")
	if u == nil {
		return
	}

	id := chi.URLParam(r, "id")
	var req updateStatusRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	if req.Status != "approved" && req.Status != "rejected" && req.Status != "need_more_proof" {
		writeJSON(w, 400, map[string]string{"error": "Status klaim harus approved, rejected, atau need_more_proof"})
		return
	}

	tx, err := s.db.BeginTx(r.Context(), nil)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memulai transaksi"})
		return
	}
	defer tx.Rollback()

	var reportID, currentClaimStatus string
	err = tx.QueryRowContext(r.Context(), `
		SELECT report_id::text, status FROM claims WHERE id = $1::uuid FOR UPDATE
	`, id).Scan(&reportID, &currentClaimStatus)
	if err != nil {
		writeJSON(w, 404, map[string]string{"error": "Data klaim tidak ditemukan"})
		return
	}

	var reportStatus string
	err = tx.QueryRowContext(r.Context(), `
		SELECT status FROM reports WHERE id = $1::uuid FOR UPDATE
	`, reportID).Scan(&reportStatus)
	if err != nil {
		writeJSON(w, 404, map[string]string{"error": "Laporan barang tidak ditemukan"})
		return
	}

	pickupCode := ""
	if req.Status == "approved" {
		if reportStatus == "claimed" || reportStatus == "returned" {
			writeJSON(w, 409, map[string]string{"error": "Barang ini sudah memiliki klaim yang disetujui atau sudah diserahkan"})
			return
		}
		b := make([]byte, 3)
		_, _ = rand.Read(b)
		pickupCode = "TK-" + strings.ToUpper(hex.EncodeToString(b))

		_, err = tx.ExecContext(r.Context(), `
			UPDATE claims SET status = 'approved', admin_notes = $1, pickup_code = $2 WHERE id = $3::uuid
		`, strings.TrimSpace(req.AdminNotes), pickupCode, id)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal menyetujui klaim"})
			return
		}

		_, _ = tx.ExecContext(r.Context(), `
			UPDATE claims
			SET status = 'rejected', admin_notes = 'Klaim lain untuk barang ini telah diverifikasi dan disetujui Admin'
			WHERE report_id = $1::uuid AND id <> $2::uuid AND status IN ('pending', 'need_more_proof')
		`, reportID, id)

		_, _ = tx.ExecContext(r.Context(), `UPDATE reports SET status = 'claimed' WHERE id = $1::uuid`, reportID)
	} else {
		_, err = tx.ExecContext(r.Context(), `
			UPDATE claims SET status = $1, admin_notes = $2 WHERE id = $3::uuid
		`, req.Status, strings.TrimSpace(req.AdminNotes), id)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal memperbarui status klaim"})
			return
		}
	}

	if err := tx.Commit(); err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan keputusan klaim"})
		return
	}

	s.logAudit(r.Context(), u, "update_claim_status", "claim", id, auditDetails("item", s.reportTitle(r.Context(), reportID), "status", req.Status, "note", req.AdminNotes))
	writeJSON(w, 200, map[string]any{
		"message":     "Status klaim berhasil diperbarui",
		"pickup_code": pickupCode,
	})
}

func (s *server) createHandover(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "petugas", "admin")
	if u == nil {
		return
	}

	var req handoverRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format serah terima tidak valid"})
		return
	}
	req.ClaimID = strings.TrimSpace(req.ClaimID)
	req.RecipientNIM = strings.TrimSpace(req.RecipientNIM)
	req.PickupCode = strings.ToUpper(strings.TrimSpace(req.PickupCode))

	if req.ClaimID == "" || req.RecipientNIM == "" || req.PickupCode == "" || !req.KTMVerified {
		writeJSON(w, 400, map[string]string{"error": "Klaim, NIM penerima, kode pengambilan, dan centang verifikasi KTM wajib dilengkapi"})
		return
	}

	tx, err := s.db.BeginTx(r.Context(), nil)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memulai transaksi serah terima"})
		return
	}
	defer tx.Rollback()

	var reportID, claimStatus, expectedNIM, expectedCode, claimantName string
	var codeUsed bool
	err = tx.QueryRowContext(r.Context(), `
		SELECT cl.report_id::text, cl.status, COALESCE(cl.student_id, ''), COALESCE(cl.pickup_code, ''), COALESCE(cl.pickup_code_used, FALSE), u.full_name
		FROM claims cl
		JOIN users u ON u.id = cl.user_id
		WHERE cl.id = $1::uuid FOR UPDATE
	`, req.ClaimID).Scan(&reportID, &claimStatus, &expectedNIM, &expectedCode, &codeUsed, &claimantName)
	if err != nil {
		writeJSON(w, 404, map[string]string{"error": "Data klaim tidak ditemukan"})
		return
	}

	if claimStatus != "approved" {
		writeJSON(w, 400, map[string]string{"error": "Serah terima ditolak: klaim belum berstatus Approved"})
		return
	}
	if codeUsed {
		writeJSON(w, 409, map[string]string{"error": "Kode pengambilan sudah pernah digunakan sebelumnya"})
		return
	}
	if expectedCode == "" || req.PickupCode != expectedCode {
		writeJSON(w, 400, map[string]string{"error": "Kode pengambilan tidak cocok"})
		return
	}
	if expectedNIM != "" && req.RecipientNIM != expectedNIM {
		writeJSON(w, 400, map[string]string{"error": "NIM penerima tidak cocok dengan data pengklaim yang disetujui"})
		return
	}

	var reportStatus, storageLoc string
	err = tx.QueryRowContext(r.Context(), `
		SELECT status, COALESCE(storage_location, '') FROM reports WHERE id = $1::uuid FOR UPDATE
	`, reportID).Scan(&reportStatus, &storageLoc)
	if err != nil || reportStatus == "returned" {
		writeJSON(w, 409, map[string]string{"error": "Barang ini sudah diserahkan sebelumnya"})
		return
	}

	if strings.TrimSpace(req.StorageLocation) != "" {
		storageLoc = strings.TrimSpace(req.StorageLocation)
	}
	recipientName := strings.TrimSpace(req.RecipientName)
	if recipientName == "" {
		recipientName = claimantName
	}

	var handoverID string
	err = tx.QueryRowContext(r.Context(), `
		INSERT INTO handovers(claim_id, staff_id, storage_location, handover_date, notes, recipient_name, recipient_nim, ktm_verified, pickup_code)
		VALUES($1::uuid, $2::uuid, $3, NOW(), $4, $5, $6, TRUE, $7)
		RETURNING id::text
	`, req.ClaimID, u.ID, storageLoc, strings.TrimSpace(req.Notes), recipientName, req.RecipientNIM, req.PickupCode).Scan(&handoverID)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal mencatat serah terima: " + err.Error()})
		return
	}

	_, _ = tx.ExecContext(r.Context(), `UPDATE claims SET pickup_code_used = TRUE WHERE id = $1::uuid`, req.ClaimID)
	_, _ = tx.ExecContext(r.Context(), `UPDATE reports SET status = 'returned' WHERE id = $1::uuid`, reportID)

	if err := tx.Commit(); err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyelesaikan transaksi serah terima"})
		return
	}

	s.logAudit(r.Context(), u, "complete_handover", "handover", handoverID, auditDetails("item", s.reportTitle(r.Context(), reportID), "recipient", recipientName, "nim", req.RecipientNIM, "storage", storageLoc, "note", req.Notes))
	writeJSON(w, 201, map[string]string{
		"id":      handoverID,
		"message": "Serah terima selesai. Status barang diperbarui menjadi Returned.",
	})
}

func (s *server) listHandovers(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "petugas", "admin")
	if u == nil {
		return
	}

	rows, err := s.db.QueryContext(r.Context(), `
		SELECT h.id::text, h.claim_id::text, r.title,
		       COALESCE(h.recipient_name, ''), COALESCE(h.recipient_nim, ''),
		       COALESCE(h.storage_location, ''),
		       COALESCE(NULLIF(st.full_name, ''), st.username, 'Admin'),
		       COALESCE(st.username, ''), COALESCE(st.role, ''),
		       h.handover_date, COALESCE(h.notes, ''),
		       COALESCE(h.ktm_verified, FALSE), COALESCE(h.pickup_code, '')
		FROM handovers h
		JOIN claims cl ON cl.id = h.claim_id
		JOIN reports r ON r.id = cl.report_id
		LEFT JOIN users st ON st.id = h.staff_id
		ORDER BY h.handover_date DESC
	`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat riwayat serah terima"})
		return
	}
	defer rows.Close()

	list := []map[string]any{}
	for rows.Next() {
		var id, claimID, itemTitle, recName, recNIM, storageLoc, staffName, staffUsername, staffRole, notes, pickupCode string
		var ktmVerified bool
		var handoverDate time.Time
		if err := rows.Scan(&id, &claimID, &itemTitle, &recName, &recNIM, &storageLoc, &staffName, &staffUsername, &staffRole, &handoverDate, &notes, &ktmVerified, &pickupCode); err == nil {
			if staffRole == "campus_staff" {
				staffRole = "petugas"
			}
			list = append(list, map[string]any{
				"id":                 id,
				"claim_id":           claimID,
				"item_title":         itemTitle,
				"recipient_name":     recName,
				"recipient_nim":      recNIM,
				"storage_location":   storageLoc,
				"staff_name":         staffName,
				"staff_username":     staffUsername,
				"staff_role":         staffRole,
				"handover_date":      handoverDate.Format(time.RFC3339),
				"notes":              notes,
				"ktm_verified":       ktmVerified,
				"pickup_code_masked": maskPickupCode(pickupCode),
			})
		}
	}
	writeJSON(w, 200, list)
}

// maskPickupCode menyembunyikan sebagian kode pengambilan pada log (TK-A1B2C3 -> TK-A1••••).
func maskPickupCode(code string) string {
	if len(code) <= 5 {
		return code
	}
	return code[:5] + strings.Repeat("•", len(code)-5)
}

func (s *server) adminListUsers(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin")
	if u == nil {
		return
	}

	rows, err := s.db.QueryContext(r.Context(), `
		SELECT id::text, COALESCE(full_name, ''), email, COALESCE(username, ''), role, created_at
		FROM users ORDER BY created_at DESC
	`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat daftar pengguna"})
		return
	}
	defer rows.Close()

	list := []map[string]any{}
	for rows.Next() {
		var id, name, email, usernameVal, role string
		var createdAt time.Time
		if err := rows.Scan(&id, &name, &email, &usernameVal, &role, &createdAt); err == nil {
			if role == "campus_staff" {
				role = "petugas"
			}
			list = append(list, map[string]any{
				"id":         id,
				"name":       name,
				"email":      email,
				"username":   usernameVal,
				"role":       role,
				"created_at": createdAt.Format(time.RFC3339),
			})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) adminUpdateUserRole(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin")
	if u == nil {
		return
	}

	targetID := chi.URLParam(r, "id")
	var req updateRoleRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	if req.Role != "student" && req.Role != "petugas" && req.Role != "admin" {
		writeJSON(w, 400, map[string]string{"error": "Role harus student, petugas, atau admin"})
		return
	}

	_, err := s.db.ExecContext(r.Context(), `UPDATE users SET role = $1 WHERE id = $2::uuid`, req.Role, targetID)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memperbarui role pengguna"})
		return
	}
	s.logAudit(r.Context(), u, "update_user_role", "user", targetID, auditDetails("role", req.Role))
	writeJSON(w, 200, map[string]string{"message": "Hak akses berhasil diperbarui"})
}

func (s *server) adminListAuditLogs(w http.ResponseWriter, r *http.Request) {
	u := s.requireRole(w, r, "admin", "petugas")
	if u == nil {
		return
	}

	// Log aktivitas: siapa (nama + username + role), melakukan apa, ke objek mana, kapan (timestamp penuh).
	rows, err := s.db.QueryContext(r.Context(), `
		SELECT al.id::text,
		       COALESCE(NULLIF(u.full_name, ''), u.username, 'Sistem'),
		       COALESCE(u.username, ''),
		       al.actor_role, al.action, al.target_type, al.target_id, al.details, al.created_at
		FROM audit_logs al
		LEFT JOIN users u ON u.id = al.actor_id
		WHERE al.actor_role IN ('admin', 'petugas', 'campus_staff')
		ORDER BY al.created_at DESC LIMIT 300
	`)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memuat audit log"})
		return
	}
	defer rows.Close()

	list := []map[string]any{}
	for rows.Next() {
		var id, actorName, actorUsername, actorRole, action, targetType, targetID, details string
		var createdAt time.Time
		if err := rows.Scan(&id, &actorName, &actorUsername, &actorRole, &action, &targetType, &targetID, &details, &createdAt); err == nil {
			if actorRole == "campus_staff" {
				actorRole = "petugas"
			}
			list = append(list, map[string]any{
				"id":             id,
				"actor_name":     actorName,
				"actor_username": actorUsername,
				"actor_role":     actorRole,
				"action":         action,
				"target_type":    targetType,
				"target_id":      targetID,
				"details":        details,
				"created_at":     createdAt.Format(time.RFC3339),
			})
		}
	}
	writeJSON(w, 200, list)
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func env(k, fallback string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return fallback
}

func loadDotEnv(path string) {
	b, err := os.ReadFile(path)
	if err != nil {
		return
	}
	for _, line := range strings.Split(string(b), "\n") {
		line = strings.TrimSpace(line)
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		p := strings.SplitN(line, "=", 2)
		if len(p) != 2 {
			continue
		}
		key := strings.TrimSpace(p[0])
		val := strings.Trim(strings.TrimSpace(p[1]), `"'`)
		if _, ok := os.LookupEnv(key); !ok {
			_ = os.Setenv(key, val)
		}
	}
}
