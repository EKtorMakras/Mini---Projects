// <pg-topic-bar>: floating navigation injected into every topic page by the `topic-bar` Vite plugin.
// A small pill (topics · prev · title · next · home) plus a Ctrl+K search palette.
// Lives in Shadow DOM, so topic styles never reach it and its styles never reach the topic.
import topics from "virtual:topics";
import { PLAYGROUND } from "../config.js";
import { ICONS } from "./icons.js";
import { getTheme } from "./theme.js";
import {
    hueFor,
    findCurrentTopic,
    findNeighbours,
    groupByCategory,
    matchesQuery,
    rootUrlFrom,
} from "./topics-utils.js";

const TAG_NAME = "pg-topic-bar";
const SEARCH_SHORTCUT_KEY = "k";

const STYLES = `
:host {
    all: initial;
    --bg: #fafafa;
    --surface: #ffffff;
    --text: #27272a;
    --muted: #71717a;
    --border: #d4d4d8;
    --hover: #f4f4f5;
    --accent: #059669;
    --accent-soft: #d1fae5;
    --shadow: 0 10px 30px -8px rgb(0 0 0 / 0.25);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.4;
    color: var(--text);
}
:host([data-theme="dark"]) {
    --bg: #18181b;
    --surface: #27272a;
    --text: #f4f4f5;
    --muted: #a1a1aa;
    --border: #3f3f46;
    --hover: #3f3f46;
    --accent: #34d399;
    --accent-soft: rgb(52 211 153 / 0.15);
    --shadow: 0 10px 30px -8px rgb(0 0 0 / 0.7);
}
* { box-sizing: border-box; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; }
svg { display: block; flex-shrink: 0; }

.pill {
    position: fixed;
    /* --pg-dock-offset is set by the JS console panel when docked, so the pill stays centred in the page area */
    left: calc((100vw - var(--pg-dock-offset, 0px)) / 2);
    bottom: 16px;
    z-index: 2147483000;
    display: flex;
    align-items: center;
    gap: 2px;
    max-width: calc(100vw - 24px);
    padding: 4px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: color-mix(in oklab, var(--bg) 88%, transparent);
    backdrop-filter: blur(10px);
    box-shadow: var(--shadow);
    transform: translateX(-50%);
    opacity: 0.85;
    transition: opacity 0.15s ease;
}
.pill:hover, .pill:focus-within { opacity: 1; }
.pill__btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 10px;
    border-radius: 999px;
    font-size: 16px;
}
.pill__btn:hover { background: var(--hover); }
.pill__btn[aria-disabled="true"] { opacity: 0.3; pointer-events: none; }
.pill__btn span { font-size: 13px; font-weight: 600; }
.pill__title {
    max-width: 240px;
    padding: 0 6px;
    overflow: hidden;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
}
.pill__sep { width: 1px; height: 18px; margin: 0 2px; background: var(--border); }
kbd {
    padding: 1px 5px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font-family: inherit;
    font-size: 11px;
    line-height: 1.4;
    color: var(--muted);
}

.overlay {
    position: fixed;
    inset: 0;
    z-index: 2147483001;
    display: grid;
    justify-items: center;
    align-items: start;
    padding: 12vh 16px 16px;
    background: rgb(0 0 0 / 0.35);
    backdrop-filter: blur(2px);
}
.overlay[hidden] { display: none; }
.palette {
    display: flex;
    flex-direction: column;
    width: min(560px, 100%);
    max-height: 70vh;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: var(--shadow);
    overflow: hidden;
}
.palette__search {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid var(--border);
    color: var(--muted);
    font-size: 18px;
}
.palette__search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--text);
    font-family: inherit;
    font-size: 15px;
}
.palette__list { flex: 1; overflow-y: auto; padding: 6px; }
.palette__group {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 10px 4px;
    color: var(--muted);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}
.palette__dot { width: 8px; height: 8px; border-radius: 50%; background: hsl(var(--hue) 70% 50%); }
.palette__item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 8px;
}
.palette__item.is-active { background: var(--hover); }
.palette__item.is-current { color: var(--accent); font-weight: 600; }
.palette__item small { margin-left: auto; color: var(--muted); font-size: 11px; }
.palette__empty { padding: 24px; color: var(--muted); text-align: center; }
.palette__footer {
    display: flex;
    gap: 14px;
    padding: 8px 14px;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-size: 12px;
}
`;

