import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-6.html?raw";
import "./slide-in-caption-6.scss";

class SlideInCaption6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-6", SlideInCaption6);
