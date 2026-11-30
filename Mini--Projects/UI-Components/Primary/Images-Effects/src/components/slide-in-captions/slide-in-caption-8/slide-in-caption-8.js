import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-8.html?raw";
import "./slide-in-caption-8.scss";

class SlideInCaption8 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-8", SlideInCaption8);
