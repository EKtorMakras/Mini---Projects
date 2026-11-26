import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./gradient-btn-2.html?raw";
import "./gradient-btn-2.scss";

class GradientBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("gradient-btn-2", GradientBtn2);
