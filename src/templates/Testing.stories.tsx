import type { Meta, StoryObj } from '@storybook/react-vite';

import { Main } from '../components/Main/Main';
import { Container } from '../components/Container/Container';
import { SkipLink } from '../components/SkipLink';
import { ExperimentsData } from '../data/ExperimentsData';
import { Button } from '../components/Button/Button';
import { ButtonGroup } from '../components/ButtonGroup/ButtonGroup';
import { SiteFooter } from '../components/SiteFooter/SiteFooter';
import { SiteHeader } from '../components/SiteHeader/SiteHeader';
import { InfoBar } from '../components/InfoBar/InfoBar';
import { HeroHeader } from '../components/HeroHeader/HeroHeader';
import { SectionHeader } from '../components/SectionHeader/SectionHeader';
import { GridGroup } from '../components/GridGroup/GridGroup';
import { ProjectCard } from '../components/ProjectCard/ProjectCard';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { CodeDataReact } from '../data/CodeData';
import { ProjectData } from '../data/ProjectData';

const meta: Meta = {
    title: 'Overview/Templates/Pages',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

export const Testing: Story = {
    parameters: {
        a11y: {
            config: {
                rules: [{ id: 'color-contrast', enabled: true }],
            },
        },
    },
    render: () => (
        <>
            <SkipLink />
            <SiteHeader
                siteTitle="troychaplin.work"
                siteTitleAccent="troychaplin"
                navItems={[
                    { href: '/about', label: 'About' },
                    { href: '/blog', label: 'Blog' },
                    { href: '/resume', label: 'Resume' },
                ]}
            >
                <ButtonGroup>
                    <Button text="Sponsor Me" href="/sponsor" isSmall isOutline />
                </ButtonGroup>
            </SiteHeader>
            <InfoBar />

            <Main hasPadding={false}>
                <Container color="pale" maxWidth="alignfull" contentWidth="alignwide">
                    <GridGroup columns={2} gap="3-x-large" align="center">
                        <HeroHeader
                            prefix="Building for the open web."
                            title="Plugins, projects"
                            titleAccent="& open source contributions"
                        >
                            <ul className="parlour-hero-header__stats">
                                <li>7 released plugins</li>
                                <li>5 experimental projects</li>
                                <li>3 active contributions</li>
                            </ul>
                        </HeroHeader>
                        <CodeBlock code={CodeDataReact} color="medium" borderRadius="sm" />
                    </GridGroup>
                </Container>

                <Container color="light" maxWidth="alignfull" contentWidth="alignwide" border="top">
                    <SectionHeader prefix="Releases · Open source" title="Things I ship." />
                    <GridGroup gap="medium">
                        {ProjectData.map(({ id, ...project }) => (
                            <ProjectCard key={id} {...project} />
                        ))}
                    </GridGroup>
                </Container>

                <Container color="dark" maxWidth="alignfull" contentWidth="alignwide">
                    <SectionHeader
                        prefix="Experiments · Open source"
                        title="Things I experiment with."
                    />
                    <GridGroup dividerColor="dark" dividers="columns">
                        {ExperimentsData.map(({ id, ...experiment }) => (
                            <ProjectCard
                                key={id}
                                backgroundColor="dark"
                                backgroundHover="dark"
                                border={false}
                                {...experiment}
                            />
                        ))}
                    </GridGroup>
                </Container>

                <Container
                    color="light"
                    maxWidth="alignfull"
                    contentWidth="aligncontent"
                    border="top"
                >
                    <HeroHeader
                        prefix="01 · Blocks"
                        title="Pull-quotes that stay"
                        titleAccent="where you put them."
                    />
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam augue
                        turpis, feugiat vitae viverra in, egestas vitae nulla. Quisque auctor
                        ultrices mauris, et semper urna aliquam quis. Duis sed malesuada metus, et
                        tristique dolor. Suspendisse vestibulum hendrerit.
                    </p>
                    <p>
                        Aliquam blandit tellus odio, nec commodo est efficitur sit amet. Proin
                        molestie, risus in mollis laoreet, lectus dui egestas augue, eu maximus
                        velit dui sed quam. Pellentesque iaculis suscipit libero gravida tempus.
                        Phasellus in egestas sapien ac libero.
                    </p>
                    <SectionHeader level={2} title="Style it from theme.json" divider={1} />
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam augue
                        turpis, feugiat vitae viverra in, egestas vitae nulla. Quisque auctor
                        ultrices mauris, et semper urna aliquam quis. Duis sed malesuada metus, et
                        tristique dolor. Suspendisse vestibulum hendrerit.
                    </p>
                    <p>
                        Aliquam blandit tellus odio, nec commodo est efficitur sit amet. Proin
                        molestie, risus in mollis laoreet, lectus dui egestas augue, eu maximus
                        velit dui sed quam. Pellentesque iaculis suscipit libero gravida tempus.
                        Phasellus in egestas sapien ac libero.
                    </p>
                    <CodeBlock code={CodeDataReact} color="medium" borderRadius="sm" />
                    <h2>Style it from theme.json</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam augue
                        turpis, feugiat vitae viverra in, egestas vitae nulla. Quisque auctor
                        ultrices mauris, et semper urna aliquam quis. Duis sed malesuada metus, et
                        tristique dolor. Suspendisse vestibulum hendrerit.
                    </p>
                    <p>
                        Aliquam blandit tellus odio, nec commodo est efficitur sit amet. Proin
                        molestie, risus in mollis laoreet, lectus dui egestas augue, eu maximus
                        velit dui sed quam. Pellentesque iaculis suscipit libero gravida tempus.
                        Phasellus in egestas sapien ac libero.
                    </p>
                    <CodeBlock code={CodeDataReact} color="medium" borderRadius="sm" />
                </Container>
            </Main>

            <SiteFooter
                name="Troy Chaplin"
                nameHref="/"
                text={
                    <>
                        Powered by{' '}
                        <a href="https://troychaplin.github.io/parlour-ui/">Parlour UI</a>, a React
                        and WordPress framework
                    </>
                }
                github="https://github.com"
                wordpress="https://profiles.wordpress.org/areziaal"
                x="https://x.com"
                bluesky="https://bsky.app"
                linkedin="https://www.linkedin.com"
            />
        </>
    ),
};
