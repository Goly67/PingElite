// Matches API routes
const express = require("express")
const router = express.Router()
const db = require("../db")

// Get all matches
router.get("/", async (req, res) => {
  try {
    const matches = await db.query(
      `SELECT m.id, m.tournament_id, m.player1_id, m.player2_id, m.status, m.format,
              p1.name as player1_name, p2.name as player2_name,
              t.name as tournament_name
       FROM matches m
       LEFT JOIN profiles p1 ON m.player1_id = p1.id
       LEFT JOIN profiles p2 ON m.player2_id = p2.id
       LEFT JOIN tournaments t ON m.tournament_id = t.id
       ORDER BY m.created_at DESC`,
    )
    res.json(matches.rows)
  } catch (error) {
    console.error("[v0] Matches error:", error)
    res.status(500).json({ error: "Failed to fetch matches" })
  }
})

// Get single match with games
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    const match = await db.query(
      `SELECT m.id, m.tournament_id, m.player1_id, m.player2_id, m.status,
              p1.name as player1_name, p2.name as player2_name
       FROM matches m
       LEFT JOIN profiles p1 ON m.player1_id = p1.id
       LEFT JOIN profiles p2 ON m.player2_id = p2.id
       WHERE m.id = $1`,
      [id],
    )

    if (!match.rows.length) {
      return res.status(404).json({ error: "Match not found" })
    }

    const games = await db.query("SELECT * FROM games WHERE match_id = $1 ORDER BY game_number", [id])

    res.json({ ...match.rows[0], games: games.rows })
  } catch (error) {
    console.error("[v0] Match error:", error)
    res.status(500).json({ error: "Failed to fetch match" })
  }
})

// Update game score
router.put("/:matchId/games/:gameId", async (req, res) => {
  try {
    const { matchId, gameId } = req.params
    const { player1_score, player2_score } = req.body

    const result = await db.query(
      "UPDATE games SET player1_score = $1, player2_score = $2 WHERE id = $3 AND match_id = $4 RETURNING *",
      [player1_score, player2_score, gameId, matchId],
    )

    res.json(result.rows[0])
  } catch (error) {
    console.error("[v0] Game update error:", error)
    res.status(500).json({ error: "Failed to update game" })
  }
})

module.exports = router
