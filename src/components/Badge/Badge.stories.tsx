import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const COLORS = ['pale', 'light', 'medium', 'dark', 'white'] as const;
const STATUSES = ['success', 'info', 'warning', 'error'] as const;

const meta: Meta<typeof Badge> = {
    title: 'Components/Elements/Badge',
    component: Badge,
    tags: ['!autodocs'],
    argTypes: {
        color: {
            control: 'select',
            options: COLORS,
        },
        status: {
            control: 'select',
            options: STATUSES,
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
    args: {
        children: 'Released',
        status: 'success',
    },
};

export const Statuses: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--parlour--spacing-small)' }}>
            {STATUSES.map((status) => (
                <Badge key={status} status={status}>
                    {status}
                </Badge>
            ))}
        </div>
    ),
};

export const Colors: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--parlour--spacing-small)' }}>
            {COLORS.map((color) => (
                <Badge key={color} color={color} status="success">
                    {color}
                </Badge>
            ))}
        </div>
    ),
};

export const WithoutStatus: Story = {
    args: {
        children: 'WordPress plugin',
        color: 'white',
    },
};
