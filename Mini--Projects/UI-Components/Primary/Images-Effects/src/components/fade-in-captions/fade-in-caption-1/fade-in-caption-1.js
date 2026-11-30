import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./fade-in-caption-1.html?raw";
import "./fade-in-caption-1.scss";

class FadeInCaption1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("fade-in-caption-1", FadeInCaption1);
