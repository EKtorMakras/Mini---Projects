import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-7.html?raw";
import "./menu-7.scss";

class Menu7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-7", Menu7);
