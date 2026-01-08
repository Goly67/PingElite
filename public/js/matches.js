// Matches page functionality
async function loadMatches() {
  try {
    const data = await window.getMatches() // Assuming getMatches is a function declared in the global scope or imported from another module
    renderMatches(data || [])
  } catch (error) {
    console.error("[v0] Failed to load matches:", error)
  }
}

function renderMatches(matches) {
  const container = document.getElementById("matchesContainer")

  container.innerHTML = matches
    .map(
      (match) => `
    <div class="match-card ${match.status === "live" ? "match-live" : ""}">
      <h3>${match.player1.name} vs ${match.player2.name}</h3>
      <p><strong>Tournament:</strong> ${match.tournament_name}</p>
      <div style="margin: 1rem 0; font-size: 1.5rem; font-weight: bold;">
        ${match.player1.games_won} - ${match.player2.games_won}
      </div>
      <p><strong>Status:</strong> ${match.status.toUpperCase()}</p>
      ${
        match.status === "live"
          ? `
        <a href="/scorer/${match.id}" class="btn-primary">Open Scorer</a>
      `
          : ""
      }
      <a href="/match/${match.id}" class="btn-primary">View Match</a>
    </div>
  `,
    )
    .join("")
}

document.addEventListener("DOMContentLoaded", () => {
  loadMatches()
  // Refresh matches every 5 seconds
  setInterval(loadMatches, 5000)
})
