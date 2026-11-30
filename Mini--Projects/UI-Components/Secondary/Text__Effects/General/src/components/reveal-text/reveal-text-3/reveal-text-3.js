import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./reveal-text-3.html?raw";
import "./reveal-text-3.scss";

const LETTER_INTERVAL = 100;

class RevealText3 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // Hovering the tile fades the letters in one by one, once.
  setup() {
    const tile = this.closest(".revealText3");
    const text = this.querySelector(".revealText3__text");
    const letters = text.textContent.split("");

    let revealed = 0;
    let timer = null;

    text.textContent = "";
    letters.forEach((letter) => {
      const span = document.createElement("span");
      if (letter === " ") span.className = "space";
      else span.textContent = letter;
      text.append(span);
    });

    const spans = text.querySelectorAll("span");

    tile.addEventListener("mouseover", () => {
      if (timer) return;

      timer = setInterval(() => {
        if (revealed < spans.length) {
          spans[revealed].classList.add("fade");
          revealed++;
          return;
        }

        clearInterval(timer);
        timer = null;
      }, LETTER_INTERVAL);
    });
  }
}

defineComponent("reveal-text-3", RevealText3);
