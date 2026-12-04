import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { icons, type IconName } from './icons';

const iconNames = Object.keys(icons) as IconName[];

const meta: Meta<typeof Icon> = {
    title: 'Components/Elements/Icon',
    component: Icon,
    tags: ['!autodocs'],
    argTypes: {
        name: {
            control: 'select',
            options: iconNames,
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
    args: {
        name: 'search',
        label: 'Search',
        style: { fontSize: 'var(--parlour--font-size-2-x-large)' },
    },
};

export const AllIcons: Story = {
    render: () => (
        <ul
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(8rem, 1fr))',
                gap: 'var(--parlour--spacing-large)',
                padding: 0,
                listStyle: 'none',
            }}
        >
            {iconNames.map((name) => (
                <li
                    key={name}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 'var(--parlour--spacing-x-small)',
                        fontSize: 'var(--parlour--font-size-small)',
                    }}
                >
                    <Icon name={name} style={{ fontSize: 'var(--parlour--font-size-x-large)' }} />
                    <code>{name}</code>
                </li>
            ))}
        </ul>
    ),
};

export const InText: Story = {
    render: () => (
        <p>
            <a href="#next">
                Next page <Icon name="arrow-right" style={{ verticalAlign: '-0.125em' }} />
            </a>
        </p>
    ),
};
