import { BaseButton, defineButton } from "../base/base-button.js";
import { trackPointer } from "../base/pointer.js";
import markup from "./x-glass-button.html?raw";
import "./x-glass-button.scss";

export class XGlassButton extends BaseButton {
  static markup = markup;

  setup(control, signal) {
    trackPointer(control, {
      event: "pointermove",
      xProp: "--x-glass-x",
      yProp: "--x-glass-y",
      origin: "center",
      resetOnLeave: true,
      signal,
    });
  }
}

defineButton("x-glass-button", XGlassButton);
