import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkipLink } from '../components/SkipLink';
import { SiteHeader } from '../components/SiteHeader/SiteHeader';
import { SiteFooter } from '../components/SiteFooter/SiteFooter';
import { DocsLayout } from '../components/DocsLayout/DocsLayout';
import { DocsNav } from '../components/DocsNav/DocsNav';
import { DocsSearch } from '../components/DocsSearch/DocsSearch';
import { DocsToc } from '../components/DocsToc/DocsToc';
import { PrevNext, type PrevNextLink } from '../components/PrevNext/PrevNext';
import { Breadcrumb, type BreadcrumbItem } from '../components/Breadcrumb/Breadcrumb';
import { SectionHeader } from '../components/SectionHeader/SectionHeader';
import { HeroHeader } from '../components/HeroHeader/HeroHeader';
import { Article } from '../components/Article/Article';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { Badge } from '../components/Badge/Badge';
import { Figure } from '../components/Figure/Figure';
import { GridGroup } from '../components/GridGroup/GridGroup';
import { ProjectCard } from '../components/ProjectCard/ProjectCard';
import {
    ContentList,
    ContentListBody,
    ContentListExcerpt,
    ContentListItem,
    ContentListLabel,
    ContentListMeta,
    ContentListTitle,
} from '../components/ContentList';
import { BlockFinderDocs } from '../data/BlockFinderDocs';
import { MultiParagraph, UnorderedList } from '../data/SampleContent';
import { CodeDataPhp, CodeDataThemeJson } from '../data/CodeData';
import { DocsNavData } from '../data/DocsNavData';
import { DocsTocData } from '../data/DocsTocData';
import { ProjectData } from '../data/ProjectData';
import { ExperimentsData } from '../data/ExperimentsData';

// Full pages built the way troychaplin.work builds its views, so changes to the docs components
// can be checked against real layouts before a release. Homepage is the reading-progress docs
// pattern; the rest share one site frame with a simple nav, like the site.

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// The site's main sidebar: plain links, the current page marked, one external link
interface NavChapter {
    prefix: string;
    title: string;
    pages: { href: string; title: string; external?: boolean }[];
}

const siteNav: NavChapter[] = [
    {
        prefix: '00',
        title: 'Start here',
        pages: [
            { href: '#overview', title: 'Overview' },
            { href: '#about', title: 'About' },
            { href: 'https://example.com/writing', title: 'Writing', external: true },
        ],
    },
    {
        prefix: '01',
        title: 'Resume',
        pages: [
            { href: '#summary', title: 'Summary' },
            { href: '#experience', title: 'Experience' },
            { href: '#skills', title: 'Skills' },
        ],
    },
    {
        prefix: '02',
        title: 'WordPress',
        pages: [
            { href: '#wordpress', title: 'Overview' },
            { href: '#block-accessibility-checks', title: 'Block Accessibility Checks' },
            { href: '#block-finder', title: 'Block Finder' },
            { href: '#comma-sense', title: 'Comma Sense — Sync CSV to Table' },
            { href: '#planned-outage', title: 'Planned Outage' },
        ],
    },
    {
        prefix: '03',
        title: 'Labs',
        pages: [
            { href: '#labs', title: 'Overview' },
            { href: '#component2block', title: 'component2block' },
        ],
    },
];

// A multi-page project's own sidebar, which replaces the site's
const projectNav: NavChapter[] = [
    {
        prefix: '00',
        title: 'Start here',
        pages: [{ href: '#block-accessibility-checks', title: 'Overview' }],
    },
    {
        prefix: '01',
        title: 'User guide',
        pages: [
            { href: '#installation', title: 'Installation' },
            { href: '#running-checks', title: 'Running checks' },
            { href: '#settings', title: 'Settings' },
        ],
    },
    {
        prefix: '02',
        title: 'Validation API',
        pages: [
            { href: '#api-overview', title: 'API overview' },
            { href: '#registering-checks', title: 'Registering checks' },
            { href: '#hooks-and-filters', title: 'Hooks and filters' },
        ],
    },
];

const SimpleNav = ({
    chapters,
    current,
    label,
}: {
    chapters: NavChapter[];
    current?: string;
    label: string;
}) => (
    <DocsNav variant="simple" label={label}>
        {chapters.map((chapter) => (
            <DocsNav.Chapter key={chapter.prefix} prefix={chapter.prefix} title={chapter.title}>
                {chapter.pages.map((page) => (
                    <DocsNav.Item
                        key={page.href}
                        href={page.href}
                        external={page.external}
                        status={page.href === current ? 'current' : 'unread'}
                    >
                        {page.title}
                    </DocsNav.Item>
                ))}
            </DocsNav.Chapter>
        ))}
    </DocsNav>
);

