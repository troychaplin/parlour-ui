import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { siteNav, SimpleNav, SiteFrame } from './shared';

const meta: Meta = {
    title: 'Overview/Templates/Documentation',
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

// A missing page: no bar, no Toc, no prev/next
export const NotFound: Story = {
    render: () => (
        <SiteFrame nav={<SimpleNav chapters={siteNav} label="Site" />}>
            <HeroHeader prefix="404" title="Page not" titleAccent="found." />
            <p>
                That page doesn’t exist. Try the search in the sidebar, or go{' '}
                <a href="#overview">back to the overview</a>.
            </p>
        </SiteFrame>
    ),
};
