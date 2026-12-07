import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsTocDropdown } from './DocsTocDropdown';
import { Badge } from '../Badge/Badge';
import { DocsLayout } from '../DocsLayout/DocsLayout';
import { DocsToc } from '../DocsToc/DocsToc';
import { HeroHeader } from '../HeroHeader/HeroHeader';
import { IconList } from '../IconList/IconList';
import { DocsTocData } from '../../data/DocsTocData';
import { MultiParagraph } from '../../data/SampleContent';
import { backgroundColorClasses } from '../../utils/propClasses';

const backgrounds = Object.keys(backgroundColorClasses) as (keyof typeof backgroundColorClasses)[];

const sections = [
    { id: 'install', title: 'Install the plugin' },
    { id: 'search', title: 'Search for a block' },
    { id: 'results', title: 'Read the results' },
    { id: 'faq', title: 'FAQ' },
];

const sampleMeta = (
    <>
        <Badge status="success">Released</Badge>
        <span>Version 2.0.1</span>
        <IconList
            aria-label="Project links"
            variant="badge"
            hasText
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
        <DocsTocDropdown auto variant="badge" align="end" hideWithColumn />
    </>
);

const sampleSections = sections.map(({ id, title }) => (
    <div key={id}>
        <h2 id={id}>{title}</h2>
        <MultiParagraph count={2} />
    </div>
));

const meta: Meta<typeof DocsTocDropdown> = {
    title: 'Components/Navigation/Docs Toc Dropdown',
    component: DocsTocDropdown,
    tags: ['!autodocs'],
    argTypes: {
        variant: {
            control: 'inline-radio',
            options: ['plain', 'badge'],
        },
        background: {
            control: 'select',
            options: backgrounds,
        },
        align: {
            control: 'inline-radio',
            options: ['start', 'end'],
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof DocsTocDropdown>;

export const Default: Story = {
    args: {
        items: DocsTocData,
    },
};

export const BadgeStyle: Story = {
    args: {
        items: DocsTocData,
        variant: 'badge',
    },
};

export const BadgeBackgrounds: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--parlour--spacing-medium)' }}>
            {backgrounds.map((background) => (
                <DocsTocDropdown
                    key={background}
                    items={DocsTocData}
                    variant="badge"
                    background={background}
                    label={`On this page (${background})`}
                />
            ))}
        </div>
    ),
};

export const InAHeaderMetaRow: Story = {
    parameters: {
        layout: 'fullscreen',
    },
    render: () => (
        <DocsLayout>
            <DocsLayout.Main>
                <DocsLayout.Content>
                    <HeroHeader
                        prefix="WordPress Plugin"
                        title="Block Finder"
                        description="Block Finder adds a dashboard widget that searches your entire site for any core or custom block."
                        meta={sampleMeta}
                    />
                    {sampleSections}
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};

export const HideWithColumn: Story = {
    parameters: {
        layout: 'fullscreen',
    },
    render: () => (
        <DocsLayout>
            <DocsLayout.Main>
                <DocsLayout.Content>
                    <HeroHeader
                        prefix="WordPress Plugin"
                        title="Block Finder"
                        description="Resize the window: above 1348px the Toc column takes over and the dropdown steps aside."
                        meta={sampleMeta}
                    />
                    {sampleSections}
                </DocsLayout.Content>
                <DocsLayout.Toc isSticky>
                    <DocsToc auto />
                </DocsLayout.Toc>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};
