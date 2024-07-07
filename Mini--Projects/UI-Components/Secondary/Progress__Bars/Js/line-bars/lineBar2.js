const lineBar2 = document.querySelector(".lineBar2");
const lineBar2Progress = document.querySelector(".lineBar2__progress");
const lineBar2ProgressFill = document.querySelector(
  ".lineBar2__progress--fill"
);
const lineBar2ProgressText = document.querySelector(
  ".lineBar2__progress--text"
);

let listenersAdded = false;

function updateProgressBar(value) {
  value = Math.round(value);
  lineBar2ProgressFill.style.width = `${value}%`;
  lineBar2ProgressText.textContent = `${value}%`;
}

export function initLineBar2() {
  if (!listenersAdded) {
    lineBar2.addEventListener("mouseover", () => {
      updateProgressBar(70);
    });
    lineBar2.addEventListener("mouseleave", () => {
      updateProgressBar(0);
    });

    listenersAdded = true;
  }
}
