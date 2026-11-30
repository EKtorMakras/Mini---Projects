// Light/dark theme shared by the home page and the topic bar (same origin → same stored choice).

const STORAGE_KEY = "playground-theme";
export const THEMES = { light: "light", dark: "dark" };

function readStoredTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

export function getTheme() {
    const stored = readStoredTheme();
    if (stored === THEMES.light || stored === THEMES.dark) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? THEMES.dark
        : THEMES.light;
}

export function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Storage unavailable: the theme still applies for this visit.
    }
}

export function toggleTheme() {
    const next = getTheme() === THEMES.dark ? THEMES.light : THEMES.dark;
    setTheme(next);
    return next;
}
