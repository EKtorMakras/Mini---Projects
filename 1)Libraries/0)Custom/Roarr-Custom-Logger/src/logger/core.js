// filepath: /home/emakras/Desktop/Roarr-Custom-Logger/src/logger/core.js
import { ROARR, Roarr } from "roarr";
import { createConsoleWriter } from "./consoleHelpers.js";

/**
 * Sets the global writer function for Roarr.
 * Should only be called once during initialization.
 *
 * @param {(serialized: string) => void} writerFn - Function to handle serialized log messages.
 */
function setWriter(writerFn) {
  if (!ROARR.write) {
    ROARR.write = writerFn;
  }
}

/**
 * Checks if a writer has already been set globally.
 *
 * @returns {boolean}
 */
function hasWriter() {
  return !!ROARR.write;
}

/**
 * Creates a scoped Roarr logger with the given app name.
 *
 * @param {string} appName - Name of the app or module using the logger.
 * @returns {RoarrLogger} - A scoped logger instance.
 */
function createLogger(appName) {
  return Roarr.child({ app: appName });
}

// Automatically log uncaught errors in browser environments
if (typeof window !== "undefined") {
  window.addEventListener("error", (event) => {
    const fallbackLogger = Roarr.child({ app: "global-error" });
    fallbackLogger.error(`${event.message} @ ${event.filename}:${event.lineno}:${event.colno}`);
  });
}

// Exported API
export { createLogger, setWriter, hasWriter, createConsoleWriter };
