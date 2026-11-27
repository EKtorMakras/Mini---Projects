import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./theme-toggle-btn-3.html?raw";
import "./theme-toggle-btn-3.scss";

class ThemeToggleBtn3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("theme-toggle-btn-3", ThemeToggleBtn3);
