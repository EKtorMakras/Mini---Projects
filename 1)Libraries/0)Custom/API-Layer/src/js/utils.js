import { elements } from "./dom.js";

// ==============================
// Utility Functions
// ==============================

// Set status in DOM
export const setStatus = (status) => {
  const desc = status.description || status.toString();
  elements.statusEl.textContent = `Status: ${desc}`;
};

// Show output data in DOM
export const showOutput = (data) => {
  elements.outputEl.textContent = JSON.stringify(data, null, 2);
};

// Format time remaining in mm:ss format
export const formatTimeRemaining = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
