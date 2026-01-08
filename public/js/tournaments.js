// Tournaments page functionality
let allTournaments = []

async function loadTournaments() {
  try {
    const data = await window.getTournaments() // Assuming getTournaments is a global function or imported
    allTournaments = data || []
    renderTournaments(allTournaments)
  } catch (error) {
    console.error("[v0] Failed to load tournaments:", error)
  }
}

function renderTournaments(tournaments) {
  const container = document.getElementById("tournamentsGrid")

  container.innerHTML = tournaments
    .map(
      (tournament) => `
    <div class="card">
      <h3>${tournament.name}</h3>
      <p><strong>Status:</strong> <span style="color: ${getStatusColor(tournament.status)}">${tournament.status}</span></p>
      <p><strong>Players:</strong> ${tournament.players_count}</p>
      <p><strong>Organizer:</strong> ${tournament.organizer}</p>
      <p><strong>Start Date:</strong> ${new Date(tournament.start_date).toLocaleDateString()}</p>
      <a href="/tournament/${tournament.id}" class="btn-primary">View Details</a>
    </div>
  `,
    )
    .join("")
}

function getStatusColor(status) {
  const colors = {
    upcoming: "#FFA500",
    ongoing: "#00AA00",
    completed: "#666",
  }
  return colors[status] || "#000"
}

document.addEventListener("DOMContentLoaded", () => {
  const statusFilter = document.getElementById("statusFilter")

  loadTournaments()

  if (statusFilter) {
    statusFilter.addEventListener("change", (e) => {
      const filtered = e.target.value ? allTournaments.filter((t) => t.status === e.target.value) : allTournaments
      renderTournaments(filtered)
    })
  }
})
