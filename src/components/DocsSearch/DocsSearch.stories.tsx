import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsSearch } from './DocsSearch';

const meta: Meta<typeof DocsSearch> = {
    title: 'Components/Navigation/Docs Search',
    component: DocsSearch,
    tags: ['!autodocs'],
    // Sidebar width, the field's usual home
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 'var(--parlour--layout-sidebar-medium)' }}>
                <Story />
            </div>
        ),
    ],
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof DocsSearch>;

export const Default: Story = {
    args: {
        action: '/docs/search',
        placeholder: 'Find in the docs',
    },
};

export const WithShortcutHint: Story = {
    args: {
        action: '/docs/search',
        placeholder: 'Find in Glyph Blocks',
        shortcutHint: '⌘K',
        shortcutKey: 'k',
    },
};

export const Prefilled: Story = {
    args: {
        action: '/docs/search',
        defaultValue: 'pull-quote',
        label: 'Search Glyph Blocks',
    },
};

export const WithOnSearch: Story = {
    args: {
        action: '/docs/search',
        placeholder: 'Type and press Enter',
        onSearch: (query: string) => window.alert(`onSearch("${query}")`),
    },
};
