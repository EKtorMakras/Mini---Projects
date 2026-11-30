import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-8.html?raw";
import "./menu-8.scss";

class Menu8 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-8", Menu8);
