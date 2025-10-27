# API Layer Architecture

This folder contains the core API infrastructure for our application. The architecture is designed to be flexible, maintainable, and to support multiple API endpoints with different configurations.

## Core Components

### 1. Axios Configuration (`axios.js`)

The foundation of our API layer. Configures the Axios HTTP client with:

- Default settings
- Error interceptors for common error patterns (401 unauthorized, etc.)
- Response transformations

### 2. API Methods (`apiMethods.js`)

Builds on the Axios configuration to provide standard HTTP method implementations (GET, POST, PUT, DELETE) that wrap the Axios instance with additional functionality:

- Consistent error handling
- Request/response interceptors
- Support for cancellation tokens

### 3. API Manager (`apiManager.js`)

Uses the configured Axios instances and API methods to create a registry for all API clients in the application. It allows:

- Registering multiple API endpoints with different configurations
- Setting global configurations for all APIs
- Retrieving configured API clients by name

### 4. Constants (`constants/`)

Currently contains basic API status constants:

- `apiStatus.js`: Defines status codes for API operations (Idle, Pending, Success, Error)

In the future, this directory could be expanded to include other API-related constants.

### 5. Helpers (`helpers/`)

Utility functions to support API operations:

- `withAsync.js`: Wrapper for async operations to handle errors consistently

## Architecture Principles

1. **Separation of Concerns**

   - API client configuration is separated from business logic
   - Each API endpoint has its own client instance

2. **Centralized Configuration**

   - All API endpoints are registered in one place
   - Global settings can be applied to all endpoints

3. **Authentication Support**

   - Protected vs. public API endpoints
   - Token management and refresh logic

4. **Error Handling**
   - Consistent error handling across all API calls
   - Status-specific error handling

## Usage Example

```javascript
// Register APIs
manager.register("jsonApi", {
  baseURL: "https://jsonplaceholder.typicode.com",
  options: {
    protected: true,
  },
});

manager.register("otherApi", {
  baseURL: "https://api.example.com",
  options: {
    protected: false,
  },
});

// Get an API client and make requests
const api = getApi("jsonApi");
const response = await api.get("/users");
```

## Implementation Notes

- We use Axios for HTTP requests due to its robust feature set and wide community support
- The architecture supports multiple backend services with different authentication requirements
- Error handling is standardized across all API calls
