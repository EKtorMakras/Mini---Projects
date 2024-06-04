//$ --------------- fillOnHoverBtn11 --------------- $//
const fillOnHoverBtn11 = document.querySelector(".fillOnHoverBtn11__btn");

fillOnHoverBtn11.addEventListener("mouseover", (e) => {
  const x = e.pageX - fillOnHoverBtn11.offsetLeft;
  const y = e.pageY - fillOnHoverBtn11.offsetTop;

  fillOnHoverBtn11.style.setProperty("--xPos", x + "px");
  fillOnHoverBtn11.style.setProperty("--yPos", y + "px");
});
//$ --------------- End of fillOnHoverBtn11 --------------- $//

//$ --------------- fillOnHoverBtn11 --------------- $//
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
//$ --------------- End of fillOnHoverBtn11 --------------- $//
