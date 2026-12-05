import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkipLink } from '../components/SkipLink';
import { SiteHeader } from '../components/SiteHeader/SiteHeader';
import { SiteFooter } from '../components/SiteFooter/SiteFooter';
import { DocsLayout, type DocsLayoutSidebarProps } from '../components/DocsLayout';
import { DocsNav } from '../components/DocsNav/DocsNav';
import { DocsSearch } from '../components/DocsSearch/DocsSearch';
import { DocsToc } from '../components/DocsToc/DocsToc';
import { PrevNext } from '../components/PrevNext/PrevNext';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb';
import { HeroHeader } from '../components/HeroHeader/HeroHeader';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { MultiParagraph } from '../data/SampleContent';
import { CodeDataThemeJson } from '../data/CodeData';
import { DocsNavData } from '../data/DocsNavData';
import { DocsTocData } from '../data/DocsTocData';

// The same docs page with a different mix of parts in each story: how the sidebar collapses on
// smaller screens, whether there's a Toc, and whether there's a breadcrumb. Shrink the viewport
// below 1024px to see the sidebar collapse, and below 1348px to see the Toc move into the bar.
const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

type Collapse = NonNullable<DocsLayoutSidebarProps['collapse']>;

interface DocsExampleProps {
    variation: number;
    collapse: Collapse;
    hasToc?: boolean;
    hasBreadcrumb?: boolean;
}

const collapseTitle: Record<Collapse, string> = {
    drawer: 'Drawer sidebar',
    dropdown: 'Dropdown sidebar',
    none: 'Stacked sidebar',
};

const collapseText: Record<Collapse, string> = {
    drawer: 'Below 1024px the sidebar slides in from the side as a drawer, opened by the menu button in the header.',
    dropdown:
        'Below 1024px the sidebar drops down from under the header, opened by the menu button in the header.',
    none: "The sidebar doesn't collapse: below 1024px it stacks above the article, and the header has no menu button.",
};

// The heading's second line: which of the Toc and breadcrumb the example uses
const partsTitle = (hasToc: boolean, hasBreadcrumb: boolean) => {
    if (hasToc && hasBreadcrumb) {
        return 'with a Toc and breadcrumb.';
    }

    if (hasToc) {
        return 'with a Toc, no breadcrumb.';
    }

    if (hasBreadcrumb) {
        return 'with a breadcrumb, no Toc.';
    }

    return 'without a Toc or breadcrumb.';
};

const tocText = (hasToc: boolean, hasBreadcrumb: boolean) => {
    if (!hasToc && !hasBreadcrumb) {
        return "There's no Toc or breadcrumb, so the page has no bar.";
    }

    const toc = hasToc
        ? 'The Toc sits beside the article on wide screens, and below 1348px moves into an "On this page" dropdown in the bar.'
        : "There's no Toc.";

    if (hasBreadcrumb) {
        return `${toc} A breadcrumb leads the bar.`;
    }

    return `${toc} There's no breadcrumb, so the bar holds only the dropdown and steps aside on wide screens.`;
};

const DocsExample = ({
    variation,
    collapse,
    hasToc = false,
    hasBreadcrumb = false,
}: DocsExampleProps) => (
    <>
        <SkipLink />
        <SiteHeader
            siteTitle="troychaplin projects"
            siteTitleAccent="projects"
            maxWidth="alignfull"
            start={collapse === 'none' ? undefined : <DocsLayout.MenuButton />}
            navItems={[
                { href: '#guide', label: 'Guide' },
                { href: '#reference', label: 'Reference' },
                { href: '#changelog', label: 'Changelog' },
            ]}
        />
        <DocsLayout>
            <DocsLayout.Sidebar isSticky collapse={collapse}>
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
                                <DocsNav.Item key={item.href} href={item.href} status={item.status}>
                                    {item.title}
                                </DocsNav.Item>
                            ))}
                        </DocsNav.Chapter>
                    ))}
                </DocsNav>
            </DocsLayout.Sidebar>

            <DocsLayout.Main>
                {(hasBreadcrumb || hasToc) && (
                    <DocsLayout.Bar isSticky>
                        {hasBreadcrumb && (
                            <Breadcrumb
                                items={[
                                    { href: '#guide', label: 'Guide' },
                                    { href: '#blocks', label: 'Blocks' },
                                    { label: 'Pull-quote' },
                                ]}
                            />
                        )}
                        {hasToc && (
                            <DocsLayout.TocDropdown>
                                <DocsToc items={DocsTocData} />
                            </DocsLayout.TocDropdown>
                        )}
                    </DocsLayout.Bar>
                )}

                <DocsLayout.Content>
                    <HeroHeader
                        prefix={`Variation ${variation}`}
                        title={collapseTitle[collapse]}
                        titleAccent={partsTitle(hasToc, hasBreadcrumb)}
                    />
                    <p>
                        {collapseText[collapse]} {tocText(hasToc, hasBreadcrumb)}
                    </p>
                    <MultiParagraph count={1} />
                    <h2 id="add">Add a pull-quote</h2>
                    <MultiParagraph count={2} />
                    <CodeBlock code={CodeDataThemeJson} color="light" borderRadius="sm" />
                    <h2 id="style">Style it from theme.json</h2>
                    <MultiParagraph count={2} />
                    <h3 id="colours">Colours</h3>
                    <MultiParagraph count={2} />
                    <h3 id="spacing">Spacing</h3>
                    <MultiParagraph count={2} />
                    <h2 id="align">Alignment</h2>
                    <MultiParagraph count={2} />
                </DocsLayout.Content>

                <DocsLayout.Footer>
                    <PrevNext
                        prev={{ href: '#drop-cap', label: 'Drop-cap' }}
                        next={{ href: '#aside', label: 'Aside' }}
                    />
                </DocsLayout.Footer>

                {hasToc && (
                    <DocsLayout.Toc isSticky>
                        <DocsToc items={DocsTocData} />
                    </DocsLayout.Toc>
                )}
            </DocsLayout.Main>
        </DocsLayout>
        <SiteFooter name="Troy Chaplin" nameHref="/" />
    </>
);

export const Variation1: Story = {
    render: () => <DocsExample variation={1} collapse="drawer" hasToc hasBreadcrumb />,
};

export const Variation2: Story = {
    render: () => <DocsExample variation={2} collapse="drawer" hasBreadcrumb />,
};

export const Variation3: Story = {
    render: () => <DocsExample variation={3} collapse="drawer" />,
};

export const Variation4: Story = {
    render: () => <DocsExample variation={4} collapse="dropdown" hasToc />,
};

export const Variation5: Story = {
    render: () => <DocsExample variation={5} collapse="dropdown" hasBreadcrumb />,
};

export const Variation6: Story = {
    render: () => <DocsExample variation={6} collapse="none" hasToc hasBreadcrumb />,
};

export const Variation7: Story = {
    render: () => <DocsExample variation={7} collapse="none" />,
};
