import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-7.html?raw";
import "./slide-in-caption-7.scss";

class SlideInCaption7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-7", SlideInCaption7);
