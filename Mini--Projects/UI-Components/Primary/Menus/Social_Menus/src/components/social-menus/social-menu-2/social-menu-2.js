import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-2.html?raw";
import "./social-menu-2.scss";

class SocialMenu2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-2", SocialMenu2);
