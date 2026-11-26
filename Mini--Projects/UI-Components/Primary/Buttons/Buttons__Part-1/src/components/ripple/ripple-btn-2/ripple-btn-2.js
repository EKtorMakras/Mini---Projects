import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./ripple-btn-2.html?raw";
import "./ripple-btn-2.scss";

class RippleBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("ripple-btn-2", RippleBtn2);
