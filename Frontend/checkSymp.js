
document.addEventListener("DOMContentLoaded", async () => {

  // Verify logged-in user using HttpOnly cookie
  try {
    const authResponse = await apiFetch("/api/users/me");

    if (!authResponse.ok) {
      window.location.href = "Log.html";
      return;
    }

  } catch (error) {
    console.error("Authentication error:", error);
    window.location.href = "Log.html";
    return;
  }

  const checkBtn = document.getElementById("checkBtn");

  checkBtn.addEventListener("click", async () => {

    const selectedSymptoms = Array.from(
      document.querySelectorAll('input[name="symptoms"]:checked')
    ).map(input => input.value);

    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom.");
      return;
    }

    try {
     const response = await apiFetch("/api/checks/check", {
     method: "POST",
     headers: {
      "Content-Type": "application/json"
    },
     body: JSON.stringify({
     userName: localStorage.getItem("userName"),
     userEmail: localStorage.getItem("userEmail"),
     symptoms: selectedSymptoms
    })
 });
      const data = await response.json();
      console.log("Backend response:", data);

      if (!response.ok) {
        alert(data.error || data.message || "Something went wrong");
        return;
      }

      localStorage.setItem("diagnosisResult", JSON.stringify(data));

      window.location.href = "result.html";

    } catch (error) {
      console.error("Diagnosis error:", error);
      alert("Server error. Please try again.");
    }

  });
});
