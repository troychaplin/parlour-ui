import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/Table';

// A real docs page, trimmed from troychaplin.work's Block Finder docs and built the way its
// markdown renders: headings, paragraphs, lists, code blocks and tables as siblings inside one
// Article. It covers every pairing the page uses (heading then table, heading then heading, code
// then table, table then paragraph and so on), so the prose spacing can be judged in one place.

const DataTable = ({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) => (
    <Table>
        <TableHead>
            <TableRow>
                {head.map((cell) => (
                    <TableHeader key={cell}>{cell}</TableHeader>
                ))}
            </TableRow>
        </TableHead>
        <TableBody>
            {rows.map((row, i) => (
                <TableRow key={i}>
                    {row.map((cell, j) => (
                        <TableCell key={j}>{cell}</TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    </Table>
);

const CodeDataResponse = `[
  {
    "id": 42,
    "title": "Sample Page",
    "source": "post",
    "status": "publish",
    "count": 5,
    "nested_count": 2
  }
]`;

const CodeDataSourcesFilter = `// Never search templates.
add_filter( 'block_finder_sources', function ( $sources, $block ) {
    return array_diff( $sources, [ 'templates' ] );
}, 10, 2 );`;

export const BlockFinderDocs = () => (
    <>
        <p>
            Block Finder answers a question WordPress doesn&apos;t:{' '}
            <strong>where is this block used?</strong> Pick any core or custom block and it searches
            posts, patterns, templates, template parts and widgets. For each match you get the
            number of uses, how many of those are nested inside other blocks, and a link to edit it.
        </p>
        <p>It&apos;s built for anyone who looks after a block-based site:</p>
        <ul>
            <li>
                <strong>Before you remove a plugin</strong>, see which pages still use its blocks.
            </li>
            <li>
                <strong>Before you change a block</strong>, find every page you need to check.
            </li>
            <li>
                <strong>In CI or scripts</strong>, use WP-CLI to fail a build when a deprecated
                block turns up.
            </li>
        </ul>

        <h2 id="requirements">Requirements</h2>
        <DataTable
            head={['Requirement', 'Version']}
            rows={[
                ['WordPress', '6.7 or later (tested up to 7.2)'],
                ['PHP', '8.0 or later'],
                ['Abilities API', 'WordPress 6.9 or later (optional)'],
            ]}
        />

        <h2 id="installation">Installation</h2>
        <ol>
            <li>
                In your dashboard, go to <strong>Plugins → Add New</strong>.
            </li>
            <li>Search for “Block Finder”.</li>
            <li>Install and activate it.</li>
        </ol>
        <p>Or install it with WP-CLI:</p>
        <CodeBlock
            code="wp plugin install block-finder --activate"
            data-language="bash"
            borderRadius="md"
        />
        <p>
            The <strong>Block Finder</strong> widget then appears on the dashboard. You can drag it
            anywhere on the dashboard, or hide it from <strong>Screen Options</strong>.
        </p>

        <h2 id="finding-a-block">Finding a block</h2>
        <p>There are three ways in. All three run the same search.</p>
        <h3 id="from-the-dashboard">From the dashboard</h3>
        <p>The dashboard widget is the full search form:</p>
        <ol>
            <li>
                <strong>Block</strong>: start typing to pick from every registered block, hidden
                blocks included.
            </li>
            <li>
                <strong>Search in</strong>: pick the sources to look through (see{' '}
                <a href="#where-it-looks">Where it looks</a>).
            </li>
            <li>
                Select <strong>Find Block</strong>.
            </li>
        </ol>
        <h3 id="from-the-command-palette">From the command palette</h3>
        <p>
            Press <kbd>⌘K</kbd> (<kbd>Ctrl+K</kbd> on Windows) and run{' '}
            <strong>Find block usage</strong>. In the post and site editors this opens the same
            modal. Anywhere else in wp-admin, it takes you to the dashboard widget.
        </p>

        <h2 id="where-it-looks">Where it looks</h2>
        <DataTable
            head={['Source', "What's searched", 'Notes']}
            rows={[
                ['Posts', 'Every public post type that supports the editor', 'Includes pages'],
                [
                    'Templates',
                    "Templates from the active theme and any you've edited",
                    <>
                        Block themes only. Requires <code>edit_theme_options</code>
                    </>,
                ],
                ['Widgets', 'Block widgets in sidebars', 'Classic themes only'],
            ]}
        />
        <p>
            You only see results you&apos;re allowed to edit. An author who searches won&apos;t see
            other people&apos;s drafts.
        </p>

        <h2 id="narrowing-a-search">Narrowing a search</h2>
        <h3 id="styles-and-variations">Styles and variations</h3>
        <ul>
            <li>
                <strong>Block style</strong> finds only uses with a particular style, such as the
                Outline style of a Button.
            </li>
            <li>
                <strong>Block variation</strong> finds only uses of a particular variation, such as
                the YouTube variation of the Embed block.
            </li>
        </ul>
        <p>
            Many core variations exist only in the editor and are never saved with the block, so
            there&apos;s nothing to search for.
        </p>

        <h2 id="wp-cli">WP-CLI</h2>
        <p>The same search is available as a WP-CLI command, for scripts, audits and CI.</p>
        <CodeBlock
            code="wp block-finder search <block> [options]"
            data-language="bash"
            borderRadius="md"
        />
        <DataTable
            head={['Option', 'Default', 'Description']}
            rows={[
                [
                    <code key="o">--post-type=&lt;slug&gt;</code>,
                    'all',
                    'Search only this post type',
                ],
                [
                    <code key="o">--post-status=&lt;list&gt;</code>,
                    <code key="d">publish</code>,
                    <>
                        Comma-separated: <code>publish</code>, <code>draft</code>,{' '}
                        <code>pending</code>, <code>future</code>, <code>private</code>
                    </>,
                ],
                [
                    <code key="o">--format=&lt;format&gt;</code>,
                    <code key="d">table</code>,
                    <>
                        <code>table</code>, <code>json</code>, <code>csv</code>, <code>count</code>{' '}
                        or <code>ids</code>
                    </>,
                ],
            ]}
        />
        <h3 id="examples">Examples</h3>
        <p>Export every page that uses the Cover block:</p>
        <CodeBlock
            code="wp block-finder search core/cover --post-type=page --format=csv > cover-blocks.csv"
            data-language="bash"
            borderRadius="md"
        />
        <p>Fail a CI job if a deprecated block is still in use:</p>
        <CodeBlock
            code={'test "$(wp block-finder search my-plugin/old-hero --format=count)" -eq 0'}
            data-language="bash"
            borderRadius="md"
        />

        <h2 id="rest-api">REST API</h2>
        <CodeBlock
            code="GET /wp-json/block-finder/v2/usage?block=core/heading"
            data-language="http"
            borderRadius="md"
        />
        <p>
            Requests must be authenticated and need the <code>edit_posts</code> capability.
        </p>
        <h3 id="response">Response</h3>
        <CodeBlock code={CodeDataResponse} data-language="json" borderRadius="md" />
        <DataTable
            head={['Field', 'Description']}
            rows={[
                [<code key="f">id</code>, 'Post ID, template ID, pattern name or widget ID'],
                [<code key="f">count</code>, 'Total uses of the block'],
                [<code key="f">nested_count</code>, 'Uses inside another block'],
            ]}
        />

        <h2 id="developer-hooks">Developer hooks</h2>
        <h3 id="block-finder-sources">
            <code>block_finder_sources</code>
        </h3>
        <p>
            Filters the sources searched for a block. It runs before each new search, not on cached
            results.
        </p>
        <CodeBlock code={CodeDataSourcesFilter} data-language="php" borderRadius="md" />

        <h2 id="faq">FAQ</h2>
        <h3 id="synced-patterns">Does it find blocks inside synced patterns?</h3>
        <p>
            Yes. Include <strong>Patterns</strong> in the search to see the pattern itself. Tick{' '}
            <strong>Include indirect uses</strong> to also see every post that uses that pattern.
        </p>
        <h3 id="nested">What does “nested” mean?</h3>
        <p>
            A nested use is one inside another block, such as a Heading inside a Group. The{' '}
            <strong>Location</strong> column shows the full path.
        </p>

        <h2 id="upgrading">Upgrading to 2.x</h2>
        <ul>
            <li>
                <strong>2.0.1</strong> fixes a fatal error in 2.0.0. Update if you&apos;re on 2.0.0.
            </li>
            <li>
                <strong>2.0.0</strong> requires WordPress 6.7 or later and removes the v1 REST
                endpoint.
            </li>
        </ul>
    </>
);
