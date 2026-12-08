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

type loginRequest struct {
	Username string `json:"username"`
	Email    string `json:"email"`
	Password string `json:"password"`
	Role     string `json:"role"`
}

type registerRequest struct {
	FullName string `json:"full_name"`
	Email    string `json:"email"`
	Password string `json:"password"`
}

type createReportRequest struct {
	Type          string `json:"type"`
	Title         string `json:"title"`
	Description   string `json:"description"`
	CategoryID    string `json:"category_id"`
	LocationID    string `json:"location_id"`
	ImageURL      string `json:"image_url"`
	ReporterName  string `json:"reporter_name"`
	ReporterEmail string `json:"reporter_email"`
}

type updateStatusRequest struct {
	Status string `json:"status"`
	Action string `json:"action"`
}

type createClaimRequest struct {
	ReportID         string `json:"report_id"`
	ClaimantName     string `json:"claimant_name"`
	StudentID        string `json:"student_id"`
	Email            string `json:"email"`
	ProofDescription string `json:"proof_description"`
	ProofImageURL    string `json:"proof_image_url"`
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
		log.Fatal("Database PostgreSQL tidak dapat diakses. Periksa backend/.env dan pastikan PostgreSQL aktif: ", err)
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

		// Auth
		r.Post("/auth/register", s.register)
		r.Post("/auth/login", s.login)
		r.Get("/auth/me", s.me)
		r.Post("/auth/logout", s.logout)

		// Master Data (Categories & Locations)
		r.Get("/categories", s.listCategories)
		r.Get("/locations", s.listLocations)

		// Reports (Public & Admin)
		r.Get("/reports", s.listReports)
		r.Post("/reports", s.createReport)
		r.Patch("/admin/reports/{id}", s.adminUpdateReport)

		// Claims (Public & Admin)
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
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	// Ubah kolom image_url & proof_image_url menjadi TEXT agar foto Base64 dari web tidak terpotong VARCHAR(500)
	_, _ = s.db.ExecContext(ctx, `ALTER TABLE reports ALTER COLUMN image_url TYPE TEXT`)
	_, _ = s.db.ExecContext(ctx, `ALTER TABLE claims ALTER COLUMN proof_image_url TYPE TEXT`)

	// Isi kategori & lokasi bawaan jika belum ada
	defaultCats := []string{"Dokumen", "Elektronik", "Tas", "Barang Pribadi", "Pakaian", "Kunci", "Lainnya"}
	for _, c := range defaultCats {
		_, _ = s.db.ExecContext(ctx, `INSERT INTO categories(name) VALUES($1) ON CONFLICT (name) DO NOTHING`, c)
	}

	defaultLocs := []string{"Perpustakaan", "Laboratorium", "Kantin", "Auditorium", "Gazebo", "Area Parkir", "Ruang Kelas", "Gedung Olahraga"}
	for _, l := range defaultLocs {
		_, _ = s.db.ExecContext(ctx, `INSERT INTO locations(name) VALUES($1) ON CONFLICT (name) DO NOTHING`, l)
	}

	// Buat akun pelapor publik bawaan agar laporan tanpa login tetap punya relasi user_id yang valid
	hash, err := bcrypt.GenerateFromPassword([]byte("PublicReporter123!"), bcrypt.DefaultCost)
	if err == nil {
		_, _ = s.db.ExecContext(ctx, `
			INSERT INTO users(email, username, password_hash, role, full_name)
			VALUES('public@temukampus.local', 'public_reporter', $1, 'student', 'Pelapor Publik')
			ON CONFLICT (email) DO NOTHING
		`, string(hash))
	}
}

