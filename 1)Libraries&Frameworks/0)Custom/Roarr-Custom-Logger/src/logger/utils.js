// filepath: /home/emakras/Desktop/Roarr-Custom-Logger/src/logger/utils.js
/**
 * Extracts the file or URL of the caller function that triggered the log.
 * This is used to display a trace to the origin of the log in development.
 *
 * @returns {string} - Caller file path or "Failed to trace!" if not found
 */
export function getCaller() {
  try {
    const stack = new Error().stack.split("\n");

    // Look for the first non-logger call in the stack
    // This is more robust than using a fixed index
    for (let i = 3; i < stack.length; i++) {
      const line = stack[i];
      // Skip internal logger files
      if (line.includes("/logger/") && !line.includes("/usage/")) {
        continue;
      }

      // Regex that captures file:line:col path
      const regex = /\(?((http|file).+:\d+:\d+)\)?$/;
      const match = regex.exec(line);

      if (match && match[1]) {
        return match[1];
      }
    }
  } catch (error) {
    console.error("Error getting caller:", error);
  }

  return "Failed to trace!";
}
