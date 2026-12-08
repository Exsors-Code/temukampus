package reporting

import (
	"context"
	"database/sql"
	"errors"

	"github.com/google/uuid"
	"github.com/mahasiswa/temukampus/backend/internal/db"
)

var (
	ErrInvalidReportType = errors.New("tipe laporan harus 'lost' atau 'found'")
	ErrEmptyTitle        = errors.New("judul laporan tidak boleh kosong")
)

// CreateReportInput adalah data yang diterima dari API/Sync
type CreateReportInput struct {
	Type        string
	UserID      uuid.UUID
	CategoryID  uuid.UUID
	LocationID  uuid.UUID
	Title       string
	Description string
	ImageURL    string
	Status      string
}

// Service membungkus query sqlc agar business logic terisolasi di folder concepts
type Service struct {
	queries *db.Queries
}

// NewService membuat instance Service baru
func NewService(queries *db.Queries) *Service {
	return &Service{queries: queries}
}

// CreateReport adalah action untuk membuat laporan
func (s *Service) CreateReport(ctx context.Context, input CreateReportInput) (db.Report, error) {
	// 1. Validasi Business Logic (Failing requires condition)
	if input.Type != "lost" && input.Type != "found" {
		return db.Report{}, ErrInvalidReportType
	}
	if input.Title == "" {
		return db.Report{}, ErrEmptyTitle
	}

	// 2. Eksekusi Query (Type-safe dari sqlc)
	report, err := s.queries.CreateReport(ctx, db.CreateReportParams{
		Type:        input.Type,
		UserID:      input.UserID,
		CategoryID:  input.CategoryID,
		LocationID:  input.LocationID,
		Title:       input.Title,
		Description: input.Description,
		ImageUrl: sql.NullString{ // ✅ image_url nullable → sql.NullString
			String: input.ImageURL,
			Valid:  input.ImageURL != "",
		},
		Status: sql.NullString{ // ✅ status nullable → sql.NullString
			String: input.Status,
			Valid:  input.Status != "",
		},
	})

	if err != nil {
		return db.Report{}, err
	}

	return report, nil
}
