import { getDomElement } from "../../utils.js";

export function setupThemeToggle(baseClass) {
    const btnSelector = `.${baseClass}__btn`;
    const darkModeClass = `${baseClass}--dark-mode`;

    const btn = getDomElement(btnSelector);

    if (btn) {
        btn.addEventListener("click", () => {
            btn.classList.toggle(darkModeClass);
        });
    } else {
        console.warn(`Toggle switch with base class "${baseClass}" not found.`);
    }
}
