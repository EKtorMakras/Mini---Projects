const glassmorphismBtn2 = document.querySelector(".glassmorphismBtn2__btn");

function loadEventListeners() {
  glassmorphismBtn2.addEventListener("mousemove", (evt) => {
    const centerX = glassmorphismBtn2.offsetWidth / 2;
    const centerY = glassmorphismBtn2.offsetHeight / 2;

    const offsetX = evt.offsetX - centerX;
    const offsetY = evt.offsetY - centerY;

    glassmorphismBtn2.style.setProperty(
      "--glassmorphismBtn2-x-motion",
      `${offsetX}px`
    );
    glassmorphismBtn2.style.setProperty(
      "--glassmorphismBtn2-y-motion",
      `${offsetY}px`
    );
  });
}

loadEventListeners();
