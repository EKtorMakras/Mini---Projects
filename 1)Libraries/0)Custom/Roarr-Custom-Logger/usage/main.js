// usage/main.js
import { appLogger, analyticsLogger, networkLogger } from "../src/logger/index.js";

// Test all log types with appLogger
appLogger.trace("This is a trace message");
appLogger.debug("This is a debug message");
appLogger.info("This is an info message");
appLogger.warn("This is a warning message");
appLogger.error("This is an error message");
appLogger.fatal("This is a fatal error message");

// Test with message and additional context object
const userInfo = { userId: 123, action: "login" };
appLogger.info({ userId: 123, action: "login" }, "User action performed");

// Test array in context
appLogger.debug({ items: [1, 2, 3, 4], count: 4 }, "Processing items");

// Test error with stack trace
try {
  throw new Error("Something went wrong");
} catch (error) {
  appLogger.error({ error }, "Caught an exception");
}

// Test analyticsLogger
analyticsLogger.info({ page: "home", timestamp: Date.now() }, "Page viewed");
analyticsLogger.debug({ action: "click", element: "button", id: "submit" }, "User interaction");

// Test networkLogger
networkLogger.info({ endpoint: "/api/users", method: "GET" }, "API request sent");
networkLogger.warn({ responseTime: 3500, threshold: 1000 }, "API request slow");

// Test multiline message
appLogger.info(
  {},
  `This is a multiline
log message
that spans multiple lines
to test formatting`
);

// Simulate an async operation with different log levels
console.log("---- Simulating async operation flow ----");

networkLogger.debug({}, "Starting async operation");

setTimeout(() => {
  networkLogger.info({}, "Async operation in progress");
  setTimeout(() => {
    networkLogger.warn({}, "Async operation taking longer than expected");
    setTimeout(() => {
      networkLogger.error({ reason: "timeout" }, "Async operation failed");
    }, 100);
  }, 100);
}, 100);
