import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./wavy-text-1.html?raw";
import "./wavy-text-1.scss";

class WavyText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("wavy-text-1", WavyText1);
