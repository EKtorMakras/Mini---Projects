import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./loading-bar-1.html?raw";
import "./loading-bar-1.scss";

class LoadingBar1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    // The whole demo card starts the animation, as before the migration.
    const hoverArea = this.closest(".loadingBar1") ?? this;
    const counter = this.querySelector(".loadingBar1__loader-counter");
    const lineFront = this.querySelector(".loadingBar1__loader-line--front");

    let animationFinished = true;

    function animate() {
      animationFinished = false;
      let idx = 21;

      updateNum();

      function updateNum() {
        counter.innerText = `${idx}%`;
        lineFront.style.width = `${idx}%`;
        idx++;

        if (idx < 101) {
          setTimeout(updateNum, 25);
        }

        if (idx === 100) {
          animationFinished = true;
        }
      }
    }

    hoverArea.addEventListener("mouseover", () => {
      if (animationFinished) {
        animate();
      }
    });
  }
}

defineComponent("loading-bar-1", LoadingBar1);
