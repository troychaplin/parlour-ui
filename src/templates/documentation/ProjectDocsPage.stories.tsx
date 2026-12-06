import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { Article } from '../../components/Article/Article';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { MultiParagraph } from '../../data/SampleContent';
import { CodeDataPhp } from '../../data/CodeData';
import { projectNav, SimpleNav, SiteFrame, ProjectSidebarTop } from './shared';

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// A page inside a multi-page project, whose own sidebar replaces the site's
export const ProjectDocsPage: Story = {
    render: () => (
        <SiteFrame
            sidebarTop={<ProjectSidebarTop />}
            nav={
                <SimpleNav
                    chapters={projectNav}
                    current="#api-overview"
                    label="Block Accessibility Checks docs"
                />
            }
            breadcrumb={[
                { href: '#wordpress', label: 'WordPress' },
                { href: '#block-accessibility-checks', label: 'Block Accessibility Checks' },
                { label: 'API overview' },
            ]}
            hasToc
            prev={{ href: '#settings', label: 'Settings' }}
            next={{ href: '#registering-checks', label: 'Registering checks' }}
        >
            <HeroHeader
                prefix="Validation API"
                title="API overview"
                description="How checks are registered, run and reported, and where your own code hooks in."
            />
            <Article isConstrained>
                <MultiParagraph count={1} />
                <h2 id="concepts">Concepts</h2>
                <MultiParagraph count={2} />
                <h2 id="lifecycle">Lifecycle</h2>
                <MultiParagraph count={1} />
                <CodeBlock code={CodeDataPhp} color="light" borderRadius="md" />
                <h2 id="next-steps">Next steps</h2>
                <MultiParagraph count={1} />
            </Article>
        </SiteFrame>
    ),
};
