import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-5.html?raw";
import "./menu-5.scss";

class Menu5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-5", Menu5);
