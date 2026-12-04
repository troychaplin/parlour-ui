import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from './Breadcrumb';
import { DocsLayout } from '../DocsLayout/DocsLayout';
import { MultiParagraph } from '../../data/SampleContent';

const meta: Meta<typeof Breadcrumb> = {
    title: 'Components/Navigation/Breadcrumb',
    component: Breadcrumb,
    tags: ['!autodocs'],
    argTypes: {
        // The separator is a node, which the object control can only show as a raw React element
        separator: {
            control: 'text',
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
    args: {
        items: [
            { href: '#guide', label: 'Guide' },
            { href: '#blocks', label: 'Blocks' },
            { label: 'Pull-quote' },
        ],
    },
};

export const CustomSeparator: Story = {
    args: {
        separator: '›',
        items: [
            { href: '#home', label: 'Home' },
            { href: '#projects', label: 'Projects' },
            { label: 'Parlour' },
        ],
    },
};

export const LongTrail: Story = {
    decorators: [
        (Story) => (
            <div style={{ maxWidth: 'var(--parlour--layout-sidebar-medium)' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        items: [
            { href: '#guide', label: 'Guide' },
            { href: '#blocks', label: 'Blocks' },
            { href: '#text', label: 'Text blocks' },
            { href: '#quotes', label: 'Quotes' },
            { label: 'Pull-quotes that stay where you put them' },
        ],
    },
};

export const InDocsLayoutBar: Story = {
    parameters: {
        layout: 'fullscreen',
    },
    render: () => (
        <DocsLayout>
            <DocsLayout.Main>
                <DocsLayout.Bar>
                    <Breadcrumb
                        items={[
                            { href: '#guide', label: 'Guide' },
                            { href: '#blocks', label: 'Blocks' },
                            { label: 'Pull-quote' },
                        ]}
                    />
                </DocsLayout.Bar>
                <DocsLayout.Content>
                    <h1>Pull-quote</h1>
                    <MultiParagraph count={1} />
                </DocsLayout.Content>
            </DocsLayout.Main>
        </DocsLayout>
    ),
};
