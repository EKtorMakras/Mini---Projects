import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./animated-text-2.html?raw";
import "./animated-text-2.scss";

class AnimatedText2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("animated-text-2", AnimatedText2);
