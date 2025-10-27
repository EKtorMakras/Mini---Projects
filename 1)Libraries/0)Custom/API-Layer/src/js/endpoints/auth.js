import { getApi } from "../clients";

// URLs for authentication endpoints
const URLS = {
  login: "/auth/login",
  register: "/auth/register",
  logout: "/auth/logout",
  refreshToken: "/auth/refresh-token",
  verifyEmail: "/auth/verify-email",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
};

/**
 * Log in a user
 * @param {Object} payload - Login credentials
 * @param {string} payload.email - User email
 * @param {string} payload.password - User password
 * @returns {Promise} Promise with the API response
 */
export const loginUser = (payload) => {
  return getApi("jsonApi").post(URLS.login, payload);
};

/**
 * Register a new user
 * @param {Object} payload - Registration data
 * @param {string} payload.email - User email
 * @param {string} payload.password - User password
 * @param {string} payload.firstName - User first name
 * @param {string} payload.lastName - User last name
 * @returns {Promise} Promise with the API response
 */
export const registerUser = (payload) => {
  return getApi("jsonApi").post(URLS.register, payload);
};

/**
 * Log out a user
 * @returns {Promise} Promise with the API response
 */
export const logoutUser = () => {
  return getApi("jsonApi").post(URLS.logout);
};

/**
 * Refresh the authentication token
 * @param {Object} payload - Refresh token data
 * @param {string} payload.refreshToken - The refresh token
 * @returns {Promise} Promise with the API response
 */
export const refreshToken = (payload) => {
  return getApi("jsonApi").post(URLS.refreshToken, payload);
};

/**
 * Verify a user's email
 * @param {Object} payload - Verification data
 * @param {string} payload.token - Verification token
 * @returns {Promise} Promise with the API response
 */
export const verifyEmail = (payload) => {
  return getApi("jsonApi").post(URLS.verifyEmail, payload);
};

/**
 * Request a password reset
 * @param {Object} payload - Request data
 * @param {string} payload.email - User email
 * @returns {Promise} Promise with the API response
 */
export const forgotPassword = (payload) => {
  return getApi("jsonApi").post(URLS.forgotPassword, payload);
};

/**
 * Reset a user's password
 * @param {Object} payload - Reset data
 * @param {string} payload.token - Reset token
 * @param {string} payload.newPassword - New password
 * @returns {Promise} Promise with the API response
 */
export const resetPassword = (payload) => {
  return getApi("jsonApi").post(URLS.resetPassword, payload);
};
