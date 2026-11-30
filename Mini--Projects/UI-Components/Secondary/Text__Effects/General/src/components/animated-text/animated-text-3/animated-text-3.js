import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./animated-text-3.html?raw";
import "./animated-text-3.scss";

class AnimatedText3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("animated-text-3", AnimatedText3);
