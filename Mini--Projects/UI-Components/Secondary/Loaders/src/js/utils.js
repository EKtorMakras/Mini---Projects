export function createSpans(name, totalSpans) {
  const el = document.querySelector(`.${name}__loader`);

  el.innerHTML = "";

  for (let i = 1; i <= totalSpans; i++) {
    const span = document.createElement("span");
    span.style.setProperty(`--${name}-i`, i);
    el.appendChild(span);
  }
}