interface SiteFrameProps {
    children: React.ReactNode;
    nav: React.ReactNode;
    sidebarTop?: React.ReactNode;
    breadcrumb?: BreadcrumbItem[];
    hasToc?: boolean;
    prev?: PrevNextLink;
    next?: PrevNextLink;
    contentWidth?: 'aligncontent' | 'alignwide';
}

// Header, sidebar with search, bar, article, prev/next and an automatic "On this page" column.
// The bar is left out when it would hold nothing, as on the site.
const SiteFrame = ({
    children,
    nav,
    sidebarTop,
    breadcrumb,
    hasToc = false,
    prev,
    next,
    contentWidth,
}: SiteFrameProps) => (
    <>
        <SkipLink />
        <SiteHeader
            siteTitle="troychaplin.work"
            siteTitleAccent="troychaplin"
            maxWidth="alignfull"
            start={<DocsLayout.MenuButton label="Site menu" />}
            navItems={[
                { href: '#summary', label: 'Resume' },
                { href: '#wordpress', label: 'WordPress' },
                { href: '#labs', label: 'Labs' },
            ]}
        />
        <DocsLayout>
            <DocsLayout.Sidebar isSticky collapse="dropdown">
                {sidebarTop}
                <DocsSearch
                    action="#search"
                    name="q"
                    label="Search the site"
                    placeholder="Search the site"
                    shortcutHint="⌘K"
                    shortcutKey="k"
                />
                {nav}
            </DocsLayout.Sidebar>

            <DocsLayout.Main>
                {breadcrumb || hasToc ? (
                    <DocsLayout.Bar isSticky>
                        {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}
                        {hasToc ? (
                            <DocsLayout.TocDropdown>
                                <DocsToc auto />
                            </DocsLayout.TocDropdown>
                        ) : null}
                    </DocsLayout.Bar>
                ) : null}

                <DocsLayout.Content contentWidth={contentWidth}>{children}</DocsLayout.Content>

                {prev || next ? (
                    <DocsLayout.Footer>
                        <PrevNext prev={prev} next={next} />
                    </DocsLayout.Footer>
                ) : null}

                {hasToc ? (
                    <DocsLayout.Toc isSticky>
                        <DocsToc auto />
                    </DocsLayout.Toc>
                ) : null}
            </DocsLayout.Main>
        </DocsLayout>
        <SiteFooter name="Troy Chaplin" nameHref="#overview" />
    </>
);

// Status, version and links, for HeroHeader's meta row under a project's title
const ProjectSummary = () => (
    <>
        <Badge status="success">Released</Badge>
        <span>Version 2.0.1</span>
        <a href="https://wordpress.org/plugins/">WordPress.org</a>
        <a href="https://github.com/">GitHub</a>
    </>
);

// The top of a multi-page project's sidebar: back to its section, its name and status
const ProjectSidebarTop = () => (
    <div
        style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 'var(--parlour--spacing-2-x-small)',
            fontSize: 'var(--parlour--font-size-small)',
        }}
    >
        <a href="#wordpress">← WordPress</a>
        <strong style={{ fontSize: 'var(--parlour--font-size-large)' }}>
            Block Accessibility Checks
        </strong>
        <Badge status="success">Released · v4.2.2</Badge>
    </div>
);

const wordpressProjects = ProjectData.filter((project) => project.type === 'WordPress Plugin');
const betaProjects = ProjectData.filter((project) => project.type !== 'WordPress Plugin').slice(
    0,
    1,
);

