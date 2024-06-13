const circularBar1Wrapper = document.querySelector(".circularBar1");
const circularBar1 = document.querySelector(".circularBar1__progress");

let uploadInProgress = false;

function enableProgressBar() {
  circularBar1.setAttribute("role", "progressbar");
  circularBar1.setAttribute("aria-valuenow", 0);
  circularBar1.setAttribute("aria-live", "polite");
}

function updateProgress(progress) {
  circularBar1.setAttribute("aria-valuenow", progress);
  circularBar1.style.setProperty("--progress", progress + "%");
}

function simulateUpload() {
  // Check if upload is already in progress
  if (uploadInProgress) {
    return;
  }

  uploadInProgress = true;
  circularBar1.setAttribute("aria-busy", "true");

  let progress = 0;
  let intervalTimer;
  updateProgress(progress);

  intervalTimer = setInterval(() => {
    progress += 5;
    updateProgress(progress);
    if (progress === 100) {
      circularBar1.setAttribute("aria-busy", "false");
      clearInterval(intervalTimer);
      uploadInProgress = false; // Reset the flag when upload is completed
    }
  }, 100);
}

export function initCircularBar1() {
  enableProgressBar();
  circularBar1Wrapper.addEventListener("mouseover", simulateUpload);
}
