// Sign up page functionality
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signUpForm")

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault()

      const name = document.getElementById("name").value
      const email = document.getElementById("email").value
      const password = document.getElementById("password").value
      const country = document.getElementById("country").value

      try {
        const response = await signUpUser(name, email, password, country)
        setAuthToken(response.token)
        window.location.href = "/dashboard.html"
      } catch (error) {
        alert("Sign up failed: " + error.message)
      }
    })
  }
})

// Declare signUpUser function
async function signUpUser(name, email, password, country) {
  // Implementation of signUpUser function
  // This is a placeholder implementation
  return { token: "fake-token" }
}

// Declare setAuthToken function
function setAuthToken(token) {
  // Implementation of setAuthToken function
  // This is a placeholder implementation
  localStorage.setItem("authToken", token)
}
