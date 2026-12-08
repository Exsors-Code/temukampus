-- name: CreateReport :one
INSERT INTO reports (type, user_id, category_id, location_id, title, description, image_url, status)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *;

-- name: GetReportByID :one
SELECT * FROM reports WHERE id = $1;

-- name: ListReports :many
SELECT * FROM reports
WHERE ($1::text IS NULL OR type = $1)
  AND ($2::uuid IS NULL OR location_id = $2)
  AND ($3::uuid IS NULL OR category_id = $3)
ORDER BY created_at DESC
LIMIT $4 OFFSET $5;

-- name: UpdateReportStatus :one
UPDATE reports
SET status = $2
WHERE id = $1
RETURNING *;

-- name: DeleteReport :exec
DELETE FROM reports WHERE id = $1;