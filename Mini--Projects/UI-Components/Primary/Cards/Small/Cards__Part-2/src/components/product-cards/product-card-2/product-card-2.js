import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./product-card-2.html?raw";
import "./product-card-2.scss";

class ProductCard2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("product-card-2", ProductCard2);
