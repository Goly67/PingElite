// Leaderboard page functionality
let allPlayers = []

// Declare the getLeaderboard function or import it
async function getLeaderboard() {
  // Simulate fetching data from an API
  return new Promise((resolve) => {
    resolve({
      players: [
        { id: 1, name: "Alice", country: "USA", elo_rating: 1500, wins: 10, losses: 5 },
        { id: 2, name: "Bob", country: "Canada", elo_rating: 1400, wins: 8, losses: 7 },
        { id: 3, name: "Charlie", country: "UK", elo_rating: 1300, wins: 6, losses: 9 },
      ],
    })
  })
}

async function loadLeaderboard() {
  try {
    const data = await getLeaderboard()
    allPlayers = data.players || []
    renderLeaderboard(allPlayers)
  } catch (error) {
    console.error("[v0] Failed to load leaderboard:", error)
  }
}

function renderLeaderboard(players) {
  const container = document.getElementById("leaderboardTable")

  const html = `
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Player</th>
          <th>Country</th>
          <th>Rating</th>
          <th>Wins</th>
          <th>Losses</th>
          <th>Win Rate</th>
        </tr>
      </thead>
      <tbody>
        ${players
          .map((player, idx) => {
            const total = player.wins + player.losses
            const winRate = total > 0 ? ((player.wins / total) * 100).toFixed(1) : 0
            return `
            <tr>
              <td>${idx + 1}</td>
              <td><a href="/player/${player.id}">${player.name}</a></td>
              <td>${player.country || "N/A"}</td>
              <td>${player.elo_rating}</td>
              <td>${player.wins}</td>
              <td>${player.losses}</td>
              <td>${winRate}%</td>
            </tr>
          `
          })
          .join("")}
      </tbody>
    </table>
  `

  container.innerHTML = html
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput")
  const filterRole = document.getElementById("filterRole")

  loadLeaderboard()

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const filtered = allPlayers.filter((p) => p.name.toLowerCase().includes(e.target.value.toLowerCase()))
      renderLeaderboard(filtered)
    })
  }
})
