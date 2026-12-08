import type { Rule, WpBlock } from 'block-runner';

// Containers Parlour renders that map to core/group. core/group's tagName supports every one but
// div, which is its default.
const groupTags = new Set(['div', 'header', 'footer', 'main', 'section', 'aside', 'article']);

// WordPress layout classes Parlour writes on its own markup. They become block attributes, so
// WordPress outputs them itself, rather than being kept as plain class names.
const alignClasses: Record<string, string> = { alignfull: 'full', alignwide: 'wide' };
export const wordpressClasses = new Set([
    ...Object.keys(alignClasses),
    'has-global-padding',
    'is-layout-constrained',
    'is-layout-flex',
    'is-layout-flow',
]);

// Every class Parlour rendered, minus the WordPress layout classes above. Block Runner keeps these
// on the blocks it emits, so Parlour's stylesheet still applies.
export const collectClasses = (html: string): string[] => {
    const classes = new Set<string>();
    for (const [, value] of html.matchAll(/class="([^"]*)"/g)) {
        for (const name of value.split(/\s+/)) {
            if (name && !wordpressClasses.has(name)) classes.add(name);
        }
    }
    return [...classes];
};

const groupAttrs = (node: Element): Record<string, unknown> => {
    const attrs: Record<string, unknown> = {};
    const tagName = node.tagName.toLowerCase();
    if (tagName !== 'div') attrs.tagName = tagName;
    if (node.id) attrs.anchor = node.id;
    for (const name of node.classList) {
        if (alignClasses[name]) attrs.align = alignClasses[name];
    }
    if (node.classList.contains('is-layout-constrained')) attrs.layout = { type: 'constrained' };
    return attrs;
};

// <Slot block="core/post-content" attrs={…} /> → that block
const slotRule: Rule = {
    id: 'parlour-slot',
    match: (node) => node.hasAttribute('data-wp-block'),
    emit: async (node, { wp }) =>
        wp.createBlock(
            node.getAttribute('data-wp-block') as string,
            JSON.parse(node.getAttribute('data-wp-attrs') ?? '{}'),
        ),
};

// The header's menu button only opens the nav popover. core/navigation draws its own mobile
// overlay button, so the source button is dropped.
const menuButtonRule: Rule = {
    id: 'parlour-menu-button',
    match: (node) => node.matches('button.parlour-site-header__menu-button'),
    emit: async () => null,
};

// <nav><ul><li><a> → core/navigation with one core/navigation-link per link
const navigationRule: Rule = {
    id: 'parlour-navigation',
    match: (node) => node.matches('nav[class*="parlour-"]') && node.querySelector('ul a') !== null,
    emit: async (node, { wp }) => {
        const links: WpBlock[] = [...node.querySelectorAll('ul a')].map((link) =>
            wp.createBlock('core/navigation-link', {
                label: link.textContent?.trim() ?? '',
                url: link.getAttribute('href') ?? '',
                kind: 'custom',
                isTopLevelLink: true,
            }),
        );
        const attrs: Record<string, unknown> = { overlayMenu: 'mobile' };
        const label = node.getAttribute('aria-label');
        if (label) attrs.ariaLabel = label;
        return wp.createBlock('core/navigation', attrs, links);
    },
};

// Any classed Parlour container → core/group, children converted as usual. This runs before
// Block Runner's built-in heuristics, which would otherwise unwrap `__inner`/`container` elements
// or turn `grid`/`card` containers into columns and drop their classes.
const containerRule: Rule = {
    id: 'parlour-container',
    match: (node) => groupTags.has(node.tagName.toLowerCase()) && node.classList.length > 0,
    emit: async (node, context) =>
        context.wp.createBlock('core/group', groupAttrs(node), await context.recurse(node)),
};

export const parlourRules: Rule[] = [slotRule, menuButtonRule, navigationRule, containerRule];
