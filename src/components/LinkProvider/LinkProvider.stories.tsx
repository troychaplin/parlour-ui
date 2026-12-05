import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { LinkProvider } from './index';
import { Button } from '../Button/Button';

const meta: Meta<typeof LinkProvider> = {
    title: 'Components/Utilities/Link Provider',
    component: LinkProvider,
    tags: ['!autodocs'],
    parameters: {
        layout: 'centered',
        controls: {
            sort: 'requiredFirst',
        },
        docs: {
            description: {
                component:
                    'Injects a framework-specific Link component (Next.js `<Link>`, React Router `<Link>`, etc.) into any child component that renders links. Falls back to a plain `<a>` when no provider wraps the tree.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof LinkProvider>;

const MockRouterLink = ({ children, ...rest }: ComponentProps<'a'>) => (
    <a {...rest} data-mock-router="true">
        {children}
    </a>
);

export const DefaultFallback: Story = {
    name: 'Default (plain anchor)',
    render: () => <Button text="Default anchor" href="https://example.com" />,
};

export const WithCustomComponent: Story = {
    name: 'With custom Link component',
    render: () => (
        <LinkProvider component={MockRouterLink}>
            <Button text="Injected router link" href="/docs" />
        </LinkProvider>
    ),
};
