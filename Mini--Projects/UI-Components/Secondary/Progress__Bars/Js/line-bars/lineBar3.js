const wrapper = document.querySelector(".lineBar3");
const fill = document.querySelector(".lineBar3__progress--fill");
const text = document.querySelector(".lineBar3__progress--text");
const stages = text.dataset.stages
  .split(", ")
  .map((stage) => stage.split(":"))
  .sort((stageA, stageB) => stageB[0] - stageA[0]);

let progressValue = 0;
let progressInterval;

function updateProgressBar(value) {
  value = Math.round(value);
  const activeStage = stages.find((stage) => value >= stage[0]);
  fill.style.width = `${value}%`;
  text.textContent =
    activeStage[0] === "100" ? activeStage[1] : `${activeStage[1]}...`;
}

function startProgress(targetValue) {
  clearInterval(progressInterval);
  text.classList.add("show");

  progressInterval = setInterval(() => {
    if (progressValue < targetValue) {
      progressValue++;
    } else if (progressValue > targetValue) {
      progressValue--;
    } else {
      clearInterval(progressInterval);
    }
    updateProgressBar(progressValue);
  }, 50); // Adjust the interval duration as needed
}

function resetProgress() {
  clearInterval(progressInterval);
  progressValue = 0;
  fill.style.width = "0%";
  text.textContent = "";
  text.classList.remove("show");
}

export function initLineBar3() {
  wrapper.addEventListener("mouseover", () => {
    startProgress(100);
  });
  wrapper.addEventListener("mouseleave", () => {
    resetProgress();
  });
}
