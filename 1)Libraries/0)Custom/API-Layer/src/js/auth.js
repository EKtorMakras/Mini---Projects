import { elements } from "./dom.js";
import { setStatus, showOutput, formatTimeRemaining } from "./utils.js";
import { TOKEN_EXPIRY_TIME, LOCAL_STORAGE_TOKEN_KEY, LOCAL_STORAGE_EXPIRY_KEY } from "./config.js";
import { apiStatus } from "./api";
import { setLoggedInState } from "./dom.js";
import { manager } from "./clients";
import { withAsync } from "./api/helpers/withAsync.js";
// We'll keep these imports for reference but won't use them directly
// import { loginUser, logoutUser, refreshToken } from "./endpoints/auth.js";

/**
 * AuthService - Class responsible for handling authentication-related
 * functionality including login, logout, token management, and persistence
 */
class AuthService {
  constructor() {
    this.isLoggedIn = false;
    this.authToken = null;
    this.refreshToken = null;
    this.tokenExpiryTimer = null;
    this.tokenExpiryTimestamp = null;
  }

  /**
   * Start token expiry timer
   * @param {number} expiryTime - Time in seconds until token expires
   * @returns {number} - Timer ID
   */
  startTokenExpiryTimer(expiryTime) {
    // Clear any existing timer
    if (this.tokenExpiryTimer) {
      clearInterval(this.tokenExpiryTimer);
    }

    // Calculate expiry timestamp
    this.tokenExpiryTimestamp = Date.now() + expiryTime * 1000;

    // Save expiry timestamp to local storage
    localStorage.setItem(LOCAL_STORAGE_EXPIRY_KEY, this.tokenExpiryTimestamp.toString());

    // Show token expiry element
    elements.tokenExpiryEl.style.display = "block";

    // Update timer display immediately
    const initialSecondsLeft = Math.round((this.tokenExpiryTimestamp - Date.now()) / 1000);
    elements.tokenExpiryEl.textContent = `Token expires in: ${formatTimeRemaining(initialSecondsLeft)}`;

    // Set up interval to update timer
    this.tokenExpiryTimer = setInterval(() => {
      const secondsLeft = Math.round((this.tokenExpiryTimestamp - Date.now()) / 1000);

      if (secondsLeft <= 0) {
        // Token expired
        this.handleLogout(true);
        return;
      }

      // Update timer display
      elements.tokenExpiryEl.textContent = `Token expires in: ${formatTimeRemaining(secondsLeft)}`;

      // Change color when time is running out
      if (secondsLeft < 60) {
        elements.tokenExpiryEl.style.backgroundColor = "#e74c3c";
      } else if (secondsLeft < 120) {
        elements.tokenExpiryEl.style.backgroundColor = "#f39c12";
      }
    }, 1000);

    return this.tokenExpiryTimer;
  }

