// Global API configuration
const API_BASE = "http://localhost:3000/api"

// Check authentication on page load
function checkAuth() {
  const token = localStorage.getItem("token")
  if (!token && window.location.pathname !== "login.html" && window.location.pathname !== "sign-up.html") {
    // Allow public pages
    if (
      window.location.pathname.includes("dashboard") ||
      window.location.pathname.includes("admin") ||
      window.location.pathname.includes("profile")
    ) {
      window.location.href = "login.html"
    }
  }
}

// API Helper
async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem("token")
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok && response.status === 401) {
    localStorage.removeItem("token")
    window.location.href = "login.html"
  }

  return response.json()
}

const demoMatches = [
            { 
                id: 1, 
                player1: 'Team 1', 
                player2: 'Team 2', 
                score1: 7, 
                score2: 4,
                videoId: '0LiqiLP1RPg',
                tournament: '| T1 | Day 1 | WTT Youth Contender Linz 2026 | Session 2',
                date: '2026-01-08',
                status: 'live',
                region: 'europe',
                time: 'morning'
            },
            { 
                id: 2, 
                player1: 'Team 1', 
                player2: 'Team 2', 
                score1: 5, 
                score2: 1,
                videoId: 'jDGI2ZOVusM',
                tournament: '| T2 | Day 1 | WTT Youth Contender Linz 2026 | Session 2',
                date: '2026-01-08',
                status: 'Live',
                region: 'europe',
                time: 'morning'
            }
        ];

        function renderMatches(matches) {
            const container = document.getElementById('matchesContainer');
            container.innerHTML = '';
            matches.forEach(match => {
                const card = document.createElement('div');
                card.className = 'match-card live';
                card.innerHTML = `
                    <div class="live-badge">🔴 LIVE</div>
                    <div class="video-container" onclick="openMatchDetail(${match.id})">
                        <iframe src="https://www.youtube.com/embed/${match.videoId}?autoplay=0" 
                                frameborder="0"
                                allowfullscreen="" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                loading="lazy">
                        </iframe>
                    </div>
                    <div class="match-info">
                        <div class="tournament-badge">${match.tournament}</div>
                        <div class="match-players">
                            <div class="player">
                                <h4>${match.player1}</h4>
                                <div class="score">${match.score1}</div>
                            </div>
                            <div class="vs">VS</div>
                            <div class="player">
                                <h4>${match.player2}</h4>
                                <div class="score">${match.score2}</div>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-small btn-primary" onclick="openMatchDetail(${match.id})">View Details</button>
                `;
                container.appendChild(card);
            });
        }

        function filterMatches() {
            const regionFilter = document.getElementById('regionFilter').value;
            const timeFilter = document.getElementById('timeFilter').value;

            const filtered = demoMatches.filter(match => {
                const regionMatch = !regionFilter || match.region === regionFilter;
                const timeMatch = !timeFilter || match.time === timeFilter;
                return regionMatch && timeMatch;
            });

            renderMatches(filtered);
        }

        function openMatchDetail(matchId) {
            const match = demoMatches.find(m => m.id === matchId);
            const modal = document.getElementById('matchDetailModal');
            const content = document.getElementById('matchDetailContent');
            
            content.innerHTML = `
                <div class="match-detail">
                    <h2>${match.tournament}</h2>
                    <p class="match-date">Date: ${match.date} | Status: ${match.status}</p>
                    
                    <div class="detail-video-container">
                        <iframe src="https://www.youtube.com/embed/${match.videoId}?autoplay=0" 
                                frameborder="0"
                                allowfullscreen="" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                loading="lazy">
                        </iframe>
                    </div>
                    
                    <div class="match-scoreboard">
                        <div class="scoreboard-player">
                            <h3>${match.player1}</h3>
                            <div class="scoreboard-score">${match.score1}</div>
                        </div>
                        <div class="vs-large">VS</div>
                        <div class="scoreboard-player">
                            <h3>${match.player2}</h3>
                            <div class="scoreboard-score">${match.score2}</div>
                        </div>
                    </div>
                </div>
            `;
            modal.style.display = 'block';
        }

        document.addEventListener('DOMContentLoaded', () => {
            renderMatches(demoMatches);
            document.getElementById('regionFilter').addEventListener('change', filterMatches);
            document.getElementById('timeFilter').addEventListener('change', filterMatches);

            const modal = document.getElementById('matchDetailModal');
            const closeBtn = document.querySelector('.close-modal');
            closeBtn.onclick = () => modal.style.display = 'none';
            window.onclick = (event) => {
                if (event.target === modal) modal.style.display = 'none';
            };
        });

checkAuth()
