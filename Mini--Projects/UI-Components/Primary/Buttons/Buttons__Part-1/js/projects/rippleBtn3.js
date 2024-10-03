const rippleBtn3 = document.querySelector(".rippleBtn3__btn");

rippleBtn3.addEventListener("mousedown", (e) => {
  mousePositionToCustomProp(e, rippleBtn3);
  rippleBtn3.classList.add("pulse");
  rippleBtn3.addEventListener("animationend", function () {
    this.classList.remove("pulse");
  });
});

function mousePositionToCustomProp(evt, element) {
  let posX = evt.offsetX;
  let posY = evt.offsetY;

  element.style.setProperty("--x", posX + "px");
  element.style.setProperty("--y", posY + "px");
}
