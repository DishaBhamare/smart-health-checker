
document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById("registerForm");
    const alertBox = document.getElementById("alertBox");

    function showAlert(message, type) {
        alertBox.textContent = message;
        alertBox.className = `alert alert-${type} text-center`;
    }

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!name || !email || !password) {
            showAlert("Please fill in all fields.", "danger");
            return;
        }

        try {
            const response = await apiFetch("/api/users/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                showAlert(data.message || "Registration failed.", "danger");
                return;
            }

            // Store non-sensitive user information
            localStorage.setItem("userName", data.name);
            localStorage.setItem("userEmail", data.email);

            showAlert("Registration successful! Redirecting...", "success");

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } catch (error) {
            console.error("Registration error:", error);
            showAlert("Server error. Please try again.", "danger");
        }
    });

});
