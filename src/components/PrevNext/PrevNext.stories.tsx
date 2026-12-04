import type { Meta, StoryObj } from '@storybook/react-vite';
import { PrevNext } from './PrevNext';

const meta: Meta<typeof PrevNext> = {
    title: 'Components/Navigation/Prev Next',
    component: PrevNext,
    tags: ['!autodocs'],
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof PrevNext>;

export const Default: Story = {
    args: {
        prev: { href: '#drop-cap', label: 'Drop-cap' },
        next: { href: '#aside', label: 'Aside' },
        prevCaption: 'Previous',
        nextCaption: 'Next',
        label: 'More pages',
    },
};

export const NextOnly: Story = {
    args: {
        next: { href: '#install', label: 'Install' },
    },
};

export const PrevOnly: Story = {
    args: {
        prev: { href: '#upgrading', label: 'Upgrading from 1.x' },
    },
};

export const BlogPosts: Story = {
    args: {
        prev: { href: '#older', label: 'Building a token pipeline with c2b' },
        next: { href: '#newer', label: 'Why Parlour moved to Storybook 11' },
        prevCaption: 'Older post',
        nextCaption: 'Newer post',
        label: 'More posts',
    },
};
