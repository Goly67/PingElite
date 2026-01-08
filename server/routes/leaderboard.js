// Leaderboard API routes
const express = require("express")
const router = express.Router()
const db = require("../db")

// Get leaderboard
router.get("/", async (req, res) => {
  try {
    const limit = req.query.limit || 100
    const players = await db.query(
      `SELECT p.id, p.name, p.country, p.elo_rating, 
              COALESCE(ps.wins, 0) as wins, 
              COALESCE(ps.losses, 0) as losses
       FROM profiles p
       LEFT JOIN player_stats ps ON p.id = ps.player_id
       ORDER BY p.elo_rating DESC
       LIMIT $1`,
      [limit],
    )
    res.json({ players: players.rows })
  } catch (error) {
    console.error("[v0] Leaderboard error:", error)
    res.status(500).json({ error: "Failed to fetch leaderboard" })
  }
})

module.exports = router