export const Homepage: Story = {
    render: () => (
        <>
            <SkipLink />
            <SiteHeader
                siteTitle="troychaplin projects"
                siteTitleAccent="projects"
                maxWidth="alignfull"
                start={<DocsLayout.MenuButton />}
                navItems={[
                    { href: '#guide', label: 'Guide' },
                    { href: '#reference', label: 'Reference' },
                    { href: '#changelog', label: 'Changelog' },
                ]}
            />
            <DocsLayout>
                <DocsLayout.Sidebar isSticky collapse="dropdown">
                    <DocsSearch
                        action="/docs/search"
                        placeholder="Find in the docs"
                        shortcutHint="⌘K"
                        shortcutKey="k"
                    />
                    <DocsNav>
                        {DocsNavData.map((chapter) => (
                            <DocsNav.Chapter
                                key={chapter.prefix}
                                prefix={chapter.prefix}
                                title={chapter.title}
                                progress="auto"
                            >
                                {chapter.items.map((item) => (
                                    <DocsNav.Item
                                        key={item.href}
                                        href={item.href}
                                        status={item.status}
                                    >
                                        {item.title}
                                    </DocsNav.Item>
                                ))}
                            </DocsNav.Chapter>
                        ))}
                    </DocsNav>
                </DocsLayout.Sidebar>

                <DocsLayout.Main>
                    <DocsLayout.Bar isSticky>
                        <Breadcrumb
                            items={[
                                { href: '#guide', label: 'Guide' },
                                { href: '#blocks', label: 'Blocks' },
                                { label: 'Pull-quote' },
                            ]}
                        />
                        <DocsLayout.TocDropdown>
                            <DocsToc items={DocsTocData} />
                        </DocsLayout.TocDropdown>
                    </DocsLayout.Bar>

                    <DocsLayout.Content>
                        <HeroHeader
                            prefix="01 · Blocks"
                            title="Pull-quotes that stay"
                            titleAccent="where you put them."
                        />
                        <MultiParagraph count={2} />
                        <SectionHeader
                            headingId="add"
                            level={2}
                            title="Add a pull-quote"
                            divider={1}
                        />
                        <MultiParagraph count={2} />
                        <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                        <h2 id="style">Style it from theme.json</h2>
                        <MultiParagraph count={2} />
                        <h3 id="colours">Colours</h3>
                        <MultiParagraph count={2} />
                        <h3 id="spacing">Spacing</h3>
                        <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                        <h2 id="align">Alignment</h2>
                        <MultiParagraph count={2} />
                    </DocsLayout.Content>

                    <DocsLayout.Footer>
                        <PrevNext
                            prev={{ href: '#drop-cap', label: 'Drop-cap' }}
                            next={{ href: '#aside', label: 'Aside' }}
                        />
                    </DocsLayout.Footer>

                    <DocsLayout.Toc isSticky>
                        <DocsToc items={DocsTocData} />
                    </DocsLayout.Toc>
                </DocsLayout.Main>
            </DocsLayout>
            <SiteFooter name="Troy Chaplin" nameHref="/" />
        </>
    ),
};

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
            <Figure align="none" size="full">
                <img
                    alt="The Block Finder dashboard widget with a search for the Paragraph block"
                    height="600"
                    src="https://picsum.photos/id/180/1200/600"
                    width="1200"
                />
            </Figure>
            <Article>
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

// The site's Block Finder docs: a long reference page rendered from markdown, so every heading,
// paragraph, list, code block and table sits inside one Article. Use it to judge prose spacing.
export const BlockFinderDocsPage: Story = {
    name: 'Block Finder Docs',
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
                description="Block Finder adds a dashboard widget that searches your entire site for any core or custom block."
                meta={<ProjectSummary />}
            />
            <Figure align="none" size="full">
                <img
                    alt="The Block Finder dashboard widget with a search for the Paragraph block"
                    height="600"
                    src="https://picsum.photos/id/180/1200/600"
                    width="1200"
                />
            </Figure>
            <Article>
                <BlockFinderDocs />
            </Article>
        </SiteFrame>
    ),
};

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
            <Article>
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

// A resume page: sections of headings and lists, no Toc
export const ResumePage: Story = {
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#experience" label="Site" />}
            breadcrumb={[{ href: '#summary', label: 'Resume' }, { label: 'Experience' }]}
            prev={{ href: '#summary', label: 'Summary' }}
            next={{ href: '#skills', label: 'Skills' }}
        >
            <HeroHeader prefix="01 · Resume" title="Experience" titleAccent="newest first." />
            {['Senior Developer, Studio', 'Developer, Agency'].map((role, index) => (
                <section key={role}>
                    <h2 id={`role-${index + 1}`}>{role}</h2>
                    <p>
                        <em>2020 – Present</em>
                    </p>
                    <MultiParagraph count={1} />
                    <UnorderedList />
                    <p>
                        <small>WordPress · React · TypeScript</small>
                    </p>
                </section>
            ))}
        </SiteFrame>
    ),
};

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

// A missing page: no bar, no Toc, no prev/next
export const NotFound: Story = {
    render: () => (
        <SiteFrame nav={<SimpleNav chapters={siteNav} label="Site" />}>
            <HeroHeader prefix="404" title="Page not" titleAccent="found." />
            <p>
                That page doesn’t exist. Try the search in the sidebar, or go{' '}
                <a href="#overview">back to the overview</a>.
            </p>
        </SiteFrame>
    ),
};
