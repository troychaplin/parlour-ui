import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsLayout, type DocsLayoutProps } from './DocsLayout';
import type { DocsLayoutNavProps } from './DocsLayoutNav';
import type { DocsLayoutContentProps } from './DocsLayoutContent';
import { SkipLink } from '../SkipLink';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SectionHeader } from '../SectionHeader/SectionHeader';
import { CodeBlock } from '../CodeBlock/CodeBlock';
import { DocsNav } from '../DocsNav/DocsNav';
import { DocsSearch } from '../DocsSearch/DocsSearch';
import { MultiParagraph, OrderedList } from '../../data/SampleContent';
import { DocsNavData } from '../../data/DocsNavData';
import { CodeDataThemeJson } from '../../data/CodeData';
import { maxWidthClasses } from '../../utils/propClasses';

// The Playground story's part args. Storybook passes a story's args to its one `component`, so
// each part's props are story-level args here and the Playground render hands them to the parts.
// Each has the part's prop name as its display `name`, which Docs.mdx's ControlTabs filters on.
type PlaygroundArgs = DocsLayoutProps & {
    navIsSticky?: DocsLayoutNavProps['isSticky'];
    navTopSpace?: DocsLayoutNavProps['topSpace'];
    showBar?: boolean;
    contentWidth?: DocsLayoutContentProps['contentWidth'];
};

const meta: Meta<PlaygroundArgs> = {
    title: 'Components/Layout/Docs Layout',
    component: DocsLayout,
    tags: ['!autodocs'],
    argTypes: {
        // Children are JSX, which the object control can only show as a raw React element
        children: {
            control: false,
        },
        navWidth: {
            control: 'inline-radio',
            options: ['small', 'medium', 'large'],
        },
    },
    parameters: {
        layout: 'fullscreen',
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

const sampleNav = (
    <>
        <DocsSearch action="/docs/search" placeholder="Find in the docs" shortcutHint="⌘K" />
        <DocsNav>
            {DocsNavData.map((chapter) => (
                <DocsNav.Chapter
                    key={chapter.prefix}
                    prefix={chapter.prefix}
                    title={chapter.title}
                    progress={chapter.progress}
                    progressLabel={chapter.progressLabel}
                    isOpen={chapter.isOpen}
                    isCurrent={chapter.isCurrent}
                >
                    {chapter.items.map((item) => (
                        <DocsNav.Item key={item.href} href={item.href} status={item.status}>
                            {item.title}
                        </DocsNav.Item>
                    ))}
                </DocsNav.Chapter>
            ))}
        </DocsNav>
    </>
);

const sampleBreadcrumb = (
    <nav aria-label="Breadcrumb">
        <a href="#guide">Guide</a>
        <span aria-hidden="true">/</span>
        <a href="#blocks">Blocks</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Pull-quote</span>
    </nav>
);

export const Playground: Story = {
    args: {
        navWidth: 'medium',
        navIsSticky: false,
        navTopSpace: 0,
        showBar: true,
        contentWidth: 'aligncontent',
    },
    argTypes: {
        navIsSticky: {
            name: 'isSticky',
            description: '`isSticky` on DocsLayout.Nav',
            control: 'boolean',
            table: { category: 'DocsLayout.Nav' },
        },
        navTopSpace: {
            name: 'topSpace',
            description: '`topSpace` on DocsLayout.Nav, in pixels',
            control: 'number',
            table: { category: 'DocsLayout.Nav' },
        },
        showBar: {
            description: 'Adds or removes DocsLayout.Bar',
            control: 'boolean',
            table: { category: 'DocsLayout.Bar' },
        },
        contentWidth: {
            name: 'contentWidth',
            description: '`contentWidth` on DocsLayout.Content',
            control: 'select',
            options: Object.keys(maxWidthClasses),
            table: { category: 'DocsLayout.Content' },
        },
    },
    render: (args) => (
        <DocsLayout navWidth={args.navWidth}>
            <DocsLayout.Nav isSticky={args.navIsSticky} topSpace={args.navTopSpace}>
                {sampleNav}
            </DocsLayout.Nav>
            <DocsLayout.Main>
                {args.showBar ? <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar> : null}
                <DocsLayout.Content contentWidth={args.contentWidth}>
                    <SectionHeader
                        level={1}
                        prefix="// 01 · Blocks"
                        title="Pull-quotes that stay where you put them."
                        size="x-large"
                        divider={0}
                    />
                    <MultiParagraph count={2} />
                    <h2>Add a pull-quote</h2>
                    <OrderedList />
                    <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                    <MultiParagraph count={2} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const StickyNav: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Nav isSticky>{sampleNav}</DocsLayout.Nav>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content>
                    <h1>Sticky nav</h1>
                    <MultiParagraph count={4} />
                    <h2>Keep scrolling</h2>
                    <MultiParagraph count={4} />
                    <h2>The nav stays put</h2>
                    <MultiParagraph count={4} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const WideContent: Story = {
    render: () => (
        <DocsLayout navWidth="small">
            <DocsLayout.Nav>{sampleNav}</DocsLayout.Nav>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content contentWidth="alignwide">
                    <h1>Wide content</h1>
                    <MultiParagraph count={2} />
                    <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const FullPage: Story = {
    render: () => (
        <>
            <SkipLink />
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
                navItems={[
                    { href: '#guide', label: 'Guide' },
                    { href: '#reference', label: 'Reference' },
                    { href: '#changelog', label: 'Changelog' },
                ]}
            />
            <DocsLayout>
                <DocsLayout.Nav isSticky>{sampleNav}</DocsLayout.Nav>
                <DocsLayout.Main>
                    <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                    <DocsLayout.Content>
                        <SectionHeader
                            level={1}
                            prefix="// 01 · Blocks"
                            title="Pull-quotes that stay where you put them."
                            size="x-large"
                            divider={0}
                        />
                        <MultiParagraph count={3} />
                        <h2>Style it from theme.json</h2>
                        <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                        <MultiParagraph count={2} />
                    </DocsLayout.Content>
                </DocsLayout.Main>
            </DocsLayout>
            <SiteFooter name="Troy Chaplin" nameHref="/" />
        </>
    ),
};
