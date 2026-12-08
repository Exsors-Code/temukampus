-- name: CreateLocation :one
INSERT INTO locations (name, description)
VALUES ($1, $2)
RETURNING *;

-- name: ListLocations :many
SELECT * FROM locations ORDER BY name;