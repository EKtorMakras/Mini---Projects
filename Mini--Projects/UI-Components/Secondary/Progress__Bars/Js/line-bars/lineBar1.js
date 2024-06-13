const lineBar1 = document.querySelector(".lineBar1");
const lineBar1Progress = document.querySelector(".lineBar1__progress-done");

function animateLineProgressBar() {
  setTimeout(() => {
    lineBar1Progress.style.width =
      lineBar1Progress.getAttribute("data-done") + "%";
    lineBar1Progress.style.opacity = 1;
  }, 500);
}

export function initLineBar1() {
  lineBar1.addEventListener("mouseover", animateLineProgressBar);
}
