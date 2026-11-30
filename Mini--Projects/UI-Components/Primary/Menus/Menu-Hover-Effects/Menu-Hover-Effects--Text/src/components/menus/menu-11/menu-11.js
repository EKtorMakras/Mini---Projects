import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-11.html?raw";
import "./menu-11.scss";

class Menu11 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-11", Menu11);
