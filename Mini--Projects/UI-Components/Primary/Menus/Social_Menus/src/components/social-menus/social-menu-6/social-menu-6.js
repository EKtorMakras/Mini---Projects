import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-6.html?raw";
import "./social-menu-6.scss";

class SocialMenu6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-6", SocialMenu6);
