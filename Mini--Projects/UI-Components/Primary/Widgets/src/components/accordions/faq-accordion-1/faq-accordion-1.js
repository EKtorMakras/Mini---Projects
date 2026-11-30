import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { uniqueId } from "../../base/unique-id.js";
import markup from "./faq-accordion-1.html?raw";
import "./faq-accordion-1.scss";

/**
 * FAQ accordion, based on Accordions/FAQ-Section-1.
 * - Each child `<p data-question="...">answer</p>` becomes one question.
 * - `single`: opening a question closes the others.
 */
class FaqAccordion1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const list = this.querySelector(".faqAccordion1__list");
    const answers = [...list.querySelectorAll("[data-question]")];
    const buttons = answers.map((answer) => this.#createQuestion(answer));

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const willOpen = button.getAttribute("aria-expanded") === "false";

        if (willOpen && this.hasAttribute("single")) {
          buttons.forEach((other) => this.#setOpen(other, false));
        }

        this.#setOpen(button, willOpen);
      });
    });
  }

  #createQuestion(answer) {
    const article = document.createElement("article");
    const button = document.createElement("button");
    const answerId = uniqueId("faq-answer");

    article.className = "faqAccordion1__question";
    button.type = "button";
    button.className = "faqAccordion1__btn";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", answerId);
    button.innerHTML = `<span class="faqAccordion1__title"></span><span class="faqAccordion1__icon" aria-hidden="true"></span>`;
    button.querySelector(".faqAccordion1__title").textContent = answer.dataset.question;

    answer.id = answerId;
    answer.classList.add("faqAccordion1__text");
    answer.hidden = true;

    answer.replaceWith(article);
    article.append(button, answer);
    return button;
  }

  #setOpen(button, isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));
    this.querySelector(`#${button.getAttribute("aria-controls")}`).hidden = !isOpen;
  }
}

defineComponent("faq-accordion-1", FaqAccordion1);
