import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsNav, type DocsNavProps } from './DocsNav';
import type { DocsNavItemProps } from './DocsNavItem';
import { DocsLayout } from '../DocsLayout/DocsLayout';
import { DocsSearch } from '../DocsSearch/DocsSearch';
import { MultiParagraph } from '../../data/SampleContent';
import { DocsNavData } from '../../data/DocsNavData';

// The Playground story's part args. Storybook passes a story's args to its one `component`, so
// each part's props are story-level args here and the Playground render hands them to the parts.
// Each has the part's prop name as its display `name`, which Docs.mdx's ControlTabs filters on.
type PlaygroundArgs = DocsNavProps & {
    chapterIsOpen?: boolean;
    chapterIsCurrent?: boolean;
    showPrefix?: boolean;
    showProgress?: boolean;
    itemStatus?: DocsNavItemProps['status'];
};

const meta: Meta<PlaygroundArgs> = {
    title: 'Components/Navigation/Docs Nav',
    component: DocsNav,
    tags: ['!autodocs'],
    // Sidebar width, so the nav isn't stretched across the canvas; full-page stories skip it
    decorators: [
        (Story, context) =>
            context.parameters.layout === 'fullscreen' ? (
                <Story />
            ) : (
                <div style={{ maxWidth: 'var(--parlour--layout-sidebar-medium)' }}>
                    <Story />
                </div>
            ),
    ],
    argTypes: {
        // Children are JSX, which the object control can only show as a raw React element
        children: {
            control: false,
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
    args: {
        label: 'Chapters',
        showToggleAll: true,
        variant: 'progress',
        chapterIsOpen: true,
        chapterIsCurrent: true,
        showPrefix: true,
        showProgress: true,
        itemStatus: 'unread',
    },
    argTypes: {
        variant: {
            control: 'inline-radio',
            options: ['progress', 'simple'],
        },
        chapterIsOpen: {
            name: 'isOpen',
            description: '`isOpen` on DocsNav.Chapter',
            control: 'boolean',
            table: { category: 'DocsNav.Chapter' },
        },
        chapterIsCurrent: {
            name: 'isCurrent',
            description: '`isCurrent` on DocsNav.Chapter',
            control: 'boolean',
            table: { category: 'DocsNav.Chapter' },
        },
        showPrefix: {
            description: 'Sets or clears `prefix` on DocsNav.Chapter',
            control: 'boolean',
            table: { category: 'DocsNav.Chapter' },
        },
        showProgress: {
            description: 'Sets or clears `progress` and `progressLabel` on DocsNav.Chapter',
            control: 'boolean',
            table: { category: 'DocsNav.Chapter' },
        },
        itemStatus: {
            name: 'status',
            description: '`status` on the last DocsNav.Item',
            control: 'inline-radio',
            options: ['read', 'current', 'unread'],
            table: { category: 'DocsNav.Item' },
        },
    },
    render: (args) => (
        <DocsNav label={args.label} showToggleAll={args.showToggleAll} variant={args.variant}>
            <DocsNav.Chapter
                title="Blocks"
                prefix={args.showPrefix ? '01' : undefined}
                progress={args.showProgress ? '1/3' : undefined}
                progressLabel={args.showProgress ? '1 of 3 read' : undefined}
                isOpen={args.chapterIsOpen}
                isCurrent={args.chapterIsCurrent}
            >
                <DocsNav.Item href="#drop-cap" status="read">
                    Drop-cap
                </DocsNav.Item>
                <DocsNav.Item href="#pull-quote" status="current">
                    Pull-quote
                </DocsNav.Item>
                <DocsNav.Item href="#aside" status={args.itemStatus}>
                    Aside
                </DocsNav.Item>
            </DocsNav.Chapter>
        </DocsNav>
    ),
};

export const Minimal: Story = {
    render: () => (
        <DocsNav>
            <DocsNav.Chapter title="Getting started" isOpen>
                <DocsNav.Item href="#install" status="current">
                    Install
                </DocsNav.Item>
                <DocsNav.Item href="#configure">Configure</DocsNav.Item>
            </DocsNav.Chapter>
            <DocsNav.Chapter title="Guides">
                <DocsNav.Item href="#theming">Theming</DocsNav.Item>
            </DocsNav.Chapter>
        </DocsNav>
    ),
};

export const Simple: Story = {
    render: () => (
        <DocsNav variant="simple" showToggleAll={false}>
            <DocsNav.Chapter prefix="00" title="Start here">
                <DocsNav.Item href="#overview" status="current">
                    Overview
                </DocsNav.Item>
                <DocsNav.Item href="#about">About</DocsNav.Item>
                <DocsNav.Item href="https://example.com/writing" external>
                    Writing
                </DocsNav.Item>
            </DocsNav.Chapter>
            <DocsNav.Chapter prefix="01" title="Projects">
                <DocsNav.Item href="#checks">
                    Block Accessibility Checks and the validation API
                </DocsNav.Item>
                <DocsNav.Item href="#finder">Block Finder</DocsNav.Item>
            </DocsNav.Chapter>
        </DocsNav>
    ),
};

export const ReadingProgress: Story = {
    render: () => (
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
    ),
};

export const InDocsLayout: Story = {
    parameters: {
        layout: 'fullscreen',
    },
    render: () => (
        <DocsLayout>
            <DocsLayout.Sidebar>
                <DocsSearch
                    action="/docs/search"
                    placeholder="Find in the docs"
                    shortcutHint="⌘K"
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
                <DocsLayout.Content>
                    <h1>Pull-quote</h1>
                    <MultiParagraph count={3} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};
