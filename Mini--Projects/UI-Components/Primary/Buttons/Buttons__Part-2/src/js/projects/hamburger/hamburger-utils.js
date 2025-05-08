import { getDomElement } from "../../utils.js";

export function setupHamburgerButton(selector) {
    const btn = getDomElement(selector);
    let isExpanded = false;

    if (btn) {
        btn.addEventListener("click", () => {
            isExpanded = !isExpanded;
            btn.setAttribute("aria-expanded", isExpanded);
        });
    } else {
        console.warn(`Button with selector ${selector} not found.`);
    }
}
