import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./theme-toggle-btn-2.html?raw";
import "./theme-toggle-btn-2.scss";

class ThemeToggleBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("theme-toggle-btn-2", ThemeToggleBtn2);
