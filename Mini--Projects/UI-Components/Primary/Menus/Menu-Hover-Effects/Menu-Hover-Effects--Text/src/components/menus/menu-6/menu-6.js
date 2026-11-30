import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-6.html?raw";
import "./menu-6.scss";

class Menu6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-6", Menu6);
