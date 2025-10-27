import { withAsync } from "./api/helpers/withAsync.js";
import { apiStatus } from "./api";
import { elements } from "./dom.js";
import { setStatus, showOutput } from "./utils.js";
import { isApiProtected } from "./clients";
import authService from "./auth.js";
import { getTodos } from "./endpoints/todos.js";
import { getPosts } from "./endpoints/posts.js";

// ==============================
// General Data Fetching Function
// ==============================

/**
 * Generic function to handle fetching data from an API
 *
 * @param {Object} options - Configuration options
 * @param {string} options.apiName - Name of the API to use
 * @param {Function} options.fetchFunction - The endpoint function to call
 * @param {HTMLButtonElement} options.button - Button element to disable/enable
 * @param {string} options.dataKey - Key to use for the data in the output object
 * @param {string} options.successMessage - Message to show on successful fetch
 * @param {Function} [options.transformData] - Optional function to transform the data
 * @returns {Promise<void>}
 */
const handleFetchData = async ({
  apiName,
  fetchFunction,
  button,
  dataKey,
  successMessage,
  transformData = (data) => data.slice(0, 5),
}) => {
  // Check if API is protected
  const isProtected = isApiProtected(apiName);
  const { isLoggedIn, authToken, tokenExpiryTimestamp } = authService.getAuthState();

  // Only verify login for protected APIs
  if (isProtected && !isLoggedIn) {
    setStatus({
      description: `Please login first to access protected ${apiName} API`,
    });
    return;
  }

  // Update UI to show pending state
  setStatus(apiStatus.Pending);
  button.disabled = true;
  const originalButtonText = button.textContent;
  button.textContent = "Fetching...";

  try {
    // Use withAsync with the endpoint function
    const { response, error } = await withAsync(fetchFunction);

    if (error) {
      console.error(`[${apiName}] Error:`, error);
      setStatus(apiStatus.Error);
      return;
    }

    console.log(`[DEBUG] ${apiName} response:`, response);
    const data = response.data || [];

    // Apply data transformation if needed
    const transformedData = transformData(data);

    // Prepare output object with common information
    const output = {
      token: isProtected ? authToken : "Not required (public API)",
      tokenExpiresIn: isProtected ? Math.round((tokenExpiryTimestamp - Date.now()) / 1000) + " seconds" : "N/A",
      apiType: isProtected ? "Protected API" : "Public API",
    };

    // Add the data under the specified key
    output[dataKey] = transformedData;

    // Show data in the output
    showOutput(output);

    // Set success status
    setStatus({
      description: successMessage,
    });
  } catch (err) {
    console.error(`[${apiName}] Unexpected error:`, err);
    setStatus(apiStatus.Error);
  } finally {
    // Reset UI state
    button.disabled = false;
    button.textContent = originalButtonText;
  }
};

// ==============================
// Specific Data Fetching Handlers
// ==============================

/**
 * Handle fetching todos
 */
export const handleFetchTodos = async () => {
  return handleFetchData({
    apiName: "jsonApi",
    fetchFunction: getTodos,
    button: elements.fetchTodosBtn,
    dataKey: "todos",
    successMessage: "Successfully fetched todos data",
  });
};

/**
 * Handle fetching posts
 */
export const handleFetchPosts = async () => {
  return handleFetchData({
    apiName: "otherApi",
    fetchFunction: getPosts,
    button: elements.fetchPostsBtn,
    dataKey: "posts",
    successMessage: "Successfully fetched posts data",
  });
};
