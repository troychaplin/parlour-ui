import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { GridGroup } from '../../components/GridGroup/GridGroup';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { MultiParagraph } from '../../data/SampleContent';
import { ProjectData } from '../../data/ProjectData';
import { ExperimentsData } from '../../data/ExperimentsData';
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

// The site's landing page: wide content, no bar, featured projects
export const SiteOverview: Story = {
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#overview" label="Site" />}
            contentWidth="alignwide"
            next={{ href: '#about', label: 'About' }}
        >
            <HeroHeader
                prefix="Start here"
                title="Plugins, packages"
                titleAccent="and experiments."
            />
            <MultiParagraph count={1} />
            <SectionHeader
                headingId="releases"
                prefix="Releases · Open source"
                title="Things I ship."
            />
            <GridGroup columns={2} gap="medium">
                {ProjectData.slice(0, 4).map(({ id, ...card }) => (
                    <ProjectCard key={id} {...card} />
                ))}
            </GridGroup>
            <SectionHeader
                headingId="experiments"
                prefix="Experiments · Open source"
                title="Things I experiment with."
            />
            <GridGroup columns={2} gap="medium">
                {ExperimentsData.map(({ id, ...card }) => (
                    <ProjectCard key={id} {...card} />
                ))}
            </GridGroup>
        </SiteFrame>
    ),
};
