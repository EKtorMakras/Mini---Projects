// ==================== logger ==================== //
/**
 * Logger utility function that wraps API promises and logs errors
 *
 * @param {Promise} promise - The API request promise to be logged
 * @returns {Promise} The original promise with error logging added
 * @private
 */
const logger = async (promise) =>
  promise.catch((error) => {
    if ("message" in error) {
      console.error(`[API ERROR] ${error.message}`);
    } else {
      console.error(`[API ERROR] ${error}`);
    }
    throw error;
  });

// ==================== apiMethods ==================== //
/**
 * Creates a set of standardized API methods wrapped around an Axios client instance
 *
 * This factory function takes an Axios client instance and returns an object with
 * methods for each HTTP verb (GET, POST, PUT, PATCH, DELETE). Each method:
 * - Logs the request being made
 * - Adds consistent error handling via the logger utility
 * - Maintains the same parameter signature as the underlying Axios methods
 *
 * @param {Object} client - An Axios client instance created with createAxios
 * @returns {Object} An object containing wrapped HTTP methods
 * @returns {Function} get - Method for HTTP GET requests
 * @returns {Function} post - Method for HTTP POST requests
 * @returns {Function} put - Method for HTTP PUT requests
 * @returns {Function} patch - Method for HTTP PATCH requests
 * @returns {Function} delete - Method for HTTP DELETE requests
 *
 * @example
 * Create a client
 * const client = createAxios({ baseURL: 'https://api.example.com' });
 *
 * Create API methods with the client
 * const api = apiMethods(client);
 *
 * Make a GET request
 * const users = await api.get('/users');
 *
 * Make a POST request with a body
 * const newUser = await api.post('/users', { name: 'John', email: 'john@example.com' });
 */
export const apiMethods = (client) => {
  return {
    get: (url, config) => {
      console.log(`[GET] ${url}`);
      return logger(client.get(url, config));
    },
    post: (url, body, config) => {
      console.log(`[POST] ${url}`);
      return logger(client.post(url, body, config));
    },
    put: (url, body, config) => {
      console.log(`[PUT] ${url}`);
      return logger(client.put(url, body, config));
    },
    patch: (url, body, config) => {
      console.log(`[PATCH] ${url}`);
      return logger(client.patch(url, body, config));
    },
    delete: (url, config) => {
      console.log(`[DELETE] ${url}`);
      return logger(client.delete(url, config));
    },
  };
};
