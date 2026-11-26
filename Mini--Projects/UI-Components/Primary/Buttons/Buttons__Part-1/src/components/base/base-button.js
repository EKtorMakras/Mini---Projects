import "./base-button.scss";

export class BaseButton extends HTMLElement {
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
    this.toggleAttribute("data-base-button", true);

    const label = [...this.childNodes];

    this.innerHTML = this.#markup;
    this.querySelectorAll("[data-label]").forEach((target) => {
      target.append(...label.map((node) => node.cloneNode(true)));
    });

    this.setup?.(this.querySelector("button"));
  }
}

export function defineButton(tagName, ElementClass) {
  customElements.define(tagName, ElementClass);
}
