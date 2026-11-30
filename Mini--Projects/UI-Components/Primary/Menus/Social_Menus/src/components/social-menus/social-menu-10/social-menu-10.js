import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-10.html?raw";
import "./social-menu-10.scss";

class SocialMenu10 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-10", SocialMenu10);
