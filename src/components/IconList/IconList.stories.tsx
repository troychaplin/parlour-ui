import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconList, type IconListItem } from './IconList';
import { Badge } from '../Badge/Badge';
import { HeroHeader } from '../HeroHeader/HeroHeader';
import {
    backgroundColorClasses,
    colorClasses,
    fontSizeClasses,
    justifyClasses,
    spacingClasses,
} from '../../utils/propClasses';

const iconSizes = Object.keys(fontSizeClasses).filter(
    (size) => size !== 'hero' && !size.startsWith('heading-'),
);
const colorOptions = Object.keys(colorClasses);
const sampleSizes = ['small', 'medium', 'large', 'x-large'] as const;
const backgrounds = Object.keys(backgroundColorClasses) as (keyof typeof backgroundColorClasses)[];

const profileLinks: IconListItem[] = [
    { icon: 'github', href: 'https://github.com/' },
    { icon: 'wordpress', href: 'https://profiles.wordpress.org/' },
    { icon: 'x', href: 'https://x.com/' },
    { icon: 'bluesky', href: 'https://bsky.app/' },
    { icon: 'linkedin', href: 'https://www.linkedin.com/' },
];

const projectLinks: IconListItem[] = [
    { icon: 'wordpress', href: 'https://wordpress.org/plugins/', label: 'WordPress.org' },
    { icon: 'github', href: 'https://github.com/', label: 'GitHub' },
];

const meta: Meta<typeof IconList> = {
    title: 'Components/Elements/Icon List',
    component: IconList,
    tags: ['!autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: iconSizes,
        },
        color: {
            control: 'select',
            options: colorOptions,
        },
        hoverColor: {
            control: 'select',
            options: colorOptions,
        },
        gap: {
            control: 'select',
            options: Object.keys(spacingClasses).filter((gap) => gap !== 'none'),
        },
        justify: {
            control: 'inline-radio',
            options: Object.keys(justifyClasses),
        },
        variant: {
            control: 'inline-radio',
            options: ['plain', 'badge'],
        },
        background: {
            control: 'select',
            options: backgrounds,
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof IconList>;

export const Default: Story = {
    args: {
        items: profileLinks,
        'aria-label': 'Profiles',
        size: 'large',
        color: 'neutral-700',
    },
};

export const Sizes: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 'var(--parlour--spacing-large)' }}>
            {sampleSizes.map((size) => (
                <IconList
                    key={size}
                    items={profileLinks}
                    aria-label={`Profiles, ${size}`}
                    size={size}
                    color="neutral-700"
                />
            ))}
        </div>
    ),
};

export const Colours: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 'var(--parlour--spacing-large)' }}>
            <IconList items={profileLinks} aria-label="Profiles, neutral" color="neutral-500" />
            <IconList
                items={profileLinks}
                aria-label="Profiles, accent"
                color="accent-primary"
                hoverColor="neutral-950"
            />
            <IconList
                items={profileLinks}
                aria-label="Profiles, dark"
                color="neutral-950"
                hoverColor="accent-primary"
            />
        </div>
    ),
};

export const WithoutLinks: Story = {
    args: {
        items: [
            { icon: 'react' },
            { icon: 'nextjs' },
            { icon: 'wordpress' },
            { icon: 'typescript' },
        ],
        'aria-label': 'Built with',
        size: 'x-large',
        color: 'neutral-800',
    },
};

export const InAHeaderMetaRow: Story = {
    render: () => (
        <HeroHeader
            prefix="WordPress Plugin"
            title="Block Finder"
            description="Block Finder adds a dashboard widget that searches your entire site for any core or custom block."
            meta={
                <>
                    <Badge status="success">Released</Badge>
                    <span>Version 2.0.1</span>
                    <IconList
                        aria-label="Project links"
                        color="accent-primary"
                        items={[
                            {
                                icon: 'wordpress',
                                href: 'https://wordpress.org/plugins/',
                                label: 'Block Finder on WordPress.org',
                            },
                            {
                                icon: 'github',
                                href: 'https://github.com/',
                                label: 'Block Finder on GitHub',
                            },
                        ]}
                    />
                </>
            }
        />
    ),
};

export const WithText: Story = {
    args: {
        items: profileLinks,
        'aria-label': 'Profiles',
        hasText: true,
        color: 'neutral-700',
    },
};

export const Badges: Story = {
    args: {
        items: profileLinks,
        'aria-label': 'Profiles',
        variant: 'badge',
    },
};

export const BadgeBackgrounds: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 'var(--parlour--spacing-large)' }}>
            {backgrounds.map((background) => (
                <IconList
                    key={background}
                    items={projectLinks}
                    aria-label={`Project links, ${background}`}
                    variant="badge"
                    background={background}
                    hasText
                />
            ))}
        </div>
    ),
};

export const BadgesInAHeaderMetaRow: Story = {
    render: () => (
        <HeroHeader
            prefix="WordPress Plugin"
            title="Block Finder"
            description="Block Finder adds a dashboard widget that searches your entire site for any core or custom block."
            meta={
                <>
                    <Badge status="success">Released</Badge>
                    <span>Version 2.0.1</span>
                    <IconList
                        aria-label="Project links"
                        variant="badge"
                        hasText
                        style={{ marginInlineStart: 'auto' }}
                        items={projectLinks}
                    />
                </>
            }
        />
    ),
};
