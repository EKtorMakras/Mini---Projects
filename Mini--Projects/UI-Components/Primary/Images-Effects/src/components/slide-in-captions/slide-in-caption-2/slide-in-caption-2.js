import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-2.html?raw";
import "./slide-in-caption-2.scss";

class SlideInCaption2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-2", SlideInCaption2);
