import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkipLink } from '../../components/SkipLink';
import { SiteHeader } from '../../components/SiteHeader/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter/SiteFooter';
import { DocsLayout } from '../../components/DocsLayout/DocsLayout';
import { DocsNav } from '../../components/DocsNav/DocsNav';
import { DocsSearch } from '../../components/DocsSearch/DocsSearch';
import { DocsToc } from '../../components/DocsToc/DocsToc';
import { PrevNext } from '../../components/PrevNext/PrevNext';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { CodeBlock } from '../../components/CodeBlock/CodeBlock';
import { MultiParagraph } from '../../data/SampleContent';
import { CodeDataThemeJson } from '../../data/CodeData';
import { DocsNavData } from '../../data/DocsNavData';
import { DocsTocData } from '../../data/DocsTocData';

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// The docs homepage: the reading-progress docs pattern, with chapter progress in the sidebar and a
// fixed "On this page" list, in its own frame rather than the site's.
export const Homepage: Story = {
    render: () => (
        <>
            <SkipLink />
            <SiteHeader
                siteTitle="troychaplin projects"
                siteTitleAccent="projects"
                maxWidth="alignfull"
                start={<DocsLayout.MenuButton />}
                wordpress="https://profiles.wordpress.org/"
                github="https://github.com/"
                x="https://x.com/"
                linkedin="https://www.linkedin.com/"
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
            <SiteFooter
                name="Troy Chaplin"
                nameHref="/"
                maxWidth="alignfull"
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
