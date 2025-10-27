import authService from "./auth.js";
import { elements } from "./dom.js";
import { handleFetchTodos, handleFetchPosts } from "./dataService.js";

// ==============================
// Initialize
// ==============================
const initialize = () => {
  // Check for existing token in local storage
  const hasValidToken = authService.checkExistingToken();

  // If no valid token was found, set initial UI state
  if (!hasValidToken) {
    elements.loginBtn.disabled = false;
    elements.fetchTodosBtn.disabled = true;
    elements.fetchPostsBtn.disabled = true;
    elements.logoutBtn.style.display = "none";
  }
};

// ==============================
// Event listeners
// ==============================
elements.loginBtn.addEventListener("click", () => authService.handleLogin());
elements.fetchTodosBtn.addEventListener("click", handleFetchTodos);
elements.fetchPostsBtn.addEventListener("click", handleFetchPosts);
elements.logoutBtn.addEventListener("click", () => authService.handleLogout(false));

// Initialize on page load
initialize();
