import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./generic-btn-1.html?raw";
import "./generic-btn-1.scss";

class GenericBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("generic-btn-1", GenericBtn1);
