import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./pulsing-btn-1.html?raw";
import "./pulsing-btn-1.scss";

class PulsingBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("pulsing-btn-1", PulsingBtn1);
