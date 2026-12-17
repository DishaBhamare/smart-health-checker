
// const API_BASE_URL = "http://127.0.0.1:5000";
const API_BASE_URL = "https://smart-health-checker.onrender.com";

async function apiFetch(endpoint, options = {}) {
  return fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {})
    }
  });
}
