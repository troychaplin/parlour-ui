// The theme's own settings. The theme's theme.json is component2block's theme-parlour.json (the
// design tokens, presets, fonts and global styles) with this file merged on top.
export const themeConfig = {
    slug: 'parlour',
    name: 'troychaplin',
    version: '0.1.0',
    description: 'A block theme generated from Parlour UI components.',
    requiresAtLeast: '6.9',

    // Template part areas. Every part in wordpress/theme/parts/ needs an entry.
    templateParts: [
        { name: 'header', title: 'Header', area: 'header' },
        { name: 'footer', title: 'Footer', area: 'footer' },
    ],

    // Theme overrides, merged over theme-parlour.json. Objects merge key by key; anything else,
    // preset arrays such as the palette included, replaces Parlour's value.
    themeJson: {
        settings: {
            // Turn off WordPress's own palette and font sizes. While they're on, core's presets
            // win over Parlour's wherever the slugs match (black, white, small, medium, large,
            // x-large), and the editor lists both sets.
            color: { defaultPalette: false },
            typography: { defaultFontSizes: false },
        },
    },
};
