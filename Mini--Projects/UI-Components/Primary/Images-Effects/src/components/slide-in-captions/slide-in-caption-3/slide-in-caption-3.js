import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-3.html?raw";
import "./slide-in-caption-3.scss";

class SlideInCaption3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-3", SlideInCaption3);
