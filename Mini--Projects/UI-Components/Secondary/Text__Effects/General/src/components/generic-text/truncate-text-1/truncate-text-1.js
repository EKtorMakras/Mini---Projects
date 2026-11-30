import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./truncate-text-1.html?raw";
import "./truncate-text-1.scss";

class TruncateText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("truncate-text-1", TruncateText1);
