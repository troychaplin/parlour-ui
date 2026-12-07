import type { ReactNode } from 'react';

import { SkipLink } from '../../components/SkipLink';
import { SiteHeader } from '../../components/SiteHeader/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter/SiteFooter';
import { DocsTocDropdown } from '../../components/DocsTocDropdown/DocsTocDropdown';
import { DocsLayout } from '../../components/DocsLayout/DocsLayout';
import { DocsNav } from '../../components/DocsNav/DocsNav';
import { DocsSearch } from '../../components/DocsSearch/DocsSearch';
import { DocsToc } from '../../components/DocsToc/DocsToc';
import { PrevNext, type PrevNextLink } from '../../components/PrevNext/PrevNext';
import { Breadcrumb, type BreadcrumbItem } from '../../components/Breadcrumb/Breadcrumb';
import { Badge } from '../../components/Badge/Badge';
import { IconList } from '../../components/IconList/IconList';

// Shared by the Documentation templates: the site frame most of them render in, the site and
// project sidebars, and the project header and sidebar parts. Built the way troychaplin.work builds
// its views, so changes to the docs components can be checked against real layouts before a release.

// The site's main sidebar: plain links, the current page marked, one external link
export interface NavChapter {
    prefix: string;
    title: string;
    pages: { href: string; title: string; external?: boolean }[];
}

export const siteNav: NavChapter[] = [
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
export const projectNav: NavChapter[] = [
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

export const SimpleNav = ({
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
    children: ReactNode;
    nav: ReactNode;
    sidebarTop?: ReactNode;
    breadcrumb?: BreadcrumbItem[];
    hasToc?: boolean;
    prev?: PrevNextLink;
    next?: PrevNextLink;
    contentWidth?: 'aligncontent' | 'alignwide';
}

// Header, sidebar with search, bar, article, prev/next and an automatic "On this page" column.
// The bar is left out when it would hold nothing, as on the site.
export const SiteFrame = ({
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
            wordpress="https://profiles.wordpress.org/"
            github="https://github.com/"
            x="https://x.com/"
            linkedin="https://www.linkedin.com/"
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

            {/* The page's headings are always a dropdown in the bar, beside the breadcrumb when
                there is one; it hands over to the Toc column while that's showing */}
            <DocsLayout.Main toc={!breadcrumb}>
                {breadcrumb ? (
                    <DocsLayout.Bar isSticky>
                        <Breadcrumb items={breadcrumb} />
                        <DocsTocDropdown auto hideWithColumn align="end" />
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
        <SiteFooter
            name="Troy Chaplin"
            nameHref="#overview"
            maxWidth="alignfull"
            text={
                <>
                    Powered by <a href="https://troychaplin.github.io/parlour-ui/">Parlour UI</a>, a
                    React and WordPress framework
                </>
            }
            github="https://github.com"
            wordpress="https://profiles.wordpress.org/areziaal"
            x="https://x.com"
            bluesky="https://bsky.app"
            linkedin="https://www.linkedin.com"
        />
    </>
);

// Status, version and project links, for HeroHeader's meta row under a project's title. The links
// are badges pushed to the row's right end.
export const ProjectSummary = () => (
    <>
        <Badge status="success">Released</Badge>
        <span>Version 2.0.1</span>
        <IconList
            aria-label="Project links"
            variant="badge"
            hasText
            justify="end"
            style={{ marginInlineStart: 'auto' }}
            items={[
                {
                    icon: 'wordpress',
                    href: 'https://wordpress.org/plugins/',
                    label: 'WordPress.org',
                },
                { icon: 'github', href: 'https://github.com/', label: 'GitHub' },
            ]}
        />
    </>
);

// The top of a multi-page project's sidebar: back to its section, its name and status
export const ProjectSidebarTop = () => (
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
