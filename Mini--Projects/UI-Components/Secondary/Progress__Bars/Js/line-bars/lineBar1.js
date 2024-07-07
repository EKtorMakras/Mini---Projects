const lineBar1 = document.querySelector(".lineBar1");
const lineBar1Progress = document.querySelector(".lineBar1__progress-done");

let progressTimeout;

function animateLineProgressBar() {
  progressTimeout = setTimeout(() => {
    lineBar1Progress.style.width =
      lineBar1Progress.getAttribute("data-done") + "%";
    lineBar1Progress.style.opacity = 1;
  }, 500);
}

function resetLineProgressBar() {
  clearTimeout(progressTimeout); // Clear the timeout
  lineBar1Progress.style.width = "0%";
  lineBar1Progress.style.opacity = 0;
}

export function initLineBar1() {
  lineBar1.addEventListener("mouseover", animateLineProgressBar);
  lineBar1.addEventListener("mouseleave", resetLineProgressBar);
}
