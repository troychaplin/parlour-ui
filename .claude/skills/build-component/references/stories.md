# Building the component stories

`src/components/ComponentName/ComponentName.stories.tsx` — the Storybook entry, and the source
for every `<Canvas>` in `Docs.mdx`.

## Meta shape

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Component } from './Component';

const meta: Meta<typeof Component> = {
    title: 'Components/Category/Component',
    component: Component,
    tags: ['!autodocs'],
    argTypes: {
        // one entry per union-typed prop
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Component>;
```

**`tags: ['!autodocs']` when the component has a `Docs.mdx`** — which is every component. The tag
suppresses Storybook's auto-generated docs page so the authored one is the only docs entry.
`autodocs` is on globally in `.storybook/preview.ts`, so this opt-out is required, not optional.

## Title taxonomy

| Prefix                        | Usage                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `Components/Template Parts/*` | Page frame (Article, Aside, Body, Info Bar, Main, Site Footer, Site Header)  |
| `Components/Layout/*`         | Structural wrappers (Column, Container, Docs Layout, Flex Group, Grid Group) |
| `Components/Elements/*`       | Atomic UI (Badge, Brand Icon, Button, Button Group, Dropdown, Icon)          |
| `Components/Cards/*`          | `Card` and the design cards built on it (Card, Project Card)                 |
| `Components/Content/*`        | Content display (Code Block, Content List, Figure, Post Meta, Quote)         |
| `Components/Headers/*`        | Page and section headings (Hero Header, Section Header)                      |
| `Components/Navigation/*`     | Wayfinding (Breadcrumb, Docs Nav, Docs Search, Docs Toc, Pagination)         |
| `Components/Utilities/*`      | Behavioural / non-visual (Link Provider, Skip Link)                          |
| `Overview/Templates/*`        | Full-page compositions                                                       |

Add a new category only when none of these fits, and add it to `storySorts` in
`.storybook/main.ts` and as a comment group in `src/index.ts` at the same time.

A component that sits inside `Main` and changes from page to page is Content; one that frames
every page, like `Main` itself or a site header, is a Template Part. The title's category must
match the comment the component is exported under in `src/index.ts`.

Multi-word component names are spaced in the title: `Components/Elements/Button Group`. The
spacing changes the docs id (`components-elements-button-group--docs`), so update any links to it.

**Design cards** are separate components, each in its own folder (`ProjectCard/`, not
`Card.Project`), that render `<Card>` for the surface and add their own inner layout. That keeps
each design out of every `Card` import, and keeps `'use client'` off `Card` when a design links
through `LinkProvider`. Give a design's props `Omit<CardProps, 'children'>` so the surface props
pass through. When a second design needs a part the first already has, such as an eyebrow or the
full-card link, extract it then: an SCSS mixin for visual parts, or a small component for parts
with behaviour.

## Args

Inline `args` inside the story object. Never the external-assignment pattern:

```tsx
// Correct
export const Default: Story = {
    args: {
        children: 'Badge',
        color: 'dark',
    },
};

// Wrong
export const Default: Story = {};
Default.args = { children: 'Badge' };
```

Omit `args: {}` entirely when a story doesn't need args. Omit args that just restate a default,
unless showing the default is the point of that story.

## Controls (argTypes)

Define `argTypes` for every union-typed prop, or Storybook renders a free-text input instead of a
dropdown.

- `'inline-radio'` for small option sets (2–4)
- `'select'` for larger sets
- Options must match the TypeScript union exactly

```tsx
argTypes: {
    color: {
        control: 'select',
        options: ['white', 'light', 'medium', 'dark', 'pale'],
    },
    status: {
        control: 'inline-radio',
        options: ['success', 'info', 'warning', 'error'],
    },
},
```

When a story maps over the same option set, hoist it to a `const ... as const` above `meta` and
use it for both the `argTypes` options and the map — one source of truth.

## Compound components

When a component is built from separately exported parts (`ContentList` and `ContentListItem`,
`ContentListTitle`…), a story's args only reach the one `component` in `meta`. Give the parts
editable controls in a `Playground` story, and split them into a tab per part in the docs:

- **Don't use `meta.subcomponents`.** Storybook renders its tabs read-only by design, so they sit
  empty or uneditable next to the real controls.
- **Part args on the Playground story.** Key each part prop by part (`indexVariant`, `labelColor`)
  so the keys stay unique. Give each one `name` (the part's prop name, e.g. `'variant'`), a
  `description` and `table: { category: 'PartName' }`, so the canvas Controls panel groups them by
  part. Type them by widening the meta args, `Meta<ComponentProps & PlaygroundArgs>`, using the
  parts' prop types (`ContentListIndexProps['variant']`). Declare the part `argTypes` on the
  Playground story only. A part with only children can still get a `show…` boolean that adds or
  removes it.
- **Tabs in `Docs.mdx`.** Render `ControlTabs` from `.storybook/blocks/ControlTabs` in place of
  `<Controls>`, one tab per component that has a Playground control. Each tab's `include` lists arg
  display names. Storybook's `include` matches the `name` (or the key when there's no `name`), so
  every name in the story must be unique: two parts can't both use `name: 'variant'`.

```mdx
import { ControlTabs } from '../../../.storybook/blocks/ControlTabs';

<ControlTabs
    of={ContentListStories.Playground}
    tabs={[
        { label: 'ContentList', include: ['as', 'size'] },
        { label: 'ContentListIndex', include: ['variant'] },
    ]}
/>
```

In the Playground render, pass the main component's props explicitly (`size={args.size}`) rather
than `{...args}`. Spreading would put the part args on the DOM as unknown attributes. Keep the
parameter a plain `(args)`: the `unwrapRender` regex doesn't match a destructured parameter.

`src/components/ContentList/` is the worked example.

The docgen plugin builds its TypeScript program when Storybook starts, so files created while it's
running get no props tables. Restart Storybook after adding a component.

## Layout

`.storybook/preview.ts` sets `layout: 'padded'` globally: the story fills the canvas width inside
a 1rem gutter. Override it in the meta `parameters` only when the component needs something else:

- **`fullscreen`** — the story wraps its content in `Main` or renders a full-bleed section. See
  [Decorators](#decorators).
- **`centered`** — the component is small and inline, like `Button`. Never use it for a block-level
  component: it shrinks the story to the width of its content, which hides the component's real
  width and makes alignment props look broken.

## Render functions — expression body only

`.storybook/preview.ts` runs an `unwrapRender` source transform that regex-matches
`{ render: (args) => <expr> }` to strip the wrapper from the docs code panel. **A block body
breaks the transform** and the panel shows the raw story object.

```tsx
// Correct — expression body
render: (args) => (
    <Container>
        <Component {...args} />
    </Container>
);

// Wrong — block body
render: (args) => {
    const computed = args.foo ?? 'default';
    return <Component {...args} computed={computed} />;
};
```

Need a derived value? Compute it inline in the JSX with a ternary, or hoist it above the story.

Only add `render` when you need custom wrapping or conditional composition. If the story is just
`<Component {...args} />` with args, omit `render` — Storybook generates it.

## Decorators

Use meta-level `decorators` when a component needs a layout wrapper to render correctly but that
wrapper shouldn't appear in the docs code examples:

```tsx
const meta: Meta<typeof Component> = {
    decorators: [
        (Story) => (
            <Main>
                <Story />
            </Main>
        ),
    ],
    parameters: {
        layout: 'fullscreen',
        controls: { sort: 'requiredFirst' },
    },
};
```

- **Pair with `layout: 'fullscreen'`** — components needing `Main` are typically full-width, and
  Storybook's default padding fights `is-layout-constrained` sizing
- **Decorator, not `render`** — `render` output appears in the code panel; decorator output does not
- **Keep `render` for story-specific composition** — when individual stories need different
  surrounding elements (sibling paragraphs for a float demo, say), use `render` for those and let
  the decorator handle the shared outer wrapper

## Shared story content

Use the helpers in `src/data/SampleContent.tsx` instead of inlining lorem ipsum. Exports:
`SingleParagraph`, `MultiParagraph`, `UnorderedList`, `OrderedList`.

```tsx
import { MultiParagraph } from '../../data/SampleContent';

render: () => (
    <Container>
        <MultiParagraph count={2} />
    </Container>
);
```

Fixture data for richer stories lives alongside it in `src/data/` (`ArticleData.ts`, `ImageData.ts`,
`NewsData.ts`, `PostData.ts`, `ProjectData.ts` and others). It is excluded from the published types.

## Accessibility

A11y is configured as `test: 'error'` globally in `.storybook/preview.ts` — violations fail
`pnpm test:storybook`, they don't just warn.

- **Never disable a rule globally**
- **Never disable `color-contrast`** — fix the underlying token instead
- Disable a specific rule per-story only when the violation is an artefact of story structure
  rather than the component:

```tsx
parameters: {
    a11y: {
        config: {
            rules: [{ id: 'landmark-complementary-is-top-level', enabled: false }],
        },
    },
},
```

When a story can't pass axe for architectural reasons — `<Body>` renders a `<body>` inside
Storybook's wrapping `<div>`, for instance — opt out entirely:

```tsx
tags: ['!autodocs', '!test'],
parameters: {
    a11y: { test: 'off' },
},
```

`!test` skips the story in `pnpm test:storybook` while keeping it visible in Storybook dev.

## Worked example

`src/components/Badge/Badge.stories.tsx` shows the hoisted-options pattern, `!autodocs`, `select`
controls, inline args, and expression-bodied `render` stories that map over the option sets.
