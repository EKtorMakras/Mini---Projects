import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./glassmorphism-loader-1.html?raw";
import "./glassmorphism-loader-1.scss";

class GlassmorphismLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("glassmorphism-loader-1", GlassmorphismLoader1);
