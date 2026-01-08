// Home page functionality
async function loadFeaturedTournaments() {
  try {
    const tournaments = await window.getTournaments() // Assuming getTournaments is a global function
    const container = document.getElementById("tournamentsGrid")

    if (!container) return

    container.innerHTML = tournaments
      .slice(0, 3)
      .map(
        (tournament) => `
      <div class="card">
        <h3>${tournament.name}</h3>
        <p><strong>Status:</strong> ${tournament.status}</p>
        <p><strong>Players:</strong> ${tournament.players_count}</p>
        <p><strong>Organizer:</strong> ${tournament.organizer}</p>
        <a href="/tournament/${tournament.id}" class="btn-primary">View</a>
      </div>
    `,
      )
      .join("")
  } catch (error) {
    console.error("[v0] Failed to load tournaments:", error)
  }
}

async function loadLeaderboardPreview() {
  try {
    const data = await window.getLeaderboard(5) // Assuming getLeaderboard is a global function
    const container = document.getElementById("leaderboardTable")

    if (!container) return

    const html = `
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Rating</th>
            <th>Wins</th>
          </tr>
        </thead>
        <tbody>
          ${data.players
            .map(
              (player, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${player.name}</td>
              <td>${player.elo_rating}</td>
              <td>${player.wins}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    `

    container.innerHTML = html
  } catch (error) {
    console.error("[v0] Failed to load leaderboard:", error)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadFeaturedTournaments()
  loadLeaderboardPreview()
})
