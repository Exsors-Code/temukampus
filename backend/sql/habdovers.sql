-- name: CreateHandover :one
INSERT INTO handovers (claim_id, staff_id, storage_location, notes)
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: GetHandoverByID :one
SELECT * FROM handovers WHERE id = $1;

-- name: ListHandovers :many
SELECT * FROM handovers ORDER BY handover_date DESC;