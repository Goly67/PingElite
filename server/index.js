// Main server file
const express = require("express")
const cors = require("cors")
const path = require("path")
require("dotenv").config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, "../public")))

// Routes
app.use("/api/tournaments", require("./routes/tournaments"))
app.use("/api/leaderboard", require("./routes/leaderboard"))
app.use("/api/matches", require("./routes/matches"))
app.use("/api/auth", require("./routes/auth"))

// Error handling
app.use((err, req, res, next) => {
  console.error("[v0] Server error:", err)
  res.status(500).json({ error: "Internal server error" })
})

// Start server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`[v0] Server running on port ${PORT}`)
})
