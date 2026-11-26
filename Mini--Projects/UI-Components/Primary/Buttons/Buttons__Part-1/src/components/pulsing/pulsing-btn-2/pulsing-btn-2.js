import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./pulsing-btn-2.html?raw";
import "./pulsing-btn-2.scss";

class PulsingBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("pulsing-btn-2", PulsingBtn2);