  /**
   * Save token to local storage
   * @param {string} token - Auth token to save
   */
  saveTokenToLocalStorage(token) {
    localStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, token);
  }

  /**
   * Retrieve token from local storage
   * @returns {string|null} - Stored token or null if not found
   */
  getTokenFromLocalStorage() {
    return localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
  }

  /**
   * Clear token from local storage
   */
  clearTokenFromLocalStorage() {
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_EXPIRY_KEY);
  }

  /**
   * Set authorization headers for all protected APIs
   * @param {string} token - The auth token to set
   * @returns {number} - Number of APIs that received the token
   */
  setAuthorizationHeaders(token) {
    if (!token) {
      console.warn("[Auth] No token provided to setAuthorizationHeaders");
      return 0;
    }

    // Use ApiManager's setAuthToken method
    manager.setAuthToken(token);

    // Count protected APIs for backward compatibility
    let protectedApisCount = 0;

    for (const apiName in manager.apis) {
      if (manager.isProtected(apiName)) {
        protectedApisCount++;
      }
    }

    console.log(`[Auth] Authorization headers set for ${protectedApisCount} protected APIs`);

    return protectedApisCount;
  }

  /**
   * Clear authorization headers from all APIs
   */
  clearAuthorizationHeaders() {
    // Use ApiManager's clearAuthToken method
    manager.clearAuthToken();
    console.log("[Auth] All authorization headers cleared");
  }

  /**
   * Check if token exists in local storage and is still valid
   * @returns {boolean} - Whether a valid token was found and loaded
   */
  checkExistingToken() {
    const token = this.getTokenFromLocalStorage();
    const expiryTimestamp = localStorage.getItem(LOCAL_STORAGE_EXPIRY_KEY);

    if (token && expiryTimestamp) {
      const expiryTime = parseInt(expiryTimestamp);
      const now = Date.now();

      // If token is still valid
      if (expiryTime > now) {
        // Calculate remaining time
        const remainingSeconds = Math.round((expiryTime - now) / 1000);

        // Use the token
        this.authToken = token;
        this.tokenExpiryTimestamp = expiryTime;
        setLoggedInState(true, this.tokenExpiryTimer);

        // Set authorization headers for protected APIs
        this.setAuthorizationHeaders(token);

        // Start timer with remaining time
        this.startTokenExpiryTimer(remainingSeconds);

        // Show token in output
        showOutput({
          token: this.authToken,
          message: "Retrieved existing token from local storage. Click 'Fetch Data' to retrieve API data",
        });

        // Update status
        setStatus({
          description: "Logged in with saved token. Token will expire soon.",
        });

        // Update login status
        this.isLoggedIn = true;

        return true;
      } else {
        // Token expired, clear it
        this.clearTokenFromLocalStorage();
      }
    }

    return false;
  }

  /**
   * Simulated login returns token
   * @param {Object} credentials - Login credentials (not actually used in simulation)
   * @returns {Promise<Object>} - Object containing the auth token
   */
  async fakeLogin(credentials) {
    console.log("[Login] Simulating login with credentials:", credentials);
    await new Promise((res) => setTimeout(res, 1000));
    return {
      data: {
        token: "fake-multi-api-token-abc123",
        refreshToken: "fake-refresh-token-xyz789",
        user: {
          id: 1,
          email: credentials.email,
          name: "Demo User",
        },
      },
    };
  }

  /**
   * Simulated logout
   * @returns {Promise<Object>} - Success response
   */
  async fakeLogout() {
    console.log("[Auth] Simulating logout API call");
    await new Promise((res) => setTimeout(res, 500));
    return { data: { success: true } };
  }

  /**
   * Simulated token refresh
   * @returns {Promise<Object>} - Object containing the new auth token
   */
  async fakeTokenRefresh() {
    console.log("[Auth] Simulating token refresh API call");
    await new Promise((res) => setTimeout(res, 800));
    return {
      data: {
        token: "fake-refreshed-token-" + Date.now(),
        refreshToken: "fake-refresh-token-" + Date.now(),
        success: true,
      },
    };
  }

  /**
   * Attempt to refresh the auth token
   * @returns {Promise<boolean>} - Whether token refresh was successful
   */
  async refreshAuthToken() {
    if (!this.refreshToken) {
      console.warn("[Auth] No refresh token available");
      return false;
    }

    try {
      // Use the fake refresh instead of real API call
      const { response, error } = await withAsync(() => this.fakeTokenRefresh());

      if (error) {
        console.error("[Auth] Token refresh failed:", error);
        return false;
      }

      // Update tokens
      this.authToken = response.data.token;
      this.refreshToken = response.data.refreshToken;

      // Save to local storage
      this.saveTokenToLocalStorage(this.authToken);

      // Update headers
      this.setAuthorizationHeaders(this.authToken);

      // Restart expiry timer
      this.startTokenExpiryTimer(TOKEN_EXPIRY_TIME);

      console.log("[Auth] Token refreshed successfully");
      return true;
    } catch (err) {
      console.error("[Auth] Unexpected error during token refresh:", err);
      return false;
    }
  }

  /**
   * Handle login process
   * @param {Object} credentials - Login credentials
   * @param {string} credentials.email - User email
   * @param {string} credentials.password - User password
   * @returns {Promise<boolean>} - Whether login was successful
   */
  async handleLogin(credentials = { email: "demo@example.com", password: "password123" }) {
    setStatus(apiStatus.Pending);
    showOutput(""); // Clear previous output

    // Disable login button during login
    elements.loginBtn.disabled = true;
    elements.loginBtn.textContent = "Logging in...";

    try {
      // Use fake login instead of real API call
      const { response, error } = await withAsync(() => this.fakeLogin(credentials));

      if (error) {
        console.error("[Login] Failed:", error);
        setStatus(apiStatus.Error);
        elements.loginBtn.disabled = false;
        elements.loginBtn.textContent = "Login";
        return false;
      }

      // Extract tokens from response
      this.authToken = response.data.token;
      this.refreshToken = response.data.refreshToken;

      // Save token to local storage
      this.saveTokenToLocalStorage(this.authToken);

      // Set authorization headers for protected APIs
      this.setAuthorizationHeaders(this.authToken);

      // Start token expiry timer
      this.startTokenExpiryTimer(TOKEN_EXPIRY_TIME);

      // Update UI state after login
      this.isLoggedIn = true;
      setLoggedInState(true, this.tokenExpiryTimer);

      setStatus({
        description: "Logged in successfully. Click on a data button to make API requests.",
      });

      // Show user info and token in output
      showOutput({
        token: this.authToken,
        refreshToken: this.refreshToken ? "Present (hidden for security)" : "None",
        user: response.data.user,
        message: "Click a data button to retrieve API data",
      });

      return true;
    } catch (err) {
      console.error("[Login] Unexpected error:", err);
      setStatus(apiStatus.Error);
      elements.loginBtn.disabled = false;
      elements.loginBtn.textContent = "Login";
      return false;
    }
  }

  /**
   * Handle logout process
   * @param {boolean} isExpired - Whether logout is due to token expiration
   */
  async handleLogout(isExpired = false) {
    // Only call logout API if not expired (user-initiated logout)
    if (!isExpired && this.isLoggedIn) {
      try {
        // Use fake logout instead of real API call
        await withAsync(() => this.fakeLogout());
        console.log("[Auth] Logout API call successful");
      } catch (err) {
        console.error("[Auth] Error calling logout API:", err);
        // Continue with local logout even if API call fails
      }
    }

    // Clear token from local storage
    this.clearTokenFromLocalStorage();

    // Clear authorization headers
    this.clearAuthorizationHeaders();

    // Reset auth token
    this.authToken = null;
    this.refreshToken = null;
    this.isLoggedIn = false;

    // Update UI state
    setLoggedInState(false, this.tokenExpiryTimer);

    // Clear timer reference after UI state is updated
    this.tokenExpiryTimer = null;

    // Clear output
    showOutput("");

    // Update status based on whether token expired or user logged out
    if (isExpired) {
      setStatus({
        description: "Token expired. Please login again.",
      });
    } else {
      setStatus({
        description: "Logged out successfully.",
      });
    }
  }

  /**
   * Get current authentication state
   * @returns {Object} - Current auth state
   */
  getAuthState() {
    return {
      isLoggedIn: this.isLoggedIn,
      authToken: this.authToken,
      hasRefreshToken: !!this.refreshToken,
      tokenExpiryTimestamp: this.tokenExpiryTimestamp,
    };
  }
}

// Create and export a singleton instance
const authService = new AuthService();
export default authService;
