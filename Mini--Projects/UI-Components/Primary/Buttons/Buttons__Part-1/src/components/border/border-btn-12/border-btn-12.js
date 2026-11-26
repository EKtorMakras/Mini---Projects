import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-12.html?raw";
import "./border-btn-12.scss";

class BorderBtn12 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-12", BorderBtn12);
