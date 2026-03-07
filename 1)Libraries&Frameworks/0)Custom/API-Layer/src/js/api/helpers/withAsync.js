/**
 * withAsync - A utility function for cleaner async/await error handling
 *
 * This helper function wraps async operations and returns a standardized response object
 * containing either the successful response or the error. This eliminates the need for
 * try/catch blocks throughout your code, making async operations more readable and consistent.
 *
 * @async
 * @param {Function} fn - The async function to execute
 * @param {...any} args - Arguments to pass to the function
 * @returns {Promise<Object>} A promise resolving to an object with either:
 *   - {response: any, error: null} on success
 *   - {response: null, error: Error} on failure
 *
 * @example
 * Instead of:
 * try {
 *   const data = await fetchData();
 *   Handle success
 * } catch (error) {
 *   Handle error
 * }
 *
 * You can write:
 * const { response, error } = await withAsync(fetchData);
 * if (response) {
 *   Handle success
 * } else {
 *   Handle error
 * }
 */
export const withAsync = async (fn, ...args) => {
  try {
    const response = await fn(...args);
    return {
      response,
      error: null,
    };
  } catch (error) {
    return {
      response: null,
      error,
    };
  }
};
