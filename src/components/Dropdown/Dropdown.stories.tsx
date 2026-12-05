import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from './Dropdown';

const resourceLinks = (
    <ul>
        <li>
            <a href="#guides">Guides</a>
        </li>
        <li>
            <a href="#reference">API reference</a>
        </li>
        <li>
            <a href="#examples">Examples</a>
        </li>
        <li>
            <a href="#changelog">Changelog</a>
        </li>
    </ul>
);

const meta: Meta<typeof Dropdown> = {
    title: 'Components/Elements/Dropdown',
    component: Dropdown,
    tags: ['!autodocs'],
    argTypes: {
        align: {
            control: 'inline-radio',
            options: ['start', 'end'],
        },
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
type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {
    args: {
        label: 'Resources',
        align: 'start',
        children: resourceLinks,
    },
};

export const AlignEnd: Story = {
    args: {
        label: 'Resources',
        align: 'end',
        children: resourceLinks,
    },
    decorators: [
        (Story) => (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Story />
            </div>
        ),
    ],
};

export const InANav: Story = {
    render: () => (
        <nav aria-label="Example">
            <ul
                style={{
                    display: 'flex',
                    gap: 'var(--parlour--spacing-medium)',
                    alignItems: 'center',
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                    fontFamily: 'var(--parlour--font-family-inter-tight)',
                    fontSize: 'var(--parlour--font-size-small)',
                }}
            >
                <li>
                    <a href="#about">About</a>
                </li>
                <li>
                    <Dropdown label="Resources">{resourceLinks}</Dropdown>
                </li>
                <li>
                    <a href="#blog">Blog</a>
                </li>
            </ul>
        </nav>
    ),
};
