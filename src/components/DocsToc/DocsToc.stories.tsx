import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocsToc } from './DocsToc';
import { DocsTocData } from '../../data/DocsTocData';
import { MultiParagraph } from '../../data/SampleContent';

const meta: Meta<typeof DocsToc> = {
    title: 'Components/Navigation/Docs Toc',
    component: DocsToc,
    tags: ['!autodocs'],
    // Toc width, so the list isn't stretched across the canvas. The scroll-spy story sets its own
    // layout instead.
    decorators: [
        (Story, context) =>
            context.parameters.isFullWidth ? (
                <Story />
            ) : (
                <div style={{ maxWidth: 'var(--parlour--layout-sidebar-small)' }}>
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
type Story = StoryObj<typeof DocsToc>;

export const Default: Story = {
    args: {
        items: DocsTocData,
        title: 'On this page',
        isCollapsible: false,
    },
};

export const Collapsible: Story = {
    args: {
        items: DocsTocData,
        isCollapsible: true,
    },
};

export const ScrollSpy: Story = {
    parameters: {
        isFullWidth: true,
    },
    decorators: [
        (Story) => (
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) var(--parlour--layout-sidebar-small)',
                    gap: 'var(--parlour--spacing-2-x-large)',
                    alignItems: 'start',
                }}
            >
                <Story />
            </div>
        ),
    ],
    render: () => (
        <>
            <div>
                <h2 id="add">Add a pull-quote</h2>
                <MultiParagraph count={3} />
                <h2 id="style">Style it from theme.json</h2>
                <MultiParagraph count={2} />
                <h3 id="colours">Colours</h3>
                <MultiParagraph count={2} />
                <h3 id="spacing">Spacing</h3>
                <MultiParagraph count={2} />
                <h2 id="align">Alignment</h2>
                <MultiParagraph count={4} />
            </div>
            <DocsToc items={DocsTocData} style={{ position: 'sticky', top: '1rem' }} />
        </>
    ),
};
