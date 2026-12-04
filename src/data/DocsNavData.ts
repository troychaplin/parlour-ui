export interface DocsNavSampleChapter {
    prefix: string;
    title: string;
    items: { title: string; href: string; status: 'read' | 'current' | 'unread' }[];
}

export const DocsNavData: DocsNavSampleChapter[] = [
    {
        prefix: '00',
        title: 'Start here',
        items: [
            { title: 'Welcome', href: '#welcome', status: 'read' },
            { title: 'Install', href: '#install', status: 'read' },
            { title: 'Your first block', href: '#first-block', status: 'read' },
            { title: 'How these docs work', href: '#how-docs-work', status: 'read' },
        ],
    },
    {
        prefix: '01',
        title: 'Blocks',
        items: [
            { title: 'Overview', href: '#overview', status: 'read' },
            { title: 'Drop-cap', href: '#drop-cap', status: 'read' },
            { title: 'Pull-quote', href: '#pull-quote', status: 'current' },
            { title: 'Aside', href: '#aside', status: 'unread' },
            { title: 'Marginalia', href: '#marginalia', status: 'unread' },
            { title: 'Footnote', href: '#footnote', status: 'unread' },
        ],
    },
    {
        prefix: '02',
        title: 'Styling with theme.json',
        items: [
            { title: 'Palette', href: '#palette', status: 'unread' },
            { title: 'Typography', href: '#typography', status: 'unread' },
            { title: 'Spacing', href: '#spacing', status: 'unread' },
            { title: 'Style variations', href: '#style-variations', status: 'unread' },
        ],
    },
    {
        prefix: '03',
        title: 'Developer hooks',
        items: [
            { title: 'Filters', href: '#filters', status: 'unread' },
            { title: 'Actions', href: '#actions', status: 'unread' },
            { title: 'Registering a variation', href: '#variations', status: 'unread' },
        ],
    },
    {
        prefix: '04',
        title: 'Upgrading',
        items: [
            { title: 'From 2.3', href: '#from-2-3', status: 'unread' },
            { title: 'From 1.x', href: '#from-1-x', status: 'unread' },
        ],
    },
];
