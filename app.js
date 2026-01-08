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

checkAuth()
