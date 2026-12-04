import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import { icons, type IconName } from '../Icon/icons';

const iconNames = Object.keys(icons) as IconName[];

const meta: Meta<typeof IconButton> = {
    title: 'Components/Elements/Icon Button',
    component: IconButton,
    tags: ['!autodocs'],
    argTypes: {
        icon: {
            control: 'select',
            options: iconNames,
        },
        openIcon: {
            control: 'select',
            options: [undefined, ...iconNames],
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
    args: {
        icon: 'menu',
        label: 'Menu',
    },
};

export const WithOpenIcon: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 'var(--parlour--spacing-small)' }}>
            <IconButton icon="menu" openIcon="close" label="Menu" />
            <IconButton icon="menu" openIcon="close" label="Menu" data-open="" />
        </div>
    ),
};
