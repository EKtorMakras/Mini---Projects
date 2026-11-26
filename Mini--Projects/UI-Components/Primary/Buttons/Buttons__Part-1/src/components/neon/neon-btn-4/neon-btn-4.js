import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./neon-btn-4.html?raw";
import "./neon-btn-4.scss";

class NeonBtn4 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("neon-btn-4", NeonBtn4);
