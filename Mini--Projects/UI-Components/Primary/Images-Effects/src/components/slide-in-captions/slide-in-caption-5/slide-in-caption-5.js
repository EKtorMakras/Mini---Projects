import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-5.html?raw";
import "./slide-in-caption-5.scss";

class SlideInCaption5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-5", SlideInCaption5);
