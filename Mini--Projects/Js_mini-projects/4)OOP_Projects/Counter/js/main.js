function Counter(element, value) {
  this.counterEl = element;
  this.value = value;
  this.resetBtn = element.querySelector(".reset");
  this.increaseBtn = element.querySelector(".increase");
  this.decreaseBtn = element.querySelector(".decrease");

  this.valueEl = element.querySelector(".value");
  this.valueEl.textContent = this.value;

  // Bind this to all functions
  this.increase = this.increase.bind(this);
  this.decrease = this.decrease.bind(this);
  this.reset = this.reset.bind(this);

  this.increaseBtn.addEventListener("click", this.increase);
  this.decreaseBtn.addEventListener("click", this.decrease);
  this.resetBtn.addEventListener("click", this.reset);
}

Counter.prototype.increase = function () {
  this.value++;
  this.valueEl.textContent = this.value;
};

Counter.prototype.decrease = function () {
  this.value--;
  this.valueEl.textContent = this.value;
};

Counter.prototype.reset = function () {
  this.value = 0;
  this.valueEl.textContent = this.value;
};

const firstCounter = new Counter(getElement(".first-counter"), 100);
const secondCounter = new Counter(getElement(".second-counter"), 200);

// Helper functions
function getElement(selection) {
  const element = document.querySelector(selection);

  if (!element) {
    throw new Error(`Please check ${selection},no such element exists`);
  }

  return element;
}
