export interface DocsNavSampleChapter {
    prefix: string;
    title: string;
    progress: string;
    progressLabel: string;
    isOpen?: boolean;
    isCurrent?: boolean;
    items: { title: string; href: string; status: 'read' | 'current' | 'unread' }[];
}

export const DocsNavData: DocsNavSampleChapter[] = [
    {
        prefix: '00',
        title: 'Start here',
        progress: '4/4',
        progressLabel: '4 of 4 read',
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
        progress: '2/11',
        progressLabel: '2 of 11 read',
        isOpen: true,
        isCurrent: true,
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
        progress: '0/4',
        progressLabel: '0 of 4 read',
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
        progress: '0/3',
        progressLabel: '0 of 3 read',
        items: [
            { title: 'Filters', href: '#filters', status: 'unread' },
            { title: 'Actions', href: '#actions', status: 'unread' },
            { title: 'Registering a variation', href: '#variations', status: 'unread' },
        ],
    },
    {
        prefix: '04',
        title: 'Upgrading',
        progress: '0/2',
        progressLabel: '0 of 2 read',
        items: [
            { title: 'From 2.3', href: '#from-2-3', status: 'unread' },
            { title: 'From 1.x', href: '#from-1-x', status: 'unread' },
        ],
    },
];
