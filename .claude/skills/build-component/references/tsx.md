# Building the component TSX

`src/components/ComponentName/ComponentName.tsx` — the implementation.

## Exports

Export both the props interface and the component as named exports:

```tsx
export interface ComponentNameProps { ... }

export const ComponentName = ({ ... }: ComponentNameProps) => { ... };
```

No default exports. The barrel `index.ts` re-exports both:

```ts
export { ComponentName } from './ComponentName';
export type { ComponentNameProps } from './ComponentName';
```

## Props

- Use `children: React.ReactNode` for wrapper components
- For polymorphic shapes, prefer a discriminated union over a pile of optional props that are
  only valid in certain combinations
- Use typed keys from `src/utils/propClasses.tsx` for shared prop options rather than redeclaring
  a union that already exists there

`propClasses.tsx` exports `maxWidthClasses`, `elementClasses`, `gridColumnClasses`, `colorClasses`,
`fontSizeClasses`, `spacingClasses`, `borderRadiusClasses`, `justifyClasses`, `flexJustifyClasses`,
`flexAlignClasses` and `backgroundColorClasses`. Derive the prop type from the map so the two can't
drift:

```tsx
import { backgroundColorClasses } from '../../utils/propClasses';

type colorKeys = keyof typeof backgroundColorClasses;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    color?: colorKeys;
}
```

## Class names

BEM with the `parlour-` prefix:

- Block: `parlour-component`
- Modifier: `parlour-component--modifier`
- Element: `parlour-component__element`

Build the string from the props, and use `undefined` rather than `''` for anything conditional so
no empty `class=""` reaches the DOM:

```tsx
const rootClasses = [
    'parlour-badge',
    `parlour-badge--${backgroundColorClasses[color]}`,
    status && `parlour-badge--${status}`,
    className,
]
    .filter(Boolean)
    .join(' ');

// conditional modifier on its own
className={reverse ? 'is-first' : undefined}
```

## Styles

Import the component's SCSS directly in the TSX — the build picks it up from there:

```tsx
import './styles.scss';
```

All visual values come from `--parlour--*` design tokens. See `references/styles.md`.

## Client components

Start the file with `'use client'` when the component uses React context, state or effects,
`useLinkContext()` included. Without it, importing the component in a Next.js Server Component
fails. The build reads the directive from the source and keeps it on every output file that holds
the component (`scripts/vite-use-client.ts`); components without it render on the server.

```tsx
'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';
```

## Subcomponents

Attach with `Object.assign` and set an explicit `displayName` on the wrapper:

```tsx
export const Column = Object.assign(ColumnWrapper, {
    Content: ColumnContent,
});
ColumnWrapper.displayName = 'Column';
```

## Accessibility

- **Spread `...rest`** so consumers can pass or override ARIA and HTML attributes
- **Interactive components must extend the underlying element's props** so DOM events pass
  through — e.g. `React.ComponentPropsWithoutRef<'button'>`, `React.AnchorHTMLAttributes<HTMLAnchorElement>`
- Never rely on colour alone to carry meaning; the text content must convey it too

## LinkProvider

Components that can render a link use `useLinkContext()` so the consumer's router component
(Next.js `Link`, React Router `Link`) is used, falling back to a plain `<a>`. The `eslint-disable`
comment is part of the pattern: `react-hooks/static-components` treats any value returned from a
call during render as a newly created component, so it can't see that the component from context
is stable. The rule reports at the JSX tag, so the comment goes on the line above
`<LinkComponent>`, not above the hook call (a comment there is flagged as an unused directive).
The hook reads React context, so the file is a client component:

```tsx
'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';

export const MyComponent = ({ href, ...rest }: MyComponentProps) => {
    const LinkComponent = useLinkContext();

    if (href) {
        return (
            // eslint-disable-next-line react-hooks/static-components -- injected via context
            <LinkComponent href={href} {...rest}>
                ...
            </LinkComponent>
        );
    }

    return <span {...rest}>...</span>;
};
```

When `<LinkComponent>` is nested inside other JSX, use the JSX comment form instead. A `//`
comment in JSX children renders as text:

```tsx
<p>
    {/* eslint-disable-next-line react-hooks/static-components -- injected via context */}
    <LinkComponent href="/">Home</LinkComponent>
</p>
```

Inside a callback, such as `.map()` over a list of links, the rule doesn't report at all, so leave
the directive off. ESLint would flag it there as an unused directive.

Note the early return rather than a ternary — that is the house style for branching renders.

## Worked example

Two short files cover most of this between them:

- `src/components/Badge/Badge.tsx`: a props interface extending `HTMLAttributes<HTMLSpanElement>`, a
  `propClasses`-derived key type, BEM classes built with `.filter(Boolean).join(' ')`, and `...rest`
  spread onto the root.
- `src/components/Card/CardLink.tsx`: `'use client'`, `useLinkContext()`, the
  `react-hooks/static-components` disable on the line above the JSX tag, and `...rest` reaching the
  link.
