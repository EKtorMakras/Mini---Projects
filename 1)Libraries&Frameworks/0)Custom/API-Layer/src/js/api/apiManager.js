import { apiMethods } from "./apiMethods.js";

// ==================== ApiManager ==================== //
/**
 * API Manager - Central registry and controller for API clients
 *
 * Serves as a registry for API clients with features for:
 * - Registering multiple API endpoints (to different services)
 * - Managing protected (auth required) and public endpoints
 * - Handling authentication token management
 * - Providing a unified access point for all API operations
 *
 * Usage:
 * ```
 * manager.register("usersApi", userApiClient, { protected: true });
 * const users = await manager.apiService("usersApi").get("/users");
 * ```
 */
export class ApiManager {
  /**
   * Default options for API registration
   * @type {Object}
   */
  static DEFAULT_OPTIONS = {
    protected: true, // Whether the API requires authentication
    // Add future options here, for example:
    // cacheEnabled: false,
    // retryCount: 3,
    // timeout: 30000,
  };

  constructor() {
    this.apis = {};
  }

  /**
   * Register an API client with the manager
   * @param {string} name - Unique name for the API
   * @param {Object} client - Axios client instance
   * @param {Object} options - Additional configuration options
   * @param {boolean} [options.protected] - Whether this API requires authentication
   * // Document future options here as they are added
   */
  register(name, client, options = {}) {
    const apiService = apiMethods(client);

    // Merge provided options with defaults
    const mergedOptions = { ...this.constructor.DEFAULT_OPTIONS, ...options };

    this.apis[name] = {
      apiService,
      client,
      options: mergedOptions,
    };

    console.log(`[ApiManager] Registered API: ${name} (${mergedOptions.protected ? "protected" : "public"})`);
  }

  /**
   * Get API methods for a registered API
   * @param {string} name - Name of the API
   * @returns {Object} API methods
   * @throws {Error} If API is not found
   */
  apiService(name) {
    if (!this.apis[name]) {
      throw new Error(`[ApiManager] API '${name}' not found`);
    }

    return this.apis[name].apiService;
  }

  /**
   * Get the raw client for a registered API
   * @param {string} name - Name of the API
   * @returns {Object} Axios client
   * @throws {Error} If API client is not found
   */
  client(name) {
    if (!this.apis[name]) {
      throw new Error(`[ApiManager] API client '${name}' not found`);
    }

    return this.apis[name].client;
  }

  /**
   * Check if an API requires authentication
   * @param {string} name - Name of the API
   * @returns {boolean} Whether the API is protected
   * @throws {Error} If API is not found
   */
  isProtected(name) {
    if (!this.apis[name]) {
      throw new Error(`[ApiManager] API '${name}' not found`);
    }

    return this.apis[name].options.protected;
  }

  /**
   * Set authentication token for all protected APIs
   * @param {string} token - Authentication token
   */
  setAuthToken(token) {
    let protectedApisCount = 0;

    for (const name in this.apis) {
      // Only set auth token for protected APIs
      if (this.apis[name].options.protected) {
        this.apis[name].client.defaults.headers["Authorization"] = `Bearer ${token}`;
        protectedApisCount++;
      }
    }

    console.log(`[ApiManager] Authorization token set for ${protectedApisCount} protected clients`);
  }

  /**
   * Clear authentication token from all APIs
   */
  clearAuthToken() {
    for (const name in this.apis) {
      if (this.apis[name].options.protected && this.apis[name].client.defaults.headers["Authorization"]) {
        delete this.apis[name].client.defaults.headers["Authorization"];
      }
    }

    console.log(`[ApiManager] Authorization tokens cleared from all clients`);
  }
}
