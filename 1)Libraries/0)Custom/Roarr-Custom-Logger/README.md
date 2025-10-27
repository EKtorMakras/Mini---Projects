# Roarr Custom Logger

A lightweight, customizable logging solution built on top of [Roarr](https://github.com/gajus/roarr) for JavaScript applications. This logger enhances Roarr with styled console output, grouped logs, app-based filtering, and development-specific features.

## Features

- ✅ **Styled Console Output**: Colorized log levels and formatting for better readability
- ✅ **App-specific Loggers**: Create dedicated loggers for different parts of your application
- ✅ **Grouped Logs**: Multi-line logs are automatically grouped in the console
- ✅ **Development Mode**: Additional debugging information in development environments
- ✅ **Caller Tracing**: Shows where logs originated from in development mode
- ✅ **App Filtering**: Optionally filter logs by application/module name
- ✅ **Global Error Capture**: Automatic logging of uncaught errors in browser environments

## Installation

1. Install Roarr as a dependency:

```bash
npm install roarr
```

2. Copy the `src/logger` directory into your project.

## Basic Usage

```javascript
// Import pre-initialized loggers
import { appLogger, analyticsLogger } from "./path/to/logger";

// Use the loggers
appLogger.info("Application started");
appLogger.warn("Configuration is missing", { configName: "database.json" });

// Log with context object
analyticsLogger.info("User action", {
  userId: 123,
  action: "click",
  target: "submit-button",
});

// Different log levels
appLogger.trace("Detailed debugging information");
appLogger.debug("Debugging information");
appLogger.info("Informational message");
appLogger.warn("Warning message");
appLogger.error("Error message");
appLogger.fatal("Critical error message");
```

## Customizing for Your Project

The logger is designed to be customized for your specific project needs. The main customization point is the `src/logger/index.js` file:

```javascript
// Example customization in index.js
import { createLogger, setWriter, hasWriter, createConsoleWriter } from "./core.js";

// Initialize with app filtering if needed
if (!hasWriter()) {
  // Filter logs to only show specific apps
  setWriter(createConsoleWriter(["auth", "api"]));
}

// Create loggers for your specific application modules
const authLogger = createLogger("auth");
const apiLogger = createLogger("api");
const uiLogger = createLogger("ui");

// Export your custom loggers
export { authLogger, apiLogger, uiLogger };
```

## Project Structure

```
src/logger/
├── consoleHelpers.js  - Console output formatting and printing
├── core.js            - Core logger functionality and initialization
├── formatter.js       - Styling definitions and formatting helpers
├── index.js           - Example usage and pre-initialized loggers
└── utils.js           - Utility functions for the logger
```

## Advanced Usage

### Filtering Logs by App Name

```javascript
// Only show logs from the 'auth' and 'api' loggers
setWriter(createConsoleWriter(["auth", "api"]));
```

### Creating Loggers at Runtime

```javascript
import { createLogger } from "./path/to/logger";

// Create a new logger for a specific component
const componentLogger = createLogger("my-component");
componentLogger.info("Component initialized");
```

### Adding Context to Logs

```javascript
// Add user context to all logs from this logger
const userLogger = createLogger("user-service").child({
  userId: user.id,
  role: user.role,
});

userLogger.info("User logged in"); // Will include userId and role
```

## Development vs Production

In development mode (when `process.env.NODE_ENV === "development"`), the logger will:

1. Show all log levels (trace, debug, etc.)
2. Display the caller's file and line number
3. Show the context object in grouped logs

In production mode, the logger will:

1. Only show logs at level 'info' and above (info, warn, error, fatal)
2. Hide caller information
3. Hide the context object

## Browser Compatibility

This logger is designed to work in browser environments and includes automatic handling of uncaught errors via `window.onerror`.

## License

MIT
