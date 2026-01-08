// Tournaments API routes
const express = require("express")
const router = express.Router()
const db = require("../db")

// Get all tournaments
router.get("/", async (req, res) => {
  try {
    const tournaments = await db.query("SELECT * FROM tournaments ORDER BY start_date DESC")
    res.json(tournaments.rows)
  } catch (error) {
    console.error("[v0] Tournament error:", error)
    res.status(500).json({ error: "Failed to fetch tournaments" })
  }
})

// Get single tournament
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    const tournament = await db.query("SELECT * FROM tournaments WHERE id = $1", [id])

    if (!tournament.rows.length) {
      return res.status(404).json({ error: "Tournament not found" })
    }

    res.json(tournament.rows[0])
  } catch (error) {
    console.error("[v0] Tournament error:", error)
    res.status(500).json({ error: "Failed to fetch tournament" })
  }
})

// Create tournament
router.post("/", async (req, res) => {
  try {
    const { name, start_date, organizer_id, format } = req.body
    const result = await db.query(
      "INSERT INTO tournaments (name, start_date, organizer_id, format, status) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, start_date, organizer_id, format, "upcoming"],
    )
    res.json(result.rows[0])
  } catch (error) {
    console.error("[v0] Tournament creation error:", error)
    res.status(500).json({ error: "Failed to create tournament" })
  }
})

module.exports = router
