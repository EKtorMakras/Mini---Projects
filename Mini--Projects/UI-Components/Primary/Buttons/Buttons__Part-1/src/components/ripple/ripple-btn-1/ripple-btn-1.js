import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./ripple-btn-1.html?raw";
import "./ripple-btn-1.scss";

class RippleBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("ripple-btn-1", RippleBtn1);
