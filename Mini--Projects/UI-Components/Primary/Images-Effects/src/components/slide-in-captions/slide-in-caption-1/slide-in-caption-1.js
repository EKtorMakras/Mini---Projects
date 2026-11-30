import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./slide-in-caption-1.html?raw";
import "./slide-in-caption-1.scss";

class SlideInCaption1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("slide-in-caption-1", SlideInCaption1);
