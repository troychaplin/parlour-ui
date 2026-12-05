import type { Meta, StoryObj } from '@storybook/react-vite';
import { Article } from './Article';
import { Main } from '../Main/Main';
import { Container } from '../Container/Container';
import { LinkProvider, type LinkComponent } from '../LinkProvider';
import { ArticleData as data } from '../../data/ArticleData';
import { MultiParagraph } from '../../data/SampleContent';

const meta: Meta<typeof Article> = {
    title: 'Components/Template Parts/Article',
    component: Article,
    tags: ['!autodocs'],
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Article>;

export const Default: Story = {
    args: {
        children: 'Article HTML5 tag as component',
    },
};

export const WithMainAndContainer: Story = {
    render: () => (
        <Main>
            <Container>
                <Article>
                    <MultiParagraph count={2} />
                </Article>
            </Container>
        </Main>
    ),
};

// Straight in Main, as a post body: paragraphs keep the content width and the alignfull
// Container still runs edge to edge
export const ConstrainedInMain: Story = {
    name: 'Constrained in Main',
    render: () => (
        <Main>
            <Article isConstrained>
                <MultiParagraph count={2} />
                <h2>A heading in the post</h2>
                <MultiParagraph count={1} />
                <Container color="white" maxWidth="alignfull" contentWidth="aligncontent">
                    <MultiParagraph count={1} />
                </Container>
                <MultiParagraph count={1} />
            </Article>
        </Main>
    ),
};

export const ContentProp: Story = {
    name: 'Content as a Prop',
    args: {
        content: data,
    },
    render: (args) => (
        <Main>
            <Container>
                <Article {...args} />
            </Container>
        </Main>
    ),
};

// eslint-disable-next-line jsx-a11y/anchor-has-content -- children flows through {...props}
const PlainLink: LinkComponent = (props) => <a {...props} />;

// Shows the path it was given instead of leaving the story
const showPath = (href: string) => window.alert(`navigate("${href}")`);

const internalLinks = `
<h2 id="links">Links in an HTML string</h2>
<p>Read the <a href="/docs/install">install guide</a>, jump to <a href="#links">this section</a>, or visit <a href="https://example.com">another site</a>.</p>
`;

export const InternalLinks: Story = {
    render: () => (
        <LinkProvider component={PlainLink} navigate={showPath}>
            <Article content={internalLinks} />
        </LinkProvider>
    ),
};
