import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { Article } from '../../components/Article/Article';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { Figure } from '../../components/Figure/Figure';
import { MultiParagraph, UnorderedList } from '../../data/SampleContent';
import { CodeDataPhp } from '../../data/CodeData';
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

// A project documented on one page: intro, meta row, image, article and an automatic Toc
export const SinglePageProject: Story = {
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#block-finder" label="Site" />}
            breadcrumb={[{ href: '#wordpress', label: 'WordPress' }, { label: 'Block Finder' }]}
            hasToc
            prev={{ href: '#block-accessibility-checks', label: 'Block Accessibility Checks' }}
            next={{ href: '#comma-sense', label: 'Comma Sense — Sync CSV to Table' }}
        >
            <HeroHeader
                prefix="WordPress Plugin"
                title="Block Finder"
                description="A dashboard widget that searches your entire site for any core or custom block."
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
                <h2 id="what-it-does">What it does</h2>
                <MultiParagraph count={2} />
                <h2 id="installation">Installation</h2>
                <UnorderedList />
                <h2 id="using-it">Using it</h2>
                <MultiParagraph count={2} />
                <h3 id="filters">Filters</h3>
                <CodeBlock code={CodeDataPhp} color="light" borderRadius="md" />
            </Article>
        </SiteFrame>
    ),
};
