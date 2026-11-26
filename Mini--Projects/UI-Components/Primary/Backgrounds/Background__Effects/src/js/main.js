import "../css/normalize.css";
import "../sass/style.scss";

//$ --------------- backgroundEff2 --------------- $//
const backgroundEff2El = document.querySelector(".backgroundEff2");
const backgroundEff2Squares = backgroundEff2El.querySelectorAll(".square");

backgroundEff2Squares.forEach((square) => {
  const dimensionValue = randomNumberBetween(15, 85);
  square.style.width = `${dimensionValue}px`;
  square.style.height = `${dimensionValue}px`;

  square.style.left = `${randomNumberBetween(5, 95)}%`;
  square.style.animationDelay = `${randomNumberBetween(0, 6)}s`;
});

//$ --------------- End Of backgroundEff2 --------------- $//

//$ --------------- Project 1 --------------- $//
//$ --------------- End Of Project 1 --------------- $//

//& ******************************  Helper Functions  ****************************** //
function randomNumberBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
//& ******************************  End Of Helper Functions  ****************************** //
