import { getApi } from "../clients";

// URLs for posts endpoints
const URLS = {
  list: "/posts",
  single: (id) => `/posts/${id}`,
  create: "/posts",
  update: (id) => `/posts/${id}`,
  delete: (id) => `/posts/${id}`,
  byUser: (userId) => `/users/${userId}/posts`,
};

/**
 * Get list of posts
 * @returns {Promise} Promise with the API response
 */
export const getPosts = () => {
  return getApi("otherApi").get(URLS.list);
};

/**
 * Get a single post by ID
 * @param {number} id Post ID
 * @returns {Promise} Promise with the API response
 */
export const getPostById = (id) => {
  return getApi("otherApi").get(URLS.single(id));
};

/**
 * Get posts by user ID
 * @param {number} userId User ID
 * @returns {Promise} Promise with the API response
 */
export const getPostsByUser = (userId) => {
  return getApi("otherApi").get(URLS.byUser(userId));
};

/**
 * Create a new post
 * @param {Object} payload Post data
 * @returns {Promise} Promise with the API response
 */
export const createPost = (payload) => {
  return getApi("otherApi").post(URLS.create, payload);
};

/**
 * Update a post
 * @param {number} id Post ID
 * @param {Object} payload Post data
 * @returns {Promise} Promise with the API response
 */
export const updatePost = (id, payload) => {
  return getApi("otherApi").put(URLS.update(id), payload);
};

/**
 * Delete a post
 * @param {number} id Post ID
 * @returns {Promise} Promise with the API response
 */
export const deletePost = (id) => {
  return getApi("otherApi").delete(URLS.delete(id));
};
