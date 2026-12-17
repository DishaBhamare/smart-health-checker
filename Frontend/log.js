
const form = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
   const response = await apiFetch("/api/users/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ email, password })
});
    const data = await response.json();

    if (!response.ok) {
      messageDiv.innerHTML =
        `<span class="text-danger">${data.message || data.error}</span>`;
      return;
    }

    // Store non-sensitive user information only
    localStorage.setItem("userId", data._id);
    localStorage.setItem("userName", data.name);
    localStorage.setItem("userEmail", data.email);

    messageDiv.innerHTML =
      `<span class="text-success">Login successful!</span>`;

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } catch (error) {
    console.error(error);
    messageDiv.innerHTML =
      `<span class="text-danger">Server error</span>`;
  }
});
