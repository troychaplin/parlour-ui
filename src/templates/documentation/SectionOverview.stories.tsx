import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { GridGroup } from '../../components/GridGroup/GridGroup';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { MultiParagraph } from '../../data/SampleContent';
import { ProjectData } from '../../data/ProjectData';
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

const wordpressProjects = ProjectData.filter((project) => project.type === 'WordPress Plugin');
const betaProjects = ProjectData.filter((project) => project.type !== 'WordPress Plugin').slice(
    0,
    1,
);

// A section's overview: every project in it as a card, grouped by status
export const SectionOverview: Story = {
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#wordpress" label="Site" />}
            breadcrumb={[{ label: 'WordPress' }]}
            prev={{ href: '#skills', label: 'Skills' }}
            next={{ href: '#block-accessibility-checks', label: 'Block Accessibility Checks' }}
        >
            <HeroHeader
                prefix="02 · WordPress"
                title="WordPress"
                titleAccent="plugins and blocks."
            />
            <MultiParagraph count={1} />
            <SectionHeader
                headingId="released"
                prefix={`Released · ${wordpressProjects.length}`}
                title="Shipped and maintained."
            />
            <GridGroup columns={2} gap="medium">
                {wordpressProjects.map(({ id, ...card }) => (
                    <ProjectCard key={id} {...card} />
                ))}
            </GridGroup>
            <SectionHeader
                headingId="beta"
                prefix={`Beta · ${betaProjects.length}`}
                title="Usable, still changing."
            />
            <GridGroup columns={2} gap="medium">
                {betaProjects.map(({ id, ...card }) => (
                    <ProjectCard key={id} {...card} />
                ))}
            </GridGroup>
        </SiteFrame>
    ),
};
