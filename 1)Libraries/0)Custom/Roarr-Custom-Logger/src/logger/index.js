/**
 * EXAMPLE USAGE - CUSTOMIZE FOR YOUR PROJECT
 *
 * This is an example implementation of the logger initialization.
 * In your project, you should:
 * 1. Adjust the number of loggers based on your needs
 * 2. Name the loggers according to your application's components/modules
 * 3. Consider your specific filtering needs (if any)
 */

import { createLogger, setWriter, hasWriter, createConsoleWriter } from "./core.js";

// Initialize the logger with the console writer only if no writer is already set
if (!hasWriter()) {
  setWriter(createConsoleWriter());

  // Optional: To filter logs by app name, use:
  // setWriter(createConsoleWriter(['app-name-1', 'app-name-2']));
}

// Create pre-initialized loggers for different parts of the application
// Customize these based on your application's structure
const appLogger = createLogger("my-app");
const analyticsLogger = createLogger("analytics");
const networkLogger = createLogger("network");

// Export the initialized loggers and core functions for reference
export {
  // Pre-initialized loggers - customize these exports based on your needs
  appLogger,
  analyticsLogger,
  networkLogger,

  // Export core functions for advanced use cases
  createLogger,
  setWriter,
  hasWriter,
  createConsoleWriter,
};
