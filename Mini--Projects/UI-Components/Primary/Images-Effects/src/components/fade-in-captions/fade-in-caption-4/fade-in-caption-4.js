import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./fade-in-caption-4.html?raw";
import "./fade-in-caption-4.scss";

class FadeInCaption4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("fade-in-caption-4", FadeInCaption4);
