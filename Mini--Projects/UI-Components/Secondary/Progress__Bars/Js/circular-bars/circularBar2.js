const wrapper = document.querySelector(".circularBar2");
const number = document.querySelector(".circularBar2__progress-number");
const svg = document.querySelector(".circularBar2 svg");

let isAnimating = false;
let interval;

function getComputedProperty(element, property) {
  return getComputedStyle(element).getPropertyValue(property).trim();
}

function startAnimation(value) {
  if (isAnimating) return;
  isAnimating = true;

  const animDuration =
    parseFloat(getComputedProperty(wrapper, "--circularBar2AnimDuration")) ||
    2000;
  const updateInterval = animDuration / value;

  wrapper.style.setProperty("--circularBar2Value", value);
  svg.classList.add("active");
  updateText(value, updateInterval);

  svg.addEventListener(
    "animationend",
    () => {
      isAnimating = false;
    },
    { once: true }
  );
}

function updateText(value, updateInterval) {
  let counter = 0;

  interval = setInterval(() => {
    if (counter >= value) {
      clearInterval(interval);
      return;
    }

    counter += 1;
    number.innerHTML = `${counter}%`;
  }, updateInterval);
}

function resetAnimation() {
  svg.classList.remove("active");
  void svg.offsetWidth;
  isAnimating = false;
  clearInterval(interval);
  number.innerHTML = "";
}

export function initCircularBar2(value) {
  wrapper.addEventListener("mouseover", () => {
    startAnimation(value);
  });

  wrapper.addEventListener("mouseleave", () => {
    resetAnimation();
  });
}
