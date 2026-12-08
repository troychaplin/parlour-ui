// Theme identity and the template part areas merged into theme.json
export const themeConfig = {
    slug: 'parlour',
    name: 'Parlour',
    version: '0.1.0',
    description: 'A block theme generated from Parlour UI components.',
    requiresAtLeast: '6.9',
    templateParts: [
        { name: 'header', title: 'Header', area: 'header' },
        { name: 'footer', title: 'Footer', area: 'footer' },
    ],
};
