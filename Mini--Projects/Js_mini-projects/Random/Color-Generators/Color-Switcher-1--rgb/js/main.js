const body = document.body;
const switchBtn = document.querySelector(".switch");
const para = document.querySelector(".color");

function getRandomNumber() {
  return Math.floor(Math.random() * 256);
}

switchBtn.addEventListener("click", () => {
  const clr1 = getRandomNumber();
  const clr2 = getRandomNumber();
  const clr3 = getRandomNumber();

  const colorString = `rgb(${clr1},${clr2},${clr3})`;

  body.style.backgroundColor = colorString;
  para.innerText = colorString;
});
