import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./neon-btn-2.html?raw";
import "./neon-btn-2.scss";

class NeonBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("neon-btn-2", NeonBtn2);