func (s *server) getOrCreateReporter(ctx context.Context, email, fullName string) (string, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	fullName = strings.TrimSpace(fullName)

	if email == "" {
		email = "public@temukampus.local"
	}
	if fullName == "" {
		if email == "public@temukampus.local" {
			fullName = "Pelapor Publik"
		} else {
			fullName = strings.Split(email, "@")[0]
		}
	}

	var id string
	err := s.db.QueryRowContext(ctx, `SELECT id::text FROM users WHERE LOWER(email) = $1`, email).Scan(&id)
	if err == nil {
		return id, nil
	}

	hash, err := bcrypt.GenerateFromPassword([]byte("StudentTemp123!"), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}

	err = s.db.QueryRowContext(ctx, `
		INSERT INTO users(email, password_hash, role, full_name)
		VALUES($1, $2, 'student', $3)
		ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name
		RETURNING id::text
	`, email, string(hash), fullName).Scan(&id)
	return id, err
}

func (s *server) register(w http.ResponseWriter, r *http.Request) {
	var req registerRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format data tidak valid"})
		return
	}
	req.FullName = strings.TrimSpace(req.FullName)
	req.Email = strings.ToLower(strings.TrimSpace(req.Email))

	if req.FullName == "" || req.Email == "" {
		writeJSON(w, 400, map[string]string{"error": "Nama lengkap dan email wajib diisi"})
		return
	}
	if len(req.Password) < 6 {
		writeJSON(w, 400, map[string]string{"error": "Password minimal 6 karakter"})
		return
	}

	var exists bool
	_ = s.db.QueryRowContext(r.Context(), `SELECT EXISTS(SELECT 1 FROM users WHERE LOWER(email) = $1)`, req.Email).Scan(&exists)
	if exists {
		writeJSON(w, 409, map[string]string{"error": "Email sudah terdaftar, silakan langsung masuk"})
		return
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memproses password"})
		return
	}

	var id string
	err = s.db.QueryRowContext(r.Context(), `
		INSERT INTO users(email, username, password_hash, role, full_name)
		VALUES($1, NULL, $2, 'student', $3)
		RETURNING id::text
	`, req.Email, string(hash), req.FullName).Scan(&id)
	if err != nil {
		log.Printf("Register DB error (%s): %v", req.Email, err)
		writeJSON(w, 500, map[string]string{"error": "Gagal mendaftar: " + err.Error()})
		return
	}

	writeJSON(w, 201, map[string]any{
		"user": map[string]string{
			"id":    id,
			"name":  req.FullName,
			"email": req.Email,
			"role":  "student",
		},
	})
}

