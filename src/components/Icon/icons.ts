// Interface icons, drawn as strokes on a 24×24 grid so they share a line weight. Each is one or
// more path `d` strings. To add one, keep it to strokes (no fills) so it takes the icon's colour.
export const icons = {
    sidebar: {
        title: 'Sidebar',
        paths: [
            'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
            'M9 4v16',
        ],
    },
    menu: {
        title: 'Menu',
        paths: ['M4 6h16M4 12h16M4 18h16'],
    },
    close: {
        title: 'Close',
        paths: ['M6 6l12 12M18 6L6 18'],
    },
    'chevron-down': {
        title: 'Chevron down',
        paths: ['M6 9l6 6 6-6'],
    },
    expand: {
        title: 'Expand',
        paths: ['M7 15l5 5 5-5M7 9l5-5 5 5'],
    },
    collapse: {
        title: 'Collapse',
        paths: ['M7 20l5-5 5 5M7 4l5 5 5-5'],
    },
    search: {
        title: 'Search',
        paths: ['M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z', 'M20 20l-3.5-3.5'],
    },
    'arrow-left': {
        title: 'Arrow left',
        paths: ['M19 12H5M11 18l-6-6 6-6'],
    },
    'arrow-right': {
        title: 'Arrow right',
        paths: ['M5 12h14M13 6l6 6-6 6'],
    },
} as const;

export type IconName = keyof typeof icons;
