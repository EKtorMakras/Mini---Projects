// Pure helpers over the topic list from `virtual:topics` (shared by the home page and the topic bar).

export function sortByTitle(list) {
    return [...list].sort((first, second) =>
        first.title.localeCompare(second.title),
    );
}

export function groupByCategory(list) {
    const groups = new Map();
    for (const topic of list) {
        if (!groups.has(topic.category)) groups.set(topic.category, []);
        groups.get(topic.category).push(topic);
    }
    return [...groups.entries()]
        .sort(([first], [second]) => first.localeCompare(second))
        .map(([category, items]) => ({ category, items: sortByTitle(items) }));
}

// The order used by prev/next: categories alphabetically, then titles.
export function orderedTopics(list) {
    return groupByCategory(list).flatMap((group) => group.items);
}

export function matchesQuery(topic, query) {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return true;

    const haystack = [
        topic.title,
        topic.slug,
        topic.category,
        topic.status,
        ...topic.tags,
    ]
        .join(" ")
        .toLowerCase();
    return terms.every((term) => haystack.includes(term));
}

export function findCurrentTopic(list, pathname) {
    const path = decodeURIComponent(pathname).replace(/index\.html$/, "");
    return list.find((topic) => path.endsWith(`/${topic.path}`)) ?? null;
}

// `sameCategory: true` keeps prev/next inside the topic's own category (used by the mini-projects gallery).
export function findNeighbours(list, topic, { sameCategory = false } = {}) {
    const scope = sameCategory
        ? list.filter((item) => item.category === topic.category)
        : list;
    const ordered = orderedTopics(scope);
    const index = ordered.findIndex((item) => item.path === topic.path);
    return {
        previous: index > 0 ? ordered[index - 1] : null,
        next:
            index >= 0 && index < ordered.length - 1
                ? ordered[index + 1]
                : null,
    };
}

// Relative link back to the playground root from a topic page ("topics/arrays/bankist/" → "../../../").
export function rootUrlFrom(topic) {
    const depth = topic.path.split("/").filter(Boolean).length;
    return "../".repeat(depth);
}

const CATEGORY_HUES = [160, 200, 265, 35, 345, 95];

// Stable colour for a string (category or topic slug), so accents stay the same across reloads.
export function hueFor(text) {
    let hash = 0;
    for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return CATEGORY_HUES[hash % CATEGORY_HUES.length];
}
