import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./creative-btn-3.html?raw";
import "./creative-btn-3.scss";

class CreativeBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("creative-btn-3", CreativeBtn3);
