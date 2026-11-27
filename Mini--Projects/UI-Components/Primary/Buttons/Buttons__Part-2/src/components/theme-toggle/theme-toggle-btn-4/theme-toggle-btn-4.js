import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./theme-toggle-btn-4.html?raw";
import "./theme-toggle-btn-4.scss";

class ThemeToggleBtn4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("theme-toggle-btn-4", ThemeToggleBtn4);
