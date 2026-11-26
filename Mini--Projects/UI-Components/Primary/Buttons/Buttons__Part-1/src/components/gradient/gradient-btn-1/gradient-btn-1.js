import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./gradient-btn-1.html?raw";
import "./gradient-btn-1.scss";

class GradientBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("gradient-btn-1", GradientBtn1);
