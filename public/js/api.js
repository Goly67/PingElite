// API client for table tennis platform
const API_BASE = "/api"

async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] API Error:", error)
    throw error
  }
}

async function getTournaments() {
  return fetchAPI("/tournaments")
}

async function getLeaderboard(limit = 100) {
  return fetchAPI(`/leaderboard?limit=${limit}`)
}

async function getMatches() {
  return fetchAPI("/matches")
}

async function getMatch(id) {
  return fetchAPI(`/matches/${id}`)
}

async function loginUser(email, password) {
  return fetchAPI("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  })
}

async function signUpUser(name, email, password, country) {
  return fetchAPI("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password, country }),
  })
}

async function logoutUser() {
  return fetchAPI("/auth/logout", { method: "POST" })
}

async function updateGame(matchId, gameId, player1Score, player2Score) {
  return fetchAPI(`/matches/${matchId}/games/${gameId}`, {
    method: "PUT",
    body: JSON.stringify({ player1Score, player2Score }),
  })
}

async function getUserProfile() {
  return fetchAPI("/auth/profile")
}