function escapeHtml(text) {
    return String(text).replace(
        /[&<>"']/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char],
    );
}

class TopicBar extends HTMLElement {
    #current = null;
    #rootUrl = "./";
    #results = [];
    #activeIndex = 0;

    connectedCallback() {
        this.#current = findCurrentTopic(topics, location.pathname);
        if (!this.#current) return;

        this.#rootUrl = rootUrlFrom(this.#current);
        this.dataset.theme = getTheme();
        this.attachShadow({ mode: "open" });
        this.#render();
        this.#bindEvents();
    }

    #topicUrl(topic) {
        return this.#rootUrl + topic.path;
    }

    #navLink(topic, iconName, label) {
        if (!topic)
            return `<span class="pill__btn" aria-disabled="true">${ICONS[iconName]}</span>`;
        return `<a class="pill__btn" href="${this.#topicUrl(topic)}" title="${escapeHtml(label)}: ${escapeHtml(topic.title)}">${ICONS[iconName]}</a>`;
    }

    #render() {
        const { previous, next } = findNeighbours(topics, this.#current, {
            sameCategory: Boolean(PLAYGROUND.sameCategoryNeighbours),
        });

        this.shadowRoot.innerHTML = `
            <style>${STYLES}</style>
            <nav class="pill" aria-label="Topic navigation">
                <button class="pill__btn" type="button" data-action="open" title="All topics (Ctrl K)">
                    ${ICONS.menu}<span>Topics</span>
                </button>
                <span class="pill__sep"></span>
                ${this.#navLink(previous, "chevronLeft", "Previous")}
                <span class="pill__title">${escapeHtml(this.#current.title)}</span>
                ${this.#navLink(next, "chevronRight", "Next")}
                <span class="pill__sep"></span>
                <a class="pill__btn" href="${this.#rootUrl}" title="Playground home">${ICONS.home}</a>
            </nav>
            <div class="overlay" hidden>
                <div class="palette" role="dialog" aria-modal="true" aria-label="Search topics">
                    <label class="palette__search">
                        ${ICONS.search}
                        <input type="search" placeholder="Search ${topics.length} topics…" autocomplete="off" />
                        <kbd>Esc</kbd>
                    </label>
                    <div class="palette__list"></div>
                    <div class="palette__footer"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>
                </div>
            </div>
        `;
    }

    get #overlay() {
        return this.shadowRoot.querySelector(".overlay");
    }

    get #input() {
        return this.shadowRoot.querySelector("input");
    }

    #bindEvents() {
        this.shadowRoot
            .querySelector('[data-action="open"]')
            .addEventListener("click", () => this.#open());
        this.#overlay.addEventListener("click", (event) => {
            if (event.target === this.#overlay) this.#close();
        });
        this.#input.addEventListener("input", () => this.#renderResults());
        this.#input.addEventListener("keydown", (event) =>
            this.#onPaletteKeydown(event),
        );
        window.addEventListener("keydown", (event) =>
            this.#onGlobalKeydown(event),
        );
        // Keep the bar in sync when the theme changes in another tab (e.g. on the home page).
        window.addEventListener("storage", () => {
            this.dataset.theme = getTheme();
        });
    }

    #onGlobalKeydown(event) {
        const isShortcut =
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === SEARCH_SHORTCUT_KEY;
        if (!isShortcut) return;
        event.preventDefault();
        this.#open();
    }

    #onPaletteKeydown(event) {
        const moves = { ArrowDown: 1, ArrowUp: -1 };
        if (event.key in moves) {
            event.preventDefault();
            this.#setActive(this.#activeIndex + moves[event.key]);
            return;
        }
        if (event.key === "Escape") {
            this.#close();
            return;
        }
        if (event.key === "Enter" && this.#results[this.#activeIndex]) {
            location.href = this.#topicUrl(this.#results[this.#activeIndex]);
        }
    }

    #open() {
        this.#overlay.hidden = false;
        this.#input.value = "";
        this.#renderResults();
        this.#input.focus();
    }

    #close() {
        this.#overlay.hidden = true;
    }

    #setActive(index) {
        if (this.#results.length === 0) return;
        this.#activeIndex =
            (index + this.#results.length) % this.#results.length;
        const items = this.shadowRoot.querySelectorAll(".palette__item");
        items.forEach((item, itemIndex) =>
            item.classList.toggle("is-active", itemIndex === this.#activeIndex),
        );
        items[this.#activeIndex]?.scrollIntoView({ block: "nearest" });
    }

    #renderResults() {
        const groups = groupByCategory(
            topics.filter((topic) => matchesQuery(topic, this.#input.value)),
        );
        this.#results = groups.flatMap((group) => group.items);
        const currentIndex = this.#results.findIndex(
            (topic) => topic.path === this.#current.path,
        );
        this.#activeIndex = this.#input.value ? 0 : Math.max(currentIndex, 0);

        const list = this.shadowRoot.querySelector(".palette__list");
        if (this.#results.length === 0) {
            list.innerHTML = `<p class="palette__empty">No topic matches “${escapeHtml(this.#input.value)}”.</p>`;
            return;
        }

        let index = 0;
        list.innerHTML = groups
            .map(
                (group) => `
                <div class="palette__group"><span class="palette__dot" style="--hue: ${hueFor(group.category)}"></span>${escapeHtml(group.category)}</div>
                ${group.items
                    .map((topic) => {
                        const classes = ["palette__item"];
                        if (index === this.#activeIndex)
                            classes.push("is-active");
                        if (topic.path === this.#current.path)
                            classes.push("is-current");
                        index += 1;
                        const tags = topic.tags.length
                            ? `<small>${escapeHtml(topic.tags.join(" · "))}</small>`
                            : "";
                        return `<a class="${classes.join(" ")}" href="${this.#topicUrl(topic)}">${escapeHtml(topic.title)}${tags}</a>`;
                    })
                    .join("")}`,
            )
            .join("");
        this.shadowRoot
            .querySelector(".palette__item.is-active")
            ?.scrollIntoView({ block: "nearest" });
    }
}

if (!customElements.get(TAG_NAME)) customElements.define(TAG_NAME, TopicBar);
document.body.append(document.createElement(TAG_NAME));
