// Home page: every topic as a card, grouped by category, with search, category filter and theme toggle.
import topics from "virtual:topics";
import { PLAYGROUND } from "./config.js";
import { ICONS } from "./ui/icons.js";
import { getTheme, THEMES, toggleTheme } from "./ui/theme.js";
import { hueFor, groupByCategory, matchesQuery } from "./ui/topics-utils.js";
import "./index.css";

const SEARCH_SHORTCUT_KEY = "k";
const ALL_CATEGORIES = "";

const app = document.querySelector("#app");
const search = document.querySelector("#search");
const count = document.querySelector("#count");
const filters = document.querySelector("#filters");
const themeToggle = document.querySelector("#theme-toggle");

const state = { query: "", category: ALL_CATEGORIES };

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function renderThemeIcon() {
    themeToggle.innerHTML = getTheme() === THEMES.dark ? ICONS.sun : ICONS.moon;
}

// Filters use top-level categories only ("API Projects / Weather Apps" → "API Projects").
function topLevelCategory(category) {
    return category.split(" / ")[0];
}

function isInCategory(topic, category) {
    return (
        category === ALL_CATEGORIES ||
        topLevelCategory(topic.category) === category
    );
}

function renderFilters() {
    const categories = [
        ...new Set(
            groupByCategory(topics).map((group) =>
                topLevelCategory(group.category),
            ),
        ),
    ];
    filters.replaceChildren();
    if (categories.length < 2) return;

    for (const category of [ALL_CATEGORIES, ...categories]) {
        const chip = createElement("button", "chip", category || "All");
        chip.type = "button";
        chip.setAttribute("aria-pressed", String(state.category === category));
        if (category) chip.style.setProperty("--hue", hueFor(category));
        chip.addEventListener("click", () => {
            state.category = category;
            renderFilters();
            renderTopics();
        });
        filters.append(chip);
    }
}

function createCard(topic) {
    const card = createElement("a", "card");
    card.href = import.meta.env.BASE_URL + topic.path;
    // Each card gets its own accent so a single-category list still looks varied.
    card.style.setProperty("--hue", hueFor(topic.slug));

    const badge = createElement(
        "span",
        "card__badge",
        topic.title.charAt(0).toUpperCase(),
    );
    const body = createElement("span", "card__body");
    body.append(createElement("span", "card__title", topic.title));

    const chips = [topic.status, ...topic.tags].filter(Boolean);
    if (chips.length) {
        const tags = createElement("span", "card__tags");
        chips.forEach((chip) =>
            tags.append(createElement("span", "tag", chip)),
        );
        body.append(tags);
    }

    const arrow = createElement("span", "card__arrow");
    arrow.innerHTML = ICONS.arrowUpRight;

    card.append(badge, body, arrow);
    return card;
}

function renderTopics() {
    const visible = topics.filter(
        (topic) =>
            matchesQuery(topic, state.query) &&
            isInCategory(topic, state.category),
    );
    count.textContent = `${visible.length} / ${topics.length} topics`;
    app.replaceChildren();

    if (visible.length === 0) {
        app.append(
            createElement("p", "empty", `No topic matches “${state.query}”.`),
        );
        return;
    }

    for (const group of groupByCategory(visible)) {
        const section = createElement("section", "group");
        section.style.setProperty("--hue", hueFor(group.category));

        const heading = createElement("h2", "group__title");
        heading.append(
            createElement("span", "group__dot"),
            group.category,
            createElement("span", "group__count", group.items.length),
        );

        const grid = createElement("div", "grid");
        group.items.forEach((topic) => grid.append(createCard(topic)));

        section.append(heading, grid);
        app.append(section);
    }
}

function init() {
    document.querySelector("#playground-name").textContent = PLAYGROUND.name;
    document.querySelector("#playground-title").textContent =
        PLAYGROUND.title ?? "Playground";
    document.querySelector("#search-icon").innerHTML = ICONS.search;
    document.querySelector("#subtitle").innerHTML =
        PLAYGROUND.subtitle ??
        `${topics.length} experiments, one folder each. Add one with <code>${PLAYGROUND.newTopicHint}</code>.`;

    renderThemeIcon();
    themeToggle.addEventListener("click", () => {
        toggleTheme();
        renderThemeIcon();
    });

    search.addEventListener("input", () => {
        state.query = search.value;
        renderTopics();
    });
    window.addEventListener("keydown", (event) => {
        const isShortcut =
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === SEARCH_SHORTCUT_KEY;
        if (!isShortcut) return;
        event.preventDefault();
        search.focus();
        search.select();
    });
    // Enter opens the first visible topic.
    search.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            search.value = "";
            state.query = "";
            renderTopics();
        }
        if (event.key !== "Enter") return;
        app.querySelector(".card")?.click();
    });

    renderFilters();
    renderTopics();
}

init();
