import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./fade-in-caption-2.html?raw";
import "./fade-in-caption-2.scss";

class FadeInCaption2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("fade-in-caption-2", FadeInCaption2);
