-- name: CreateClaim :one
INSERT INTO claims (report_id, user_id, proof_description, proof_image_url, status)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: GetClaimByID :one
SELECT * FROM claims WHERE id = $1;

-- name: ListClaimsByReportID :many
SELECT * FROM claims WHERE report_id = $1;

-- name: UpdateClaimStatus :one
UPDATE claims
SET status = $2
WHERE id = $1
RETURNING *;