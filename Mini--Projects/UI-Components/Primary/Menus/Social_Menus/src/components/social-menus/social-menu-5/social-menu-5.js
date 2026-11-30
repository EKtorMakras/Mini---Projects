import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-5.html?raw";
import "./social-menu-5.scss";

class SocialMenu5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-5", SocialMenu5);
