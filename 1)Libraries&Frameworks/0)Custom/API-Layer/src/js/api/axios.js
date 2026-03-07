import axios from "axios";

// ==================== errorInterceptor ==================== //
/**
 * Error interceptor for handling API response errors
 *
 * Intercepts error responses from the API and performs appropriate actions
 * based on the error status code. Executes callbacks for specific error types.
 *
 * @param {Object} callbacks - Callback functions for different error scenarios
 * @param {Function} [callbacks.onAuthError] - Called when a 401 Unauthorized error occurs
 * @param {Error} error - The error object from axios
 * @returns {Promise<Error>} - Rejected promise with the error
 */
const errorInterceptor = (callbacks = {}) => {
  return (error) => {
    // check if it's a server error
    if (!error.response) {
      return Promise.reject(error);
    }

    // all the error responses
    switch (error.response.status) {
      case 401: // authentication error
        if (typeof callbacks.onAuthError === "function") {
          callbacks.onAuthError(error);
        }
        break;
      // Can add more cases here with their respective callbacks
      default:
        break;
    }

    return Promise.reject(error);
  };
};

// ==================== createAxios ==================== //
/**
 * Creates and configures an axios instance with interceptors
 *
 * This factory function creates a new axios instance with the provided configuration
 * and attaches response interceptors to handle successful responses and errors.
 *
 * @param {Object} params - Configuration parameters for axios
 * @param {string} [params.baseURL] - Base URL for API requests
 * @param {Object} [params.headers] - Default headers to apply to requests
 * @param {number} [params.timeout] - Request timeout in milliseconds
 * @param {boolean} [params.withCredentials] - Whether to send cookies with cross-domain requests
 * @param {Object} [callbacks] - Callback functions for different error scenarios
 * @param {Function} [callbacks.onAuthError] - Called when a 401 Unauthorized error occurs
 * @returns {Object} Configured axios instance
 */
export function createAxios(params, callbacks = {}) {
  const instance = axios.create(params);
  instance.interceptors.response.use((response) => response, errorInterceptor(callbacks));
  return instance;
}
