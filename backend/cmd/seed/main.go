package main

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"os"
	"strings"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
	"golang.org/x/crypto/bcrypt"
)

func main() {
	loadEnv(".env")
	dsn := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
		env("DB_HOST", "localhost"), env("DB_PORT", "5432"), env("DB_USER", "postgres"),
		env("DB_PASSWORD", ""), env("DB_NAME", "temukampus"), env("DB_SSLMODE", "disable"))
	db, err := sql.Open("pgx", dsn)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err = db.PingContext(ctx); err != nil {
		log.Fatal("Tidak bisa terhubung ke PostgreSQL: ", err)
	}
	username := env("ADMIN_USERNAME", "admin")
	password := env("ADMIN_PASSWORD", "AdminTemuKampus123!")
	name := env("ADMIN_NAME", "Administrator TemuKampus")
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		log.Fatal(err)
	}
	_, err = db.ExecContext(ctx, `INSERT INTO users(username,email,password_hash,role,full_name)
		VALUES($1,$2,$3,'admin',$4)
		ON CONFLICT(username) DO UPDATE SET email=EXCLUDED.email,password_hash=EXCLUDED.password_hash,role='admin',full_name=EXCLUDED.full_name`,
		username, username+"@temukampus.local", string(hash), name)
	if err != nil {
		log.Fatal("Gagal membuat admin. Pastikan migration sudah dijalankan: ", err)
	}
	fmt.Println("Admin berhasil disiapkan.")
	fmt.Println("Username:", username)
	fmt.Println("Password:", password)
	fmt.Println("Ganti ADMIN_PASSWORD di backend/.env sebelum dipakai sungguhan.")
}
func env(k, d string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return d
}
func loadEnv(path string) {
	b, e := os.ReadFile(path)
	if e != nil {
		return
	}
	for _, l := range strings.Split(string(b), "\n") {
		l = strings.TrimSpace(l)
		if l == "" || strings.HasPrefix(l, "#") {
			continue
		}
		p := strings.SplitN(l, "=", 2)
		if len(p) == 2 {
			if _, ok := os.LookupEnv(strings.TrimSpace(p[0])); !ok {
				_ = os.Setenv(strings.TrimSpace(p[0]), strings.Trim(strings.TrimSpace(p[1]), `"'`))
			}
		}
	}
}
