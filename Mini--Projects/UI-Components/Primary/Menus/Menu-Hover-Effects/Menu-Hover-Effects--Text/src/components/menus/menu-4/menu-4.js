import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-4.html?raw";
import "./menu-4.scss";

class Menu4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-4", Menu4);
