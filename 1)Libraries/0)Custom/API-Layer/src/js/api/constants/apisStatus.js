/**
 * API Status Constants
 *
 * We use Symbols instead of simple strings for several reasons:
 * 1. Uniqueness: Symbols are guaranteed to be unique, preventing accidental status collisions
 * 2. Debugging: Symbols appear more distinctly in console logs and debuggers
 * 3. Intent: Using Symbols signals that these values are meant to be compared by reference, not value
 * 4. Immutability: Symbols can't be modified after creation, making status values reliable
 *
 * Usage example:
 * if (currentStatus === apiStatus.Pending) {
 *   -show loading spinner
 * }
 */
export const apiStatus = {
  Idle: Symbol("IDLE"),
  Pending: Symbol("PENDING"),
  Success: Symbol("SUCCESS"),
  Error: Symbol("ERROR"),
};
