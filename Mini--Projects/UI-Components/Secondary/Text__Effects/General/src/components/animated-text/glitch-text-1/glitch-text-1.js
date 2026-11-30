import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./glitch-text-1.html?raw";
import "./glitch-text-1.scss";

class GlitchText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("glitch-text-1", GlitchText1);
