import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-6-a.html?raw";
import "./menu-6-a.scss";

class Menu6A extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-6-a", Menu6A);
