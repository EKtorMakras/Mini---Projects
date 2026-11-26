import { BaseButton, defineButton } from "../base/base-button.js";
import markup from "./x-glitch-button.html?raw";
import "./x-glitch-button.scss";

export class XGlitchButton extends BaseButton {
  static markup = markup;

  setup(control) {
    // The glitch layers are pseudo-elements, so CSS reads the text from an attribute.
    control.dataset.text = control.textContent.trim();
  }
}

defineButton("x-glitch-button", XGlitchButton);
