import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeroHeader } from '../../components/HeroHeader/HeroHeader';
import { MultiParagraph, UnorderedList } from '../../data/SampleContent';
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

// A resume page: sections of headings and lists, no Toc
export const ResumePage: Story = {
    render: () => (
        <SiteFrame
            nav={<SimpleNav chapters={siteNav} current="#experience" label="Site" />}
            breadcrumb={[{ href: '#summary', label: 'Resume' }, { label: 'Experience' }]}
            prev={{ href: '#summary', label: 'Summary' }}
            next={{ href: '#skills', label: 'Skills' }}
        >
            <HeroHeader prefix="01 · Resume" title="Experience" titleAccent="newest first." />
            {['Senior Developer, Studio', 'Developer, Agency'].map((role, index) => (
                <section key={role}>
                    <h2 id={`role-${index + 1}`}>{role}</h2>
                    <p>
                        <em>2020 – Present</em>
                    </p>
                    <MultiParagraph count={1} />
                    <UnorderedList />
                    <p>
                        <small>WordPress · React · TypeScript</small>
                    </p>
                </section>
            ))}
        </SiteFrame>
    ),
};
