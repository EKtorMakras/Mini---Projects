import { getApi } from "../clients";

// URLs for todos endpoints
const URLS = {
  list: "/todos",
  single: (id) => `/todos/${id}`,
  create: "/todos",
  update: (id) => `/todos/${id}`,
  delete: (id) => `/todos/${id}`,
};

/**
 * Get list of todos
 * @returns {Promise} Promise with the API response
 */
export const getTodos = () => {
  return getApi("jsonApi").get(URLS.list);
};

/**
 * Get a single todo by ID
 * @param {number} id Todo ID
 * @returns {Promise} Promise with the API response
 */
export const getTodoById = (id) => {
  return getApi("jsonApi").get(URLS.single(id));
};

/**
 * Create a new todo
 * @param {Object} payload Todo data
 * @returns {Promise} Promise with the API response
 */
export const createTodo = (payload) => {
  return getApi("jsonApi").post(URLS.create, payload);
};

/**
 * Update a todo
 * @param {number} id Todo ID
 * @param {Object} payload Todo data
 * @returns {Promise} Promise with the API response
 */
export const updateTodo = (id, payload) => {
  return getApi("jsonApi").put(URLS.update(id), payload);
};

/**
 * Delete a todo
 * @param {number} id Todo ID
 * @returns {Promise} Promise with the API response
 */
export const deleteTodo = (id) => {
  return getApi("jsonApi").delete(URLS.delete(id));
};
