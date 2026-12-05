import type { Meta, StoryObj } from '@storybook/react-vite';
import { SiteHeader } from './SiteHeader';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { DocsLayout } from '../DocsLayout/DocsLayout';
import { maxWidthClasses } from '../../utils/propClasses';

const widthOptions = Object.keys(maxWidthClasses);

const navItems = [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/resume', label: 'Resume' },
];

const meta: Meta<typeof SiteHeader> = {
    title: 'Components/Template Parts/Site Header',
    component: SiteHeader,
    tags: ['!autodocs'],
    argTypes: {
        maxWidth: {
            control: 'select',
            options: widthOptions,
        },
        // Children are JSX, which the object control can only show as a raw React element
        children: {
            control: false,
        },
        start: {
            control: false,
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
type Story = StoryObj<typeof SiteHeader>;

export const Default: Story = {
    args: {
        siteTitleAccent: 'Parlour',
        navItems,
        children: (
            <ButtonGroup>
                <Button text="Sponsor Me" href="/sponsor" isSmall isOutline />
            </ButtonGroup>
        ),
    },
};

export const SocialLinks: Story = {
    args: {
        siteTitle: 'troychaplin.work',
        siteTitleAccent: 'troychaplin',
        maxWidth: 'alignfull',
        github: 'https://github.com',
        wordpress: 'https://profiles.wordpress.org',
        npm: 'https://www.npmjs.com',
        x: 'https://x.com',
        bluesky: 'https://bsky.app',
        linkedin: 'https://www.linkedin.com',
    },
};

export const WithoutAccent: Story = {
    args: {
        navItems,
        children: (
            <ButtonGroup>
                <Button text="Sponsor Me" href="/sponsor" isSmall isOutline />
            </ButtonGroup>
        ),
    },
};

export const AccentAtTheEnd: Story = {
    args: {
        siteTitle: 'A palette cleanser for React and WordPress',
        siteTitleAccent: 'React and WordPress',
        navItems,
        children: (
            <ButtonGroup>
                <Button text="Sponsor Me" href="/sponsor" isSmall isOutline />
            </ButtonGroup>
        ),
    },
};

export const TwoButtons: Story = {
    args: {
        siteTitleAccent: 'Parlour',
        navItems,
        children: (
            <ButtonGroup>
                <Button text="Search" href="/search" isSmall color="light" />
                <Button text="Sponsor Me" href="/sponsor" isSmall isOutline />
            </ButtonGroup>
        ),
    },
};

export const TitleOnly: Story = {
    args: {
        siteTitleAccent: 'Parlour',
    },
};

export const WithStartControl: Story = {
    globals: {
        viewport: { value: 'mobile1', isRotated: false },
    },
    parameters: {
        layout: 'fullscreen',
    },
    render: () => (
        <>
            <SiteHeader
                siteTitle="Glyph Blocks"
                siteTitleAccent="Glyph"
                start={<DocsLayout.MenuButton />}
            />
            <DocsLayout>
                <DocsLayout.Sidebar collapse="dropdown">
                    <p>The docs sidebar</p>
                </DocsLayout.Sidebar>
                <DocsLayout.Main>
                    <DocsLayout.Content>
                        <p>The article</p>
                    </DocsLayout.Content>
                </DocsLayout.Main>
            </DocsLayout>
        </>
    ),
};

export const MobileMenu: Story = {
    globals: {
        viewport: { value: 'mobile1', isRotated: false },
    },
    args: {
        siteTitleAccent: 'Parlour',
        navItems,
        menuLabel: 'Site menu',
    },
};
