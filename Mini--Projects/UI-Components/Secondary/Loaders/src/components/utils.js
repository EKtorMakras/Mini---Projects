export function createSpans(element, name, totalSpans) {
  element.innerHTML = "";

  for (let i = 1; i <= totalSpans; i++) {
    const span = document.createElement("span");
    span.style.setProperty(`--${name}-i`, i);
    element.appendChild(span);
  }
}
