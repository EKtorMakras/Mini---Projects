// ========= Variables ========= //
const gradientBtn2 = document.querySelector(".gradientBtn2__btn");

const COLORS = {
  color1: "#37b888",
  color2: "#b60abf",
};

const originalColors = {
  color1: getComputedStyle(gradientBtn2)
    .getPropertyValue("--gradientBtn2-gradient-color1")
    .trim(),
  color2: getComputedStyle(gradientBtn2)
    .getPropertyValue("--gradientBtn2-gradient-color2")
    .trim(),
};

// ========= Init ========= //
function loadEventListeners() {
  // Event listener for mouseover
  gradientBtn2.addEventListener("mouseover", () => {
    swapColors(gradientBtn2);
  });

  // Event listener for mouseout
  gradientBtn2.addEventListener("mouseout", () => {
    setCustomProperties(
      gradientBtn2,
      originalColors.color1,
      originalColors.color2
    );
  });
}

function initGradientBtn2CustomProps() {
  if (window.CSS && CSS.registerProperty) {
    CSS.registerProperty({
      name: "--gradientBtn2-gradient-color1",
      syntax: "<color>",
      inherits: false,
      initialValue: COLORS.color1,
    });

    CSS.registerProperty({
      name: "--gradientBtn2-gradient-color2",
      syntax: "<color>",
      inherits: false,
      initialValue: COLORS.color2,
    });
  }
}

function initBtn() {
  initGradientBtn2CustomProps();
  loadEventListeners();
}

// ========= Utils ========= //
// Function to get the current values of the custom properties
function getCustomProperties(element) {
  return {
    color1: getComputedStyle(element)
      .getPropertyValue("--gradientBtn2-gradient-color1")
      .trim(),
    color2: getComputedStyle(element)
      .getPropertyValue("--gradientBtn2-gradient-color2")
      .trim(),
  };
}

// Function to set the custom properties
function setCustomProperties(element, color1, color2) {
  element.style.setProperty("--gradientBtn2-gradient-color1", color1);
  element.style.setProperty("--gradientBtn2-gradient-color2", color2);
}

// Swap function for colors
function swapColors(element) {
  const { color1, color2 } = getCustomProperties(element);
  setCustomProperties(element, color2, color1);
}

// ========= On load ========= //
initBtn();
