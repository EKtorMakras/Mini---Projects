import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-2.html?raw";
import "./menu-2.scss";

class Menu2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-2", Menu2);
