import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./glassmorphism-btn-1.html?raw";
import "./glassmorphism-btn-1.scss";

class GlassmorphismBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("glassmorphism-btn-1", GlassmorphismBtn1);
