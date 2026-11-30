// select modal-btn,modal-overlay,close-btn
// listen for click events on modal-btn and close-btn
// when user clicks modal-btn add .open-modal to modal-overlay
// when user clicks close-btn remove .open-modal from modal-overlay

const modalBtn = document.querySelector(".modal-btn");
const modalOverlay = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".close-btn");

modalBtn.addEventListener("click", () => {
  modalOverlay.classList.add("open-modal");
});

closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("open-modal");
});

modalOverlay.addEventListener("click", (evt) => {
  if (!evt.target.classList.contains("modal-container")) {
    modalOverlay.classList.remove("open-modal");
  }
});

window.addEventListener("keydown", (evt) => {
  if (evt.key === "Escape") {
    modalOverlay.classList.remove("open-modal");
  }
});
