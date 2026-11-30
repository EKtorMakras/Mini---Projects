import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-13.html?raw";
import "./menu-13.scss";

class Menu13 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-13", Menu13);
