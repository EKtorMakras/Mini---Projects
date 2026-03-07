import { createAxios, ApiManager } from "../api";

// Create API Manager instance
export const manager = new ApiManager();

// ==============================
// Register API Clients
// ==============================
// 1. JSONPlaceholder API (protected, requires authentication)
const jsonClient = createAxios({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

manager.register("jsonApi", jsonClient, { protected: true });

// 2. Another API (public, no authentication required)
const otherClient = createAxios({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

manager.register("otherApi", otherClient, { protected: false });

/**
 * Get an API instance by name
 * @param {string} name - Name of the API to get
 * @returns {Object} API methods
 */
export const getApi = (name) => {
  return manager.apiService(name);
};

/**
 * Check if an API requires authentication
 * @param {string} name - Name of the API to check
 * @returns {boolean} Whether the API is protected
 */
export const isApiProtected = (name) => {
  return manager.isProtected(name);
};
