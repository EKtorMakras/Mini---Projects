import { BaseButton, defineButton } from "../base/base-button.js";
import { trackPointer } from "../base/pointer.js";
import markup from "./x-ripple-button.html?raw";
import "./x-ripple-button.scss";

export class XRippleButton extends BaseButton {
  static markup = markup;

  setup(control, signal) {
    trackPointer(control, { event: "pointerdown", xProp: "--x", yProp: "--y", signal });

    control.addEventListener(
      "pointerdown",
      () => {
        control.classList.remove("is-rippling");
        // Force a reflow so a quick second click restarts the animation.
        void control.offsetWidth;
        control.classList.add("is-rippling");
      },
      { signal }
    );

    control.addEventListener(
      "animationend",
      () => {
        control.classList.remove("is-rippling");
      },
      { signal }
    );
  }
}

defineButton("x-ripple-button", XRippleButton);
