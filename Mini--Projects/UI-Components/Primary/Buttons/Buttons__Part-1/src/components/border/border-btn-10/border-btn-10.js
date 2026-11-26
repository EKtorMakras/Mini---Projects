import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-10.html?raw";
import "./border-btn-10.scss";

class BorderBtn10 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-10", BorderBtn10);
