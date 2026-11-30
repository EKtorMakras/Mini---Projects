import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./animated-text-1.html?raw";
import "./animated-text-1.scss";

class AnimatedText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("animated-text-1", AnimatedText1);
