import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { Article } from '../../components/Article/Article';
import { Figure } from '../../components/Figure/Figure';
import { BlockFinderDocs } from '../../data/BlockFinderDocs';
import { siteNav, SimpleNav, SiteFrame, ProjectSummary } from './shared';

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// The site's Block Finder docs: a long reference page rendered from markdown, so every heading,
// paragraph, list, code block and table sits inside one Article. Use it to judge prose spacing.
export const BlockFinderDocsPage: Story = {
    name: 'Block Finder Docs',
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#block-finder" label="Site" />}
            // breadcrumb={[{ href: '#wordpress', label: 'WordPress' }, { label: 'Block Finder' }]}
            // hasToc
            prev={{ href: '#block-accessibility-checks', label: 'Block Accessibility Checks' }}
            next={{ href: '#comma-sense', label: 'Comma Sense — Sync CSV to Table' }}
        >
            <HeroHeader
                prefix="WordPress Plugin"
                title="Block Finder"
                description="Block Finder adds a dashboard widget that searches your entire site for any core or custom block."
                meta={<ProjectSummary />}
            />
            <Figure align="none" size="full" maxWidth="alignwide">
                <img
                    alt="The Block Finder dashboard widget with a search for the Paragraph block"
                    height="600"
                    src="https://picsum.photos/id/180/1200/600"
                    width="1200"
                />
            </Figure>
            <Article isConstrained>
                <BlockFinderDocs />
            </Article>
        </SiteFrame>
    ),
};
