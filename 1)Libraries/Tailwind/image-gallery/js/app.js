/**
 * Main application file
 * This file coordinates all JavaScript modules for the image gallery
 */

// Import modules
import { generateMenuItems } from "./menu.js";
import { renderGallery } from "./gallery.js";

// Initialize the application
function initApp() {
  // Initialize menu
  generateMenuItems();
  // Initialize gallery
  renderGallery();

  // Future module initializations will go here
  // For example:
  // initSearch();
  // etc.
}

// Execute when DOM content is loaded
document.addEventListener("DOMContentLoaded", initApp);
