import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-3.html?raw";
import "./social-menu-3.scss";

class SocialMenu3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-3", SocialMenu3);
