import "./base-component.scss";

/**
 * Light-DOM custom element for one demo.
 * - On connection it inserts its HTML and calls the optional setup().
 * - Children written inside the tag (<example-1>Label</example-1>) move into any [data-label]
 *   element of the markup, so one demo can be reused with different text.
 */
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

    const label = [...this.childNodes];

    this.innerHTML = this.#markup;

    this.querySelectorAll("[data-label]").forEach((target) => {
      target.append(...label.map((node) => node.cloneNode(true)));
    });

    this.setup?.();
  }
}

export function defineComponent(tagName, ElementClass) {
  customElements.define(tagName, ElementClass);
}
