import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./generic-btn-3.html?raw";
import "./generic-btn-3.scss";

class GenericBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("generic-btn-3", GenericBtn3);
