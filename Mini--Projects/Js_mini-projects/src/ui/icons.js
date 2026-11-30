// Inline SVG icons (lucide shapes) so the UI needs no icon dependency.

function icon(paths) {
    return `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export const ICONS = {
    menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    chevronLeft: icon('<path d="m15 18-6-6 6-6"/>'),
    chevronRight: icon('<path d="m9 18 6-6-6-6"/>'),
    home: icon('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>'),
    sun: icon(
        '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    ),
    moon: icon('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>'),
    arrowUpRight: icon('<path d="M7 17 17 7M8 7h9v9"/>'),
};
