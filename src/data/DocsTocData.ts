import type { DocsTocItem } from '../components/DocsToc/DocsToc';

// The headings of the sample pull-quote article in the DocsLayout stories and the Documentation
// template. Each href matches a heading's id.
export const DocsTocData: DocsTocItem[] = [
    { href: '#add', label: 'Add a pull-quote' },
    { href: '#style', label: 'Style it from theme.json' },
    { href: '#colours', label: 'Colours', level: 3 },
    { href: '#spacing', label: 'Spacing', level: 3 },
    { href: '#align', label: 'Alignment' },
];
