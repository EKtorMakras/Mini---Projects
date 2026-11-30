import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-4.html?raw";
import "./slide-in-caption-4.scss";

class SlideInCaption4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-4", SlideInCaption4);
