function getElement(selection) {
  const element = document.querySelector(selection);
  if (element) {
    return element;
  }
  throw new Error(`Please check "${selection}" selector, no such element exists`);
}

function Gallery(element) {
  this.container = element;
  this.list = [...element.querySelectorAll(".img")];

  // Modal
  this.modal = getElement(".modal");
  this.modalImg = getElement(".main-img");
  this.imgName = getElement(".image-name");
  this.modalImages = getElement(".modal-images");
  this.closeBtn = getElement(".close-btn");
  this.prevBtn = getElement(".prev-btn");
  this.nextBtn = getElement(".next-btn");

  // Bind functions
  this.closeModal = this.closeModal.bind(this);
  this.nextImg = this.nextImg.bind(this);
  this.prevImg = this.prevImg.bind(this);
  this.selectImg = this.selectImg.bind(this);

  this.container.addEventListener(
    "click",
    function (evt) {
      if (evt.target.classList.contains("img")) {
        this.openModal(evt.target, this.list);
      }
    }.bind(this)
  );
}

Gallery.prototype.openModal = function (selectedImg, list) {
  this.setMainImg(selectedImg);
  this.modalImages.innerHTML = list
    .map(function (img) {
      return `<img 
    src="${img.src}" 
    title="${img.title}" 
    data-id="${img.dataset.id}" 
    class="${img === selectedImg ? "selected modal-img" : "modal-img"}"
    />`;
    })
    .join("");

  window.addEventListener("keydown", (evt) => {
    if (evt.code === "Escape") {
      this.closeModal();
    }
  });
  this.modal.classList.add("open");
  this.closeBtn.addEventListener("click", this.closeModal);
  this.nextBtn.addEventListener("click", this.nextImg);
  this.prevBtn.addEventListener("click", this.prevImg);
  this.modalImages.addEventListener("click", this.selectImg);
};

Gallery.prototype.setMainImg = function (selectedImg) {
  this.modalImg.src = selectedImg.src;
  this.imgName.textContent = selectedImg.title;
};

Gallery.prototype.closeModal = function () {
  this.modal.classList.remove("open");
  this.closeBtn.removeEventListener("click", this.closeModal);
  this.nextBtn.removeEventListener("click", this.nextImg);
  this.prevBtn.removeEventListener("click", this.prevImg);
  this.modalImages.removeEventListener("click", this.selectImg);
};

Gallery.prototype.nextImg = function () {
  const selected = this.modalImages.querySelector(".selected");
  const next = selected.nextElementSibling || this.modalImages.firstElementChild;
  selected.classList.remove("selected");
  next.classList.add("selected");
  this.setMainImg(next);
};

Gallery.prototype.prevImg = function () {
  const selected = this.modalImages.querySelector(".selected");
  const prev = selected.previousElementSibling || this.modalImages.lastElementChild;
  selected.classList.remove("selected");
  prev.classList.add("selected");
  this.setMainImg(prev);
};

Gallery.prototype.selectImg = function (evt) {
  if (evt.target.classList.contains("modal-img")) {
    const selected = this.modalImages.querySelector(".selected");
    selected.classList.remove("selected");
    evt.target.classList.add("selected");
    this.setMainImg(evt.target);
  }
};

const nature = new Gallery(getElement(".nature"));
const city = new Gallery(getElement(".city"));
