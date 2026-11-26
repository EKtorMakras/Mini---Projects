const circularBar3Wrapper = document.querySelector(".circularBar3");
const circularBar3Progress = document.querySelector(".circularBar3__progress");
const circularBar3Value = document.querySelector(".circularBar3__number-value");

let isAnimating = false;

function startCircularBarAnimation(value) {
  if (isAnimating) return;
  isAnimating = true;
  circularBar3Progress.style.setProperty("--circularBar3Value", value);
  circularBar3Progress.classList.add("animate");
  circularBar3Value.textContent = value;
}

function resetCircularBarAnimation() {
  if (!isAnimating) return;
  circularBar3Progress.classList.remove("animate");
  // Trigger reflow to restart the animation
  void circularBar3Progress.offsetWidth;
  isAnimating = false;
}

circularBar3Progress.addEventListener("animationend", () => {
  isAnimating = false;
});

export function initCircularBar3(value) {
  circularBar3Wrapper.addEventListener("mouseover", () => {
    startCircularBarAnimation(value);
  });
  circularBar3Wrapper.addEventListener("mouseleave", () => {
    resetCircularBarAnimation();
  });
}
