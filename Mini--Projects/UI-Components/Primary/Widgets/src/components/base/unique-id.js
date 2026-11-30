let counter = 0;

/** Ids for aria-controls/aria-labelledby, unique even when one widget appears twice on the page. */
export function uniqueId(prefix) {
  counter += 1;
  return `${prefix}-${counter}`;
}
