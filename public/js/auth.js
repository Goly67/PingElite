// Authentication utilities
const AUTH_TOKEN_KEY = "auth_token"

function setAuthToken(token) {
  localStorage.setItem(AUTH_TOKEN_KEY, token)
}

function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

function removeAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY)
}

function isAuthenticated() {
  return getAuthToken() !== null
}

function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = "/login.html"
  }
}

function logout() {
  removeAuthToken()
  window.location.href = "/login.html"
}
