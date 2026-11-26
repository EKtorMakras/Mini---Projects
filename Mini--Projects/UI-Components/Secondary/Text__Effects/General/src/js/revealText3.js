export class RevealText3 {
  constructor() {
    this.textWrapper = document.querySelector(".revealText3");
    this.text = document.querySelector(".revealText3__text");
    this.strText = this.text ? this.text.textContent : "";
    this.textSplit = this.strText.split("");
    this.char = 0;
    this.timer = null;
    this.isAnimating = false; // Flag to check if animation is running
  }

  init() {
    if (!this.text) return;

    this.text.textContent = "";

    this.textSplit.forEach((letter) => {
      if (letter === " ") {
        this.text.innerHTML += `<span class="space"></span>`;
      } else {
        this.text.innerHTML += `<span>${letter}</span>`;
      }
    });

    this.textWrapper.addEventListener("mouseover", () => {
      if (!this.isAnimating) {
        // Check if animation is already running
        this.startAnimation();
      }
    });
  }

  startAnimation() {
    this.isAnimating = true; // Set flag to true when animation starts
    this.timer = setInterval(() => this.onTick(), 100);
  }

  onTick() {
    if (this.char < this.textSplit.length) {
      const span = this.text.querySelectorAll("span")[this.char];
      if (span) {
        span.classList.add("fade");
        this.char++;
      }
    } else {
      this.complete();
    }
  }

  complete() {
    clearInterval(this.timer);
    this.timer = null;
    this.isAnimating = false; // Reset flag when animation completes
  }

  resetAfterAnimation() {
    // Reset animation to the initial state
    this.char = 0;
    this.text.querySelectorAll("span").forEach((span) => {
      console.log(span);
      span.classList.remove("fade");
    });
  }
}