func (s *server) login(w http.ResponseWriter, r *http.Request) {
	var req loginRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	identifier := strings.ToLower(strings.TrimSpace(req.Email))
	if identifier == "" {
		identifier = strings.ToLower(strings.TrimSpace(req.Username))
	}
	if identifier == "" || req.Password == "" {
		writeJSON(w, 400, map[string]string{"error": "Username/email dan password wajib diisi"})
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
			writeJSON(w, 401, map[string]string{"error": "Akun tidak ditemukan, silakan daftar terlebih dahulu"})
		} else {
			log.Printf("Login DB error (%s): %v", identifier, err)
			writeJSON(w, 500, map[string]string{"error": "Terjadi kesalahan server saat login"})
		}
		return
	}

	if err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(req.Password)); err != nil {
		writeJSON(w, 401, map[string]string{"error": "Password salah"})
		return
	}

	if role == "admin" {
		raw := make([]byte, 32)
		if _, err := rand.Read(raw); err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal membuat sesi"})
			return
		}
		token := hex.EncodeToString(raw)
		sum := sha256.Sum256([]byte(token))
		exp := time.Now().Add(12 * time.Hour)
		_, err = s.db.ExecContext(r.Context(), `INSERT INTO admin_sessions(token_hash,user_id,expires_at) VALUES($1,$2,$3)`, hex.EncodeToString(sum[:]), id, exp)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan sesi login"})
			return
		}
		http.SetCookie(w, &http.Cookie{
			Name:     "tk_admin_session",
			Value:    token,
			Path:     "/",
			HttpOnly: true,
			SameSite: http.SameSiteLaxMode,
			Secure:   strings.EqualFold(os.Getenv("COOKIE_SECURE"), "true"),
			Expires:  exp,
			MaxAge:   int(time.Until(exp).Seconds()),
		})
	}

	writeJSON(w, 200, map[string]any{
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
	id, name, username, err := s.session(r)
	if err != nil {
		writeJSON(w, 401, map[string]string{"error": "Sesi tidak valid atau sudah berakhir"})
		return
	}
	writeJSON(w, 200, map[string]any{"user": map[string]string{"id": id, "name": name, "username": username, "role": "admin"}})
}

func (s *server) logout(w http.ResponseWriter, r *http.Request) {
	if c, err := r.Cookie("tk_admin_session"); err == nil {
		sum := sha256.Sum256([]byte(c.Value))
		_, _ = s.db.ExecContext(r.Context(), `DELETE FROM admin_sessions WHERE token_hash=$1`, hex.EncodeToString(sum[:]))
	}
	http.SetCookie(w, &http.Cookie{Name: "tk_admin_session", Value: "", Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode, MaxAge: -1, Expires: time.Unix(0, 0)})
	writeJSON(w, 200, map[string]string{"message": "Berhasil logout"})
}

func (s *server) session(r *http.Request) (string, string, string, error) {
	c, err := r.Cookie("tk_admin_session")
	if err != nil {
		return "", "", "", err
	}
	sum := sha256.Sum256([]byte(c.Value))
	var id, name, username string
	err = s.db.QueryRowContext(r.Context(), `
		SELECT u.id::text, u.full_name, COALESCE(u.username, 'admin')
		FROM admin_sessions a
		JOIN users u ON u.id = a.user_id
		WHERE a.token_hash = $1 AND a.expires_at > NOW() AND u.role = 'admin'
	`, hex.EncodeToString(sum[:])).Scan(&id, &name, &username)
	return id, name, username, err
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

func (s *server) listReports(w http.ResponseWriter, r *http.Request) {
	rows, err := s.db.QueryContext(r.Context(), `
		SELECT r.id::text, r.type, r.title, r.description,
		       r.category_id::text, c.name,
		       r.location_id::text, l.name,
		       COALESCE(r.image_url, ''), COALESCE(r.status, 'pending'),
		       COALESCE(u.full_name, 'Pelapor'), COALESCE(u.email, ''),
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
		var id, rType, title, desc, catID, catName, locID, locName, imgURL, status, repName, repEmail string
		var createdAt time.Time
		if err := rows.Scan(&id, &rType, &title, &desc, &catID, &catName, &locID, &locName, &imgURL, &status, &repName, &repEmail, &createdAt); err == nil {
			list = append(list, map[string]any{
				"id":             id,
				"type":           rType,
				"title":          title,
				"description":    desc,
				"category_id":    catID,
				"category":       catName,
				"location_id":    locID,
				"location":       locName,
				"image_url":      imgURL,
				"status":         status,
				"reporter_name":  repName,
				"reporter_email": repEmail,
				"created_at":     createdAt.Format(time.RFC3339),
			})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) createReport(w http.ResponseWriter, r *http.Request) {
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

	userID, err := s.getOrCreateReporter(r.Context(), req.ReporterEmail, req.ReporterName)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyiapkan akun pelapor: " + err.Error()})
		return
	}

	var id string
	var createdAt time.Time
	err = s.db.QueryRowContext(r.Context(), `
		INSERT INTO reports(type, user_id, category_id, location_id, title, description, image_url, status)
		VALUES($1, $2::uuid, $3::uuid, $4::uuid, $5, $6, NULLIF($7, ''), 'under_verification')
		RETURNING id::text, created_at
	`, req.Type, userID, req.CategoryID, req.LocationID, req.Title, req.Description, req.ImageURL).Scan(&id, &createdAt)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan laporan ke database: " + err.Error()})
		return
	}

	writeJSON(w, 201, map[string]any{
		"id":         id,
		"created_at": createdAt.Format(time.RFC3339),
		"message":    "Laporan berhasil disimpan ke PostgreSQL",
	})
}

func (s *server) adminUpdateReport(w http.ResponseWriter, r *http.Request) {
	if _, _, _, err := s.session(r); err != nil {
		writeJSON(w, 401, map[string]string{"error": "Sesi admin tidak valid"})
		return
	}

	id := chi.URLParam(r, "id")
	var req updateStatusRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}

	if req.Action == "delete" {
		_, err := s.db.ExecContext(r.Context(), `DELETE FROM reports WHERE id = $1::uuid`, id)
		if err != nil {
			writeJSON(w, 500, map[string]string{"error": "Gagal menghapus laporan"})
			return
		}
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

	_, err := s.db.ExecContext(r.Context(), `UPDATE reports SET status = $1 WHERE id = $2::uuid`, req.Status, id)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memperbarui status laporan"})
		return
	}
	writeJSON(w, 200, map[string]string{"message": "Status laporan diperbarui"})
}

func (s *server) listClaims(w http.ResponseWriter, r *http.Request) {
	rows, err := s.db.QueryContext(r.Context(), `
		SELECT cl.id::text, cl.report_id::text, r.title,
		       u.full_name, u.email,
		       cl.proof_description, COALESCE(cl.proof_image_url, ''),
		       cl.status, cl.created_at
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
		var id, reportID, reportTitle, claimantName, email, proofDesc, proofImg, status string
		var createdAt time.Time
		if err := rows.Scan(&id, &reportID, &reportTitle, &claimantName, &email, &proofDesc, &proofImg, &status, &createdAt); err == nil {
			list = append(list, map[string]any{
				"id":                id,
				"report_id":         reportID,
				"report_title":      reportTitle,
				"claimant_name":     claimantName,
				"email":             email,
				"proof_description": proofDesc,
				"proof_image_url":   proofImg,
				"status":            status,
				"created_at":        createdAt.Format(time.RFC3339),
			})
		}
	}
	writeJSON(w, 200, list)
}

func (s *server) createClaim(w http.ResponseWriter, r *http.Request) {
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

	if req.ReportID == "" || req.ClaimantName == "" || req.Email == "" || req.ProofDescription == "" {
		writeJSON(w, 400, map[string]string{"error": "Semua kolom klaim wajib diisi"})
		return
	}

	userID, err := s.getOrCreateReporter(r.Context(), req.Email, req.ClaimantName)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memproses akun pengklaim"})
		return
	}

	fullProof := req.ProofDescription
	if req.StudentID != "" {
		fullProof = "[NIM: " + req.StudentID + "] " + fullProof
	}

	var id string
	err = s.db.QueryRowContext(r.Context(), `
		INSERT INTO claims(report_id, user_id, proof_description, proof_image_url, status)
		VALUES($1::uuid, $2::uuid, $3, NULLIF($4, ''), 'pending')
		RETURNING id::text
	`, req.ReportID, userID, fullProof, req.ProofImageURL).Scan(&id)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal menyimpan klaim ke database: " + err.Error()})
		return
	}

	writeJSON(w, 201, map[string]string{"id": id, "message": "Klaim berhasil dikirim"})
}

func (s *server) adminUpdateClaim(w http.ResponseWriter, r *http.Request) {
	if _, _, _, err := s.session(r); err != nil {
		writeJSON(w, 401, map[string]string{"error": "Sesi admin tidak valid"})
		return
	}

	id := chi.URLParam(r, "id")
	var req updateStatusRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "Format permintaan tidak valid"})
		return
	}
	if req.Status != "approved" && req.Status != "rejected" {
		writeJSON(w, 400, map[string]string{"error": "Status klaim harus approved atau rejected"})
		return
	}

	var reportID string
	err := s.db.QueryRowContext(r.Context(), `
		UPDATE claims SET status = $1 WHERE id = $2::uuid RETURNING report_id::text
	`, req.Status, id).Scan(&reportID)
	if err != nil {
		writeJSON(w, 500, map[string]string{"error": "Gagal memperbarui klaim"})
		return
	}

	if req.Status == "approved" && reportID != "" {
		_, _ = s.db.ExecContext(r.Context(), `UPDATE reports SET status = 'claimed' WHERE id = $1::uuid`, reportID)
	}

	writeJSON(w, 200, map[string]string{"message": "Klaim berhasil diperbarui"})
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
