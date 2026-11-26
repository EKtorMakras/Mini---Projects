import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./shaking-button-1.html?raw";
import "./shaking-button-1.scss";

class ShakingButton1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("shaking-button-1", ShakingButton1);
