import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./arrow-btn-1.html?raw";
import "./arrow-btn-1.scss";

class ArrowBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("arrow-btn-1", ArrowBtn1);
