import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const COLORS = ['neutral', 'info', 'success', 'warning', 'error'] as const;

const meta: Meta<typeof Badge> = {
    title: 'Components/Elements/Badge',
    component: Badge,
    tags: ['!autodocs'],
    argTypes: {
        color: {
            control: 'select',
            options: COLORS,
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
        color: 'success',
    },
};

export const Colors: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--parlour--spacing-small)' }}>
            {COLORS.map((color) => (
                <Badge key={color} color={color}>
                    {color}
                </Badge>
            ))}
        </div>
    ),
};

export const Outline: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--parlour--spacing-small)' }}>
            {COLORS.map((color) => (
                <Badge key={color} color={color} isOutline>
                    {color}
                </Badge>
            ))}
        </div>
    ),
};
