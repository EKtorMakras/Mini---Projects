export function setupHamburgerButton(button) {
  let isExpanded = false;

  button.addEventListener("click", () => {
    isExpanded = !isExpanded;
    button.setAttribute("aria-expanded", isExpanded);
  });
}
