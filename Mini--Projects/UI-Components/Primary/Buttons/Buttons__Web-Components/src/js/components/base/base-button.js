const templates = new Map();

function getTemplate(markup) {
  if (!templates.has(markup)) {
    const template = document.createElement("template");

    template.innerHTML = markup;
    templates.set(markup, template);
  }

  return templates.get(markup);
}

// Light DOM on purpose: the real <button> lives in the page, so the global
// resets, typography, focus styles and theme custom properties all apply to it.
//
// A subclass sets `static markup` (its .html?raw import) and may override
// `setup(control, signal)` to add behaviour. Listeners added with `signal`
// are removed automatically when the element leaves the page.
export class BaseButton extends HTMLElement {
  static observedAttributes = ["disabled", "type"];
  static markup = "";

  #control = null;
  #abortController = null;

  get control() {
    return this.#control;
  }

  connectedCallback() {
    if (!this.#control) {
      // The tag name doubles as the BEM block class, so SCSS can nest `&__control`.
      this.classList.add(this.localName);

      const label = [...this.childNodes];

      this.replaceChildren(getTemplate(this.constructor.markup).content.cloneNode(true));
      this.#control = this.querySelector("button");
      this.querySelector("[data-label]").append(...label);
      this.#syncControl();
    }

    this.#abortController = new AbortController();
    this.setup(this.#control, this.#abortController.signal);
  }

  disconnectedCallback() {
    this.#abortController?.abort();
  }

  attributeChangedCallback() {
    this.#syncControl();
  }

  setup(_control, _signal) {}

  #syncControl() {
    if (!this.#control) {
      return;
    }

    this.#control.type = this.getAttribute("type") ?? "button";
    this.#control.disabled = this.hasAttribute("disabled");
  }
}

export function defineButton(tagName, ElementClass) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, ElementClass);
  }
}
