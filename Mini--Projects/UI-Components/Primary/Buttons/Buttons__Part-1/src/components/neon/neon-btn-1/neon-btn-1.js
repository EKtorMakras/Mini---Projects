import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./neon-btn-1.html?raw";
import "./neon-btn-1.scss";

class NeonBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("neon-btn-1", NeonBtn1);
