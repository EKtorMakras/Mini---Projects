import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./profile-card-2.html?raw";
import "./profile-card-2.scss";

class ProfileCard2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("profile-card-2", ProfileCard2);
