import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./neon-btn-3.html?raw";
import "./neon-btn-3.scss";

class NeonBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("neon-btn-3", NeonBtn3);
