import "./base-component.scss";

export class BaseComponent extends HTMLElement {
  #markup;
  #initialized = false;

  constructor(markup) {
    super();
    this.#markup = markup;
  }

  connectedCallback() {
    if (this.#initialized) {
      return;
    }

    this.#initialized = true;
    this.toggleAttribute("data-base-component", true);
    this.innerHTML = this.#markup;
    this.setup?.();
  }
}

export function defineComponent(tagName, ElementClass) {
  customElements.define(tagName, ElementClass);
}
