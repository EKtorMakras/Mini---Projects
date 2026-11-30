import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./fade-in-caption-3.html?raw";
import "./fade-in-caption-3.scss";

class FadeInCaption3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("fade-in-caption-3", FadeInCaption3);
