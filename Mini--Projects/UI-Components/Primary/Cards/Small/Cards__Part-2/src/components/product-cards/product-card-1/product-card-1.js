import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./product-card-1.html?raw";
import "./product-card-1.scss";

class ProductCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("product-card-1", ProductCard1);
