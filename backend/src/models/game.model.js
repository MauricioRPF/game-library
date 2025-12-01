// src/models/game.model.js
import { pool } from '../config/db.js'

export async function getAllGames() {
  const result = await pool.query(
    'SELECT id, title, platform, genre, status, created_at, updated_at FROM games ORDER BY id'
  )
  return result.rows
}

export async function getGameById(id) {
  const result = await pool.query(
    'SELECT id, title, platform, genre, status, created_at, updated_at FROM games WHERE id = $1',
    [id]
  )
  return result.rows[0] || null
}

export async function createGame({ title, platform, genre, status }) {
  const result = await pool.query(
    `INSERT INTO games (title, platform, genre, status)
     VALUES ($1, $2, $3, $4)
     RETURNING id, title, platform, genre, status, created_at, updated_at`,
    [title, platform, genre, status]
  )
  return result.rows[0]
}

export async function updateGame(id, { title, platform, genre, status }) {
  const result = await pool.query(
    `UPDATE games
     SET title = $1,
         platform = $2,
         genre = $3,
         status = $4,
         updated_at = NOW()
     WHERE id = $5
     RETURNING id, title, platform, genre, status, created_at, updated_at`,
    [title, platform, genre, status, id]
  )
  return result.rows[0] || null
}

export async function deleteGame(id) {
  const result = await pool.query('DELETE FROM games WHERE id = $1', [id])
  return result.rowCount > 0
}
