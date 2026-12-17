
window.onload = async function () {

  const userName = localStorage.getItem("userName");

  try {
  const response = await apiFetch("/api/users/me");

    if (!response.ok) {
      window.location.href = "Log.html";
      return;
    }

    const user = await response.json();

    // Update stored display information
    localStorage.setItem("userName", user.name);

    document.getElementById("welcome").textContent =
      `Welcome, ${user.name}!`;

  } catch (error) {
    console.error("Authentication error:", error);
    window.location.href = "Log.html";
  }
};

async function logout() {
  try {
      await apiFetch("/api/users/logout", {
      method: "POST"
   });
  } catch (error) {
    console.error("Logout error:", error);
  }

  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userId");
  localStorage.removeItem("userInfo");

  window.location.href = "Log.html";
}
