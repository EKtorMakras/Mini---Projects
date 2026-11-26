// Writes the pointer position, relative to `element`, to two CSS custom properties.
// origin "corner": pixels from the top-left corner. origin "center": offset from the centre.
export function trackPointer(element, { event, xProp, yProp, origin = "corner", resetOnLeave = false, signal }) {
  element.addEventListener(
    event,
    (pointerEvent) => {
      const rect = element.getBoundingClientRect();
      const offsetX = pointerEvent.clientX - rect.left;
      const offsetY = pointerEvent.clientY - rect.top;
      const isCentered = origin === "center";

      element.style.setProperty(xProp, `${isCentered ? offsetX - rect.width / 2 : offsetX}px`);
      element.style.setProperty(yProp, `${isCentered ? offsetY - rect.height / 2 : offsetY}px`);
    },
    { signal }
  );

  if (resetOnLeave) {
    element.addEventListener(
      "pointerleave",
      () => {
        element.style.removeProperty(xProp);
        element.style.removeProperty(yProp);
      },
      { signal }
    );
  }
}
