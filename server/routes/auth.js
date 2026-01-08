// Authentication API routes
const express = require("express")
const router = express.Router()
const db = require("../db")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await db.query("SELECT * FROM profiles WHERE email = $1", [email])

    if (!user.rows.length) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const profile = user.rows[0]
    const validPassword = await bcrypt.compare(password, profile.password_hash)

    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const token = jwt.sign({ id: profile.id, email: profile.email }, JWT_SECRET)
    res.json({ token, user: profile })
  } catch (error) {
    console.error("[v0] Login error:", error)
    res.status(500).json({ error: "Login failed" })
  }
})

// Sign up
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, country } = req.body

    // Check if user exists
    const existing = await db.query("SELECT * FROM profiles WHERE email = $1", [email])
    if (existing.rows.length) {
      return res.status(400).json({ error: "Email already registered" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const result = await db.query(
      "INSERT INTO profiles (name, email, password_hash, country, role) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, hashedPassword, country, "player"],
    )

    const token = jwt.sign({ id: result.rows[0].id, email: result.rows[0].email }, JWT_SECRET)
    res.json({ token, user: result.rows[0] })
  } catch (error) {
    console.error("[v0] Sign up error:", error)
    res.status(500).json({ error: "Sign up failed" })
  }
})

// Get profile
router.get("/profile", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({ error: "Unauthorized" })

    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await db.query("SELECT * FROM profiles WHERE id = $1", [decoded.id])

    const stats = await db.query("SELECT * FROM player_stats WHERE player_id = $1", [decoded.id])

    res.json({ ...user.rows[0], ...stats.rows[0] })
  } catch (error) {
    console.error("[v0] Profile error:", error)
    res.status(401).json({ error: "Unauthorized" })
  }
})

// Logout
router.post("/logout", (req, res) => {
  res.json({ message: "Logged out" })
})

module.exports = router
