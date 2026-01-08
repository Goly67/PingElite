// Login page functionality
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm")

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value

      // Declare loginUser and setAuthToken variables
      const loginUser = async (email, password) => {
        // Placeholder for actual login logic
        return { token: "example_token" }
      }

      const setAuthToken = (token) => {
        // Placeholder for actual token setting logic
        localStorage.setItem("authToken", token)
      }

      try {
        const response = await loginUser(email, password)
        setAuthToken(response.token)
        window.location.href = "/dashboard.html"
      } catch (error) {
        alert("Login failed: " + error.message)
      }
    })
  }
})
