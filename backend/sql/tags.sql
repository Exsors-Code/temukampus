-- name: CreateTag :one
INSERT INTO tags (name)
VALUES ($1)
RETURNING *;

-- name: CreateReportTag :one
INSERT INTO report_tags (report_id, tag_id)
VALUES ($1, $2)
RETURNING *;

-- name: ListTagsByReportID :many
SELECT t.* FROM tags t
INNER JOIN report_tags rt ON t.id = rt.tag_id
WHERE rt.report_id = $1;