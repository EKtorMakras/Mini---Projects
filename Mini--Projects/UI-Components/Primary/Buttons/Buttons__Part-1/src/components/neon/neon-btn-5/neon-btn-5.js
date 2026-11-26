import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./neon-btn-5.html?raw";
import "./neon-btn-5.scss";

class NeonBtn5 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("neon-btn-5", NeonBtn5);
