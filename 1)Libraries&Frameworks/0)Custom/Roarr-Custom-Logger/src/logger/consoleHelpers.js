import { getLogLevelName } from "roarr";
import { getCaller } from "./utils.js";
import { labels, styles } from "./formatter.js";

/**
 * Creates a console writer compatible with Roarr logger output.
 * Parses serialized log records and formats them with styles,
 * labels, and optional caller tracing.
 *
 * @param {string[] | null} apps - If provided, logs will only show for these app names
 * @returns {(serialized: string) => void} - A writer function to be passed to Roarr
 */
export function createConsoleWriter(apps = null) {
  return (serialized) => {
    try {
      const record = JSON.parse(serialized);

      const logLevel = getLogLevelName(record.context.logLevel);
      const app = record.context.app || null;

      const isDev = process.env.NODE_ENV === "development";
      const showMessage = isDev || record.context.logLevel >= 30;

      if (!showMessage) return;
      if (apps !== null && !apps.includes(app)) return;

      const label = labels[logLevel];
      const styleLevel = styles.level[logLevel];
      const styleApp = styles.app;
      const styleMessage = styles.message[logLevel] || "";

      // Prepare main log line
      const mainLine = [`%c${label}%c${app || ""}%c${record.message}`, styleLevel, styleApp, styleMessage];

      // Prepare extra lines if needed
      const extraLines = [];

      // Add caller trace in development mode
      if (isDev) {
        extraLines.push([getCaller()]);
      }

      // Add context object (if not empty and in development)
      if (isDev && record.context && Object.keys(record.context).length > 0) {
        const { logLevel, app, ...rest } = record.context;
        if (Object.keys(rest).length > 0) {
          extraLines.push(["Context:", rest]);
        }
      }

      // Print the log with our simplified function
      printLog(mainLine, ...extraLines);
    } catch (error) {
      console.error("Error parsing log message:", error);
    }
  };
}

/**
 * Simplified function to print logs with optional grouping for multi-line output.
 *
 * @param {Array} mainLine - The main log line (arguments for console.log)
 * @param {...Array} extraLines - Additional lines to print in a group
 */
function printLog(mainLine, ...extraLines) {
  if (extraLines.length === 0) {
    console.log(...mainLine);
  } else {
    console.groupCollapsed(...mainLine);
    extraLines.forEach((line) => console.log(...line));
    console.groupEnd();
  }
}
