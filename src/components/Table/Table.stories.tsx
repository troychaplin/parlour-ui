import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, type TableProps } from './Table';
import { TableHead } from './TableHead';
import { TableBody } from './TableBody';
import { TableFoot } from './TableFoot';
import { TableRow } from './TableRow';
import { TableHeader, type TableHeaderProps } from './TableHeader';
import { TableCell, type TableCellProps } from './TableCell';
import { Main } from '../Main/Main';
import { FlexGroup } from '../FlexGroup/FlexGroup';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';

const colorOptions = ['pale', 'light', 'medium', 'dark', 'white'] as const;
const radiusOptions = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const releases = [
    { version: '0.6.2', date: 'Nov 18, 2026', size: '24.6 kB', status: 'Released' },
    { version: '0.6.1', date: 'Oct 30, 2026', size: '24.1 kB', status: 'Released' },
    { version: '0.6.0', date: 'Oct 12, 2026', size: '23.9 kB', status: 'Released' },
    { version: '0.5.4', date: 'Sep 21, 2026', size: '22.8 kB', status: 'Deprecated' },
    { version: '0.5.3', date: 'Sep 2, 2026', size: '22.5 kB', status: 'Deprecated' },
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const downloads = [
    { name: 'Parlour UI', counts: [410, 452, 498, 530, 611, 640, 702, 755, 790, 842, 905, 960] },
    { name: 'Tokens', counts: [120, 133, 141, 150, 162, 170, 181, 190, 204, 213, 222, 240] },
    { name: 'Block theme', counts: [64, 70, 77, 81, 90, 96, 101, 112, 118, 125, 131, 140] },
];

const ReleaseHead = ({ sizeAlign = 'end' }: { sizeAlign?: TableHeaderProps['align'] }) => (
    <TableHead>
        <TableRow>
            <TableHeader>Version</TableHeader>
            <TableHeader>Date</TableHeader>
            <TableHeader align={sizeAlign}>Size</TableHeader>
        </TableRow>
    </TableHead>
);

const ReleaseBody = ({ sizeAlign = 'end' }: { sizeAlign?: TableCellProps['align'] }) => (
    <TableBody>
        {releases.map((release) => (
            <TableRow key={release.version}>
                <TableCell>{release.version}</TableCell>
                <TableCell>{release.date}</TableCell>
                <TableCell align={sizeAlign}>{release.size}</TableCell>
            </TableRow>
        ))}
    </TableBody>
);

// The Playground story's part args. Storybook passes a story's args to its one `component`, so
// each part's props are story-level args here and the Playground render hands them to the parts.
// Each has the part's prop name as its display `name`, which Docs.mdx's ControlTabs filters on.
type PlaygroundArgs = TableProps & {
    sizeAlign?: TableCellProps['align'];
    firstColumnScope?: TableHeaderProps['scope'] | 'none';
};

const meta: Meta<PlaygroundArgs> = {
    title: 'Components/Content/Table',
    component: Table,
    tags: ['!autodocs'],
    argTypes: {
        // Children are JSX, which the object control can only show as a raw React element
        children: {
            control: false,
        },
        caption: {
            control: 'text',
        },
        color: {
            control: 'inline-radio',
            options: colorOptions,
        },
        borderRadius: {
            control: 'inline-radio',
            options: radiusOptions,
        },
        maxHeight: {
            control: 'text',
        },
    },
    decorators: [
        (Story) => (
            <Main>
                <Story />
            </Main>
        ),
    ],
    parameters: {
        layout: 'fullscreen',
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
    args: {
        caption: 'Recent releases',
        hideCaption: false,
        striped: false,
        bordered: false,
        compact: false,
        stickyHeader: false,
        sizeAlign: 'end',
        firstColumnScope: 'none',
    },
    argTypes: {
        sizeAlign: {
            name: 'align',
            description: '`align` on the Size column’s TableHeader and TableCells',
            control: 'inline-radio',
            options: ['start', 'center', 'end'],
            table: { category: 'TableHeader / TableCell' },
        },
        firstColumnScope: {
            name: 'scope',
            description:
                'Renders each row’s first cell as a TableHeader with this `scope` (`none` keeps it a TableCell)',
            control: 'inline-radio',
            options: ['none', 'row'],
            table: { category: 'TableHeader' },
        },
    },
    render: (args) => (
        <Table
            caption={args.caption}
            hideCaption={args.hideCaption}
            color={args.color}
            striped={args.striped}
            bordered={args.bordered}
            compact={args.compact}
            stickyHeader={args.stickyHeader}
            maxHeight={args.maxHeight}
            borderRadius={args.borderRadius}
        >
            <ReleaseHead sizeAlign={args.sizeAlign} />
            <TableBody>
                {releases.map((release) => (
                    <TableRow key={release.version}>
                        {args.firstColumnScope === 'row' ? (
                            <TableHeader scope="row">{release.version}</TableHeader>
                        ) : (
                            <TableCell>{release.version}</TableCell>
                        )}
                        <TableCell>{release.date}</TableCell>
                        <TableCell align={args.sizeAlign}>{release.size}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    ),
};

export const Striped: Story = {
    render: () => (
        <Table caption="Recent releases" striped>
            <ReleaseHead />
            <ReleaseBody />
        </Table>
    ),
};

export const Bordered: Story = {
    render: () => (
        <Table caption="Recent releases" bordered>
            <ReleaseHead />
            <ReleaseBody />
        </Table>
    ),
};

export const Compact: Story = {
    render: () => (
        <Table caption="Recent releases" compact striped>
            <ReleaseHead />
            <ReleaseBody />
        </Table>
    ),
};

export const Colors: Story = {
    render: () => (
        <FlexGroup direction="column" gap="x-large">
            {colorOptions.map((color) => (
                <Table key={color} caption={`color="${color}"`} color={color} striped>
                    <ReleaseHead />
                    <ReleaseBody />
                </Table>
            ))}
        </FlexGroup>
    ),
};

export const WithFooter: Story = {
    render: () => (
        <Table caption="Monthly downloads, first quarter">
            <TableHead>
                <TableRow>
                    <TableHeader>Package</TableHeader>
                    {months.slice(0, 3).map((month) => (
                        <TableHeader key={month} align="end">
                            {month}
                        </TableHeader>
                    ))}
                </TableRow>
            </TableHead>
            <TableBody>
                {downloads.map((row) => (
                    <TableRow key={row.name}>
                        <TableHeader scope="row">{row.name}</TableHeader>
                        {row.counts.slice(0, 3).map((count, index) => (
                            <TableCell key={months[index]} align="end">
                                {count}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
            <TableFoot>
                <TableRow>
                    <TableHeader scope="row">Total</TableHeader>
                    {months.slice(0, 3).map((month, index) => (
                        <TableCell key={month} align="end">
                            {downloads.reduce((sum, row) => sum + row.counts[index], 0)}
                        </TableCell>
                    ))}
                </TableRow>
            </TableFoot>
        </Table>
    ),
};

export const StickyHeader: Story = {
    render: () => (
        <Table caption="Every release" stickyHeader maxHeight="20rem" striped color="white">
            <ReleaseHead />
            <TableBody>
                {[...releases, ...releases, ...releases, ...releases].map((release, index) => (
                    <TableRow key={`${release.version}-${index}`}>
                        <TableCell>{release.version}</TableCell>
                        <TableCell>{release.date}</TableCell>
                        <TableCell align="end">{release.size}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    ),
};

export const WideScroll: Story = {
    render: () => (
        <Table caption="Monthly downloads" style={{ minWidth: '60rem' }} bordered>
            <TableHead>
                <TableRow>
                    <TableHeader>Package</TableHeader>
                    {months.map((month) => (
                        <TableHeader key={month} align="end">
                            {month}
                        </TableHeader>
                    ))}
                </TableRow>
            </TableHead>
            <TableBody>
                {downloads.map((row) => (
                    <TableRow key={row.name}>
                        <TableHeader scope="row">{row.name}</TableHeader>
                        {row.counts.map((count, index) => (
                            <TableCell key={months[index]} align="end">
                                {count}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    ),
};

export const RichCells: Story = {
    render: () => (
        <Table caption="Release status">
            <TableHead>
                <TableRow>
                    <TableHeader>Version</TableHeader>
                    <TableHeader>Status</TableHeader>
                    <TableHeader align="end">Notes</TableHeader>
                </TableRow>
            </TableHead>
            <TableBody>
                {releases.map((release) => (
                    <TableRow key={release.version}>
                        <TableHeader scope="row">{release.version}</TableHeader>
                        <TableCell>
                            <Badge status={release.status === 'Released' ? 'success' : 'warning'}>
                                {release.status}
                            </Badge>
                        </TableCell>
                        <TableCell align="end">
                            <Button
                                text={`Read ${release.version} notes`}
                                href={`#release-${release.version}`}
                                isSmall
                                isOutline
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    ),
};
