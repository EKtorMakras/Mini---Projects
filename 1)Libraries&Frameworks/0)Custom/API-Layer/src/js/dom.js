// ==============================
// DOM Elements
// ==============================
export const elements = {
  statusEl: document.getElementById("status"),
  outputEl: document.getElementById("output"),
  loginBtn: document.getElementById("loginBtn"),
  fetchTodosBtn: document.getElementById("fetchTodosBtn"),
  fetchPostsBtn: document.getElementById("fetchPostsBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  tokenExpiryEl: document.getElementById("tokenExpiry"),
};

// ==============================
// UI State Management
// ==============================
export const setLoggedInState = (loggedIn, tokenExpiryTimer) => {
  if (loggedIn) {
    // Show logged in state
    elements.loginBtn.disabled = true;
    elements.loginBtn.textContent = "Logged In ✓";
    elements.fetchTodosBtn.disabled = false;
    elements.fetchPostsBtn.disabled = false;
    elements.logoutBtn.style.display = "block";
  } else {
    // Show logged out state
    elements.loginBtn.disabled = false;
    elements.loginBtn.textContent = "Login";
    elements.fetchTodosBtn.disabled = true;
    elements.fetchPostsBtn.disabled = true;
    elements.logoutBtn.style.display = "none";
    elements.tokenExpiryEl.style.display = "none";

    // Reset token expiry timer background color
    elements.tokenExpiryEl.style.backgroundColor = "#34495e";

    // Clear timer if exists
    if (tokenExpiryTimer) {
      clearInterval(tokenExpiryTimer);
    }
  }
};
