import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsLayout, type DocsLayoutProps } from './DocsLayout';
import type { DocsLayoutSidebarProps } from './DocsLayoutSidebar';
import type { DocsLayoutContentProps } from './DocsLayoutContent';
import { SkipLink } from '../SkipLink';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SectionHeader } from '../SectionHeader/SectionHeader';
import { CodeBlock } from '../CodeBlock/CodeBlock';
import { Figure } from '../Figure/Figure';
import { Article } from '../Article/Article';
import { Breadcrumb } from '../Breadcrumb/Breadcrumb';
import { DocsNav } from '../DocsNav/DocsNav';
import { DocsSearch } from '../DocsSearch/DocsSearch';
import { DocsToc } from '../DocsToc/DocsToc';
import { PrevNext } from '../PrevNext/PrevNext';
import { MultiParagraph, OrderedList } from '../../data/SampleContent';
import { DocsNavData } from '../../data/DocsNavData';
import { DocsTocData } from '../../data/DocsTocData';
import { CodeDataThemeJson } from '../../data/CodeData';
import { maxWidthClasses } from '../../utils/propClasses';

const columnWidthOptions = ['small', 'medium', 'large'] as const;

// The Playground story's part args. Storybook passes a story's args to its one `component`, so
// each part's props are story-level args here and the Playground render hands them to the parts.
// Each has the part's prop name as its display `name`, which Docs.mdx's ControlTabs filters on.
type PlaygroundArgs = DocsLayoutProps & {
    sidebarIsSticky?: DocsLayoutSidebarProps['isSticky'];
    sidebarTopSpace?: DocsLayoutSidebarProps['topSpace'];
    sidebarCollapse?: DocsLayoutSidebarProps['collapse'];
    showBar?: boolean;
    contentWidth?: DocsLayoutContentProps['contentWidth'];
    showFooter?: boolean;
    showToc?: boolean;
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
        sidebarWidth: {
            control: 'inline-radio',
            options: columnWidthOptions,
        },
        tocWidth: {
            control: 'inline-radio',
            options: columnWidthOptions,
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

const sampleSidebar = (
    <>
        <DocsSearch action="/docs/search" placeholder="Find in the docs" shortcutHint="⌘K" />
        <DocsNav>
            {DocsNavData.map((chapter) => (
                <DocsNav.Chapter
                    key={chapter.prefix}
                    prefix={chapter.prefix}
                    title={chapter.title}
                    progress="auto"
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
    <Breadcrumb
        items={[
            { href: '#guide', label: 'Guide' },
            { href: '#blocks', label: 'Blocks' },
            { label: 'Pull-quote' },
        ]}
    />
);

const sampleToc = <DocsToc items={DocsTocData} />;

const sampleFooter = (
    <PrevNext
        prev={{ href: '#drop-cap', label: 'Drop-cap' }}
        next={{ href: '#aside', label: 'Aside' }}
    />
);

const sampleArticle = (
    <>
        <SectionHeader
            level={1}
            prefix="// 01 · Blocks"
            title="Pull-quotes that stay where you put them."
            size="x-large"
            divider={0}
        />
        <MultiParagraph count={2} />
        <h2 id="add">Add a pull-quote</h2>
        <OrderedList />
        <h2 id="style">Style it from theme.json</h2>
        <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
        <h3 id="colours">Colours</h3>
        <MultiParagraph count={2} />
        <h3 id="spacing">Spacing</h3>
        <MultiParagraph count={2} />
        <h2 id="align">Alignment</h2>
        <MultiParagraph count={2} />
    </>
);

export const Playground: Story = {
    args: {
        sidebarWidth: 'medium',
        tocWidth: 'small',
        sidebarIsSticky: false,
        sidebarTopSpace: 0,
        sidebarCollapse: 'dropdown',
        showBar: true,
        contentWidth: 'aligncontent',
        showFooter: true,
        showToc: true,
    },
    argTypes: {
        sidebarIsSticky: {
            name: 'isSticky',
            description: '`isSticky` on DocsLayout.Sidebar',
            control: 'boolean',
            table: { category: 'DocsLayout.Sidebar' },
        },
        sidebarTopSpace: {
            name: 'topSpace',
            description: '`topSpace` on DocsLayout.Sidebar, in pixels',
            control: 'number',
            table: { category: 'DocsLayout.Sidebar' },
        },
        sidebarCollapse: {
            name: 'collapse',
            description:
                '`collapse` on DocsLayout.Sidebar. Narrow the canvas below 1024px to collapse it behind the menu button in the header',
            control: 'inline-radio',
            options: ['none', 'dropdown', 'drawer'],
            table: { category: 'DocsLayout.Sidebar' },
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
        showFooter: {
            description: 'Adds or removes DocsLayout.Footer',
            control: 'boolean',
            table: { category: 'DocsLayout.Footer' },
        },
        showToc: {
            description: 'Adds or removes DocsLayout.Toc',
            control: 'boolean',
            table: { category: 'DocsLayout.Toc' },
        },
    },
    render: (args) => (
        <>
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
                maxWidth="alignfull"
                start={args.sidebarCollapse !== 'none' ? <DocsLayout.MenuButton /> : undefined}
            />
            <DocsLayout sidebarWidth={args.sidebarWidth} tocWidth={args.tocWidth}>
                <DocsLayout.Sidebar
                    isSticky={args.sidebarIsSticky}
                    topSpace={args.sidebarTopSpace}
                    collapse={args.sidebarCollapse}
                >
                    {sampleSidebar}
                </DocsLayout.Sidebar>
                <DocsLayout.Main>
                    {args.showBar ? (
                        <DocsLayout.Bar>
                            {sampleBreadcrumb}
                            {args.showToc ? (
                                <DocsLayout.TocDropdown>{sampleToc}</DocsLayout.TocDropdown>
                            ) : null}
                        </DocsLayout.Bar>
                    ) : null}
                    <DocsLayout.Content contentWidth={args.contentWidth}>
                        {sampleArticle}
                    </DocsLayout.Content>
                    {args.showFooter ? <DocsLayout.Footer>{sampleFooter}</DocsLayout.Footer> : null}
                    {args.showToc ? <DocsLayout.Toc isSticky>{sampleToc}</DocsLayout.Toc> : null}
                </DocsLayout.Main>
            </DocsLayout>
        </>
    ),
};

export const Minimal: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Main>
                <DocsLayout.Content>
                    <h1>Just the article</h1>
                    <MultiParagraph count={2} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const StickySidebar: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar isSticky>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content>
                    <h1>Sticky sidebar</h1>
                    <MultiParagraph count={4} />
                    <h2>Keep scrolling</h2>
                    <MultiParagraph count={4} />
                    <h2>The sidebar stays put</h2>
                    <MultiParagraph count={4} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

// Blocks for the width stories: prose at the content width, a wide code block, a full-width image
const widthBlocks = (
    <>
        <MultiParagraph count={2} />
        <h2 id="wide">A wide block</h2>
        <MultiParagraph count={1} />
        <CodeBlock className="alignwide" code={CodeDataThemeJson} color="light" borderRadius="sm" />
        <h2 id="full">A full-width block</h2>
        <MultiParagraph count={1} />
        <Figure maxWidth="alignfull" caption="Full width runs through the gutter to the edge">
            <img
                alt="Red rock cliffs above a canyon floor of scrub and boulders"
                height="500"
                src="https://picsum.photos/id/1016/1600/500"
                width="1600"
            />
        </Figure>
        <MultiParagraph count={1} />
    </>
);

export const WideAndFullContent: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content>
                    <h1>Wide and full content</h1>
                    {widthBlocks}
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const WideAndFullInArticle: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content>
                    <Article isConstrained>
                        <h1>Wide and full in an article</h1>
                        {widthBlocks}
                    </Article>
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const BarWithAction: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>
                    {sampleBreadcrumb}
                    <a href="#edit">Edit this page</a>
                </DocsLayout.Bar>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const WithToc: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar isSticky>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>
                    {sampleBreadcrumb}
                    <DocsLayout.TocDropdown>{sampleToc}</DocsLayout.TocDropdown>
                </DocsLayout.Bar>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                <DocsLayout.Toc isSticky>{sampleToc}</DocsLayout.Toc>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const TocDropdown: Story = {
    globals: {
        viewport: { value: 'mobile1', isRotated: false },
    },
    render: () => (
        <DocsLayout>
            <DocsLayout.Main>
                <DocsLayout.Bar isSticky>
                    {sampleBreadcrumb}
                    <DocsLayout.TocDropdown>{sampleToc}</DocsLayout.TocDropdown>
                </DocsLayout.Bar>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                <DocsLayout.Toc isSticky>{sampleToc}</DocsLayout.Toc>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

// No breadcrumb, so the dropdown is the bar's only child, and DocsToc builds its own list
export const AutoToc: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar isSticky>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar isSticky>
                    <DocsLayout.TocDropdown>
                        <DocsToc auto />
                    </DocsLayout.TocDropdown>
                </DocsLayout.Bar>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                <DocsLayout.Toc isSticky>
                    <DocsToc auto />
                </DocsLayout.Toc>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

// Main's `toc` shortcut, with no Toc column: a quiet sticky bar with the page's headings as a dropdown
// at every width
export const TocShortcut: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar isSticky>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main toc>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const WithFooter: Story = {
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar>{sampleSidebar}</DocsLayout.Sidebar>
            <DocsLayout.Main>
                <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                <DocsLayout.Footer>{sampleFooter}</DocsLayout.Footer>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const CollapseDropdown: Story = {
    globals: {
        viewport: { value: 'mobile1', isRotated: false },
    },
    render: () => (
        <>
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
                start={<DocsLayout.MenuButton />}
            />
            <DocsLayout>
                <DocsLayout.Sidebar collapse="dropdown">{sampleSidebar}</DocsLayout.Sidebar>
                <DocsLayout.Main>
                    <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                    <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                </DocsLayout.Main>
            </DocsLayout>
        </>
    ),
};

export const CollapseDrawer: Story = {
    globals: {
        viewport: { value: 'mobile1', isRotated: false },
    },
    render: () => (
        <>
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
                start={<DocsLayout.MenuButton />}
            />
            <DocsLayout>
                <DocsLayout.Sidebar collapse="drawer">{sampleSidebar}</DocsLayout.Sidebar>
                <DocsLayout.Main>
                    <DocsLayout.Bar>{sampleBreadcrumb}</DocsLayout.Bar>
                    <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                </DocsLayout.Main>
            </DocsLayout>
        </>
    ),
};

export const FullPage: Story = {
    render: () => (
        <>
            <SkipLink />
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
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
                    {sampleSidebar}
                </DocsLayout.Sidebar>
                <DocsLayout.Main>
                    <DocsLayout.Bar isSticky>
                        {sampleBreadcrumb}
                        <DocsLayout.TocDropdown>{sampleToc}</DocsLayout.TocDropdown>
                    </DocsLayout.Bar>
                    <DocsLayout.Content>{sampleArticle}</DocsLayout.Content>
                    <DocsLayout.Footer>{sampleFooter}</DocsLayout.Footer>
                    <DocsLayout.Toc isSticky>{sampleToc}</DocsLayout.Toc>
                </DocsLayout.Main>
            </DocsLayout>
            <SiteFooter name="Troy Chaplin" nameHref="/" />
        </>
    ),
};
