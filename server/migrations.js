// Database migrations
const db = require("./db")

async function runMigrations() {
  try {
    // Create profiles table
    await db.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        country VARCHAR(100),
        role VARCHAR(50) DEFAULT 'player',
        elo_rating INT DEFAULT 1200,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create tournaments table
    await db.query(`
      CREATE TABLE IF NOT EXISTS tournaments (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        start_date TIMESTAMP NOT NULL,
        organizer_id INT REFERENCES profiles(id),
        format VARCHAR(50),
        status VARCHAR(50) DEFAULT 'upcoming',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create matches table
    await db.query(`
      CREATE TABLE IF NOT EXISTS matches (
        id SERIAL PRIMARY KEY,
        tournament_id INT REFERENCES tournaments(id),
        player1_id INT REFERENCES profiles(id),
        player2_id INT REFERENCES profiles(id),
        status VARCHAR(50) DEFAULT 'upcoming',
        format VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create games table
    await db.query(`
      CREATE TABLE IF NOT EXISTS games (
        id SERIAL PRIMARY KEY,
        match_id INT REFERENCES matches(id),
        game_number INT,
        player1_score INT DEFAULT 0,
        player2_score INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create player_stats table
    await db.query(`
      CREATE TABLE IF NOT EXISTS player_stats (
        id SERIAL PRIMARY KEY,
        player_id INT REFERENCES profiles(id),
        wins INT DEFAULT 0,
        losses INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    console.log("[v0] Migrations completed")
  } catch (error) {
    console.error("[v0] Migration error:", error)
  }
}

module.exports = { runMigrations }
