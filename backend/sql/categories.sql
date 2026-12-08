-- name: CreateCategory :one
INSERT INTO categories (name)
VALUES ($1)
RETURNING *;

-- name: ListCategories :many
SELECT * FROM categories ORDER BY name;