import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./wavy-btn-1.html?raw";
import "./wavy-btn-1.scss";

class WavyBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("wavy-btn-1", WavyBtn1);
