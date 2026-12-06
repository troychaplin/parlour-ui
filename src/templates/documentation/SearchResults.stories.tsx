import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import {
    ContentList,
    ContentListBody,
    ContentListExcerpt,
    ContentListItem,
    ContentListLabel,
    ContentListMeta,
    ContentListTitle,
} from '../../components/ContentList';
import { siteNav, SimpleNav, SiteFrame } from './shared';

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

const searchResults = [
    {
        label: 'WordPress',
        title: 'Block Accessibility Checks',
        excerpt: 'A WordPress plugin that checks the accessibility of blocks.',
    },
    {
        label: 'Block Accessibility Checks',
        title: 'Registering checks',
        excerpt: 'Add your own checks for core and custom blocks.',
    },
    {
        label: 'WordPress',
        title: 'Block Finder',
        excerpt: 'Search your entire site for any core or custom block.',
    },
];

// Search results as a list, labelled by where each page lives
export const SearchResults: Story = {
    render: () => (
        <SiteFrame nav={<SimpleNav chapters={siteNav} label="Site" />}>
            <HeroHeader prefix="Search" title="“blocks”" />
            <p role="status">{searchResults.length} results</p>
            <ContentList>
                {searchResults.map((result) => (
                    <ContentListItem key={result.title}>
                        <ContentListMeta>
                            <ContentListLabel color="muted">{result.label}</ContentListLabel>
                        </ContentListMeta>
                        <ContentListBody>
                            <ContentListTitle level={2} href="#result">
                                {result.title}
                            </ContentListTitle>
                            <ContentListExcerpt>{result.excerpt}</ContentListExcerpt>
                        </ContentListBody>
                    </ContentListItem>
                ))}
            </ContentList>
        </SiteFrame>
    ),
};
