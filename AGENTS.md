# AGENTS.md — Parlour AI Agent Guide

Detailed, per-part build conventions live in the **`build-component` skill** at
[`.claude/skills/build-component/`](.claude/skills/build-component/). When this file and the skill
disagree, the skill wins.

| Scope                            | Reference                                              |
| -------------------------------- | ------------------------------------------------------ |
| Building any part of a component | `.claude/skills/build-component/SKILL.md`              |
| `src/components/**/*.tsx`        | `.claude/skills/build-component/references/tsx.md`     |
| `**/*.scss`                      | `.claude/skills/build-component/references/styles.md`  |
| `**/*.stories.tsx`               | `.claude/skills/build-component/references/stories.md` |
| `**/Docs.mdx`                    | `.claude/skills/build-component/references/docs.md`    |

---

## Project overview

**@troychaplin/parlour-ui** — a token-driven React component library.

- **Build:** Vite library mode (ESM + CJS), TypeScript 6, pnpm
- **Runtime:** React 18+, SCSS + CSS custom properties (no Tailwind)
- **Testing:** Storybook 11 + Vitest + Playwright; axe a11y at `"error"` threshold
- **Tokens:** `@troychaplin/component2block` generates `src/styles/c2b/parlour-tokens.*` and `_parlour-variables.scss` from `c2b.config.json` — **never edit these files by hand**

---

## Common commands

```sh
pnpm dev                # regenerate tokens, then start Storybook on :6006
pnpm typecheck          # tsc --noEmit
pnpm lint               # ESLint over src/
pnpm lint:fix           # ESLint with --fix
pnpm test               # every Vitest project: unit tests plus all stories + axe
pnpm test:unit          # unit tests only (src/**/*.test.ts[x]), no browser needed
pnpm test:storybook     # all stories + axe a11y (requires Node 24+)
pnpm build              # Vite library build
pnpm c2b                # regenerate tokens + variables
pnpm size               # size budgets for the built JS and CSS (run after build)
pnpm format:check       # Prettier check over src/
```

**Before committing:** `pnpm typecheck && pnpm lint && pnpm test:storybook` must all pass. The
pre-commit hook runs lint-staged, `pnpm lint` and `pnpm typecheck`; the pre-push hook runs
`pnpm test:storybook`. CI runs all of these plus `format:check`, `test:unit`, `build` and `size`.

---

## Adding a new component

Follow the `build-component` skill. In short:

1. Create `src/components/Foo/` with `Foo.tsx`, `styles.scss`, `index.ts` (or `index.tsx`), `Foo.stories.tsx`, `Docs.mdx`
2. Add `export { Foo } from './components/Foo';` to `src/index.ts`
3. Add a `## [Unreleased]` entry to `CHANGELOG.mdx` with the `_Added_` prefix

`vite.config.components.ts` auto-discovers component directories that have an `index.ts` or `index.tsx` — no
config update needed, but a missing barrel file silently drops the component from the build.

---

## Code conventions

- **No React import** unless using its APIs directly (automatic JSX transform)
- **No empty fragments** — avoid `<></>` when a single root element works
- **`undefined` not `''`** for conditional `className` — prevents `class=""` in the DOM
- **Early returns** over ternaries for branching render logic
- **No dead code** — remove commented-out code; never leave `// TODO` stubs
- **BEM class prefix:** `parlour-` (e.g. `parlour-badge`, `parlour-badge--success`, `parlour-badge__icon`)
- **CSS tokens:** `var(--parlour--*)` — never hardcode colors, sizes, or font stacks
- **`'use client'`** as the first line of any component that uses React context, state or effects, `useLinkContext()` included — otherwise importing it in a Next.js Server Component fails. `scripts/vite-use-client.ts` keeps the directive on every built file that contains such a module

---

## SCSS

- All visual values from `--parlour--*` tokens — see `src/styles/c2b/parlour-tokens.css`
- Breakpoints via the generated SCSS mixins (CSS custom properties don't work in `@media`):

```scss
@use '../../styles/c2b/parlour-variables' as *;

@include above-tablet { ... }
```

Available: `above-mobile` / `below-mobile` (600px), `above-tablet` / `below-tablet` (768px), and
`only-tablet` (between the two).
`below-*` includes the breakpoint and `above-*` starts just past it, so a pair never overlaps.
The raw values are `$parlour-viewport-mobile` and `$parlour-viewport-tablet`.

Mobile-first: default styles target mobile; `above-*` mixins enhance upward.

---

## Storybook stories

Full conventions in `references/stories.md`. The rules that break things when ignored:

- **`tags: ['!autodocs']`** on every component with a `Docs.mdx` — `autodocs` is on globally in `.storybook/preview.ts`, so this opt-out is required
- **Render functions must be expression-bodied** — the `unwrapRender` source transform in `.storybook/preview.ts` regex-matches `render: (args) => <expr>`; a block body breaks the docs code panel
- **Inline `args`** inside the story object, never `Primary.args = {...}`
- **`argTypes` for every union prop**, options matching the TypeScript union exactly
- Shared content from `src/data/SampleContent.tsx` — `SingleParagraph`, `MultiParagraph`, `UnorderedList`, `OrderedList`

---

## LinkProvider

Components that render links should use `useLinkContext()` so consumers can swap in Next.js `Link`,
React Router `Link`, or a plain `<a>`. `react-hooks/static-components` can't tell the component from
context is stable, so disable it on the line above the JSX tag (not the hook call). The hook reads
React context, so the file starts with `'use client'`. See `references/tsx.md` for the nested-JSX
comment form:

```tsx
'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';

const LinkComponent = useLinkContext();

if (href) {
    // eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders
    return <LinkComponent href={href}>...</LinkComponent>;
}

return <span>...</span>;
```

---

## Accessibility (components)

- Spread ARIA / HTML attrs via `...rest` so consumers can override
- Interactive components must extend the appropriate element's HTMLAttributes (e.g., `React.ComponentPropsWithoutRef<'button'>`) so DOM events pass through
- A11y violations fail `pnpm test:storybook`; never disable `color-contrast` without fixing the underlying token

---

## Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). Add each entry as a list item under `## [Unreleased]` in `CHANGELOG.mdx`, one bullet per change, with no blank lines between them:

```
- _Added_ Brief description of what was added.
- _Changed_ Brief description of what changed.
- _Fixed_ Brief description of what was fixed.
```

Prefixes: `_Added_`, `_Changed_`, `_Fixed_`, `_Removed_`, `_Deprecated_`, `_Breaking_`, `_Security_`. Use `_Breaking_` for any change that makes consumers change their code. Before 1.0 that ships in a
minor release; from 1.0 on it needs a major version bump.

---

## Pull requests

PR descriptions follow `.github/pull_request_template.md`. `gh pr create --body` skips GitHub's
template, so read the file and fill in its sections yourself. Only tick checklist items that are
actually done.

---

## Key gotchas

- **Node 24** (see `.nvmrc`) — `engineStrict: true` in `pnpm-workspace.yaml` fails the install on any Node a dependency's `engines` excludes (e.g. `lint-staged` needs ≥22.22.1)
- **Stay on TypeScript 6** — TS 7.0 has no JS API, so typescript-eslint, Storybook docgen and the dts plugins in `pnpm build` break on it. Upgrade once TS 7.1 ships its API and those tools support it
- **Storybook source transform** — expression-bodied render functions only; block bodies break the docs code panel
- **CSS vars in media queries** — won't work; use the breakpoint mixins from `_parlour-variables.scss`
- **TS 6 side-effect imports** — `declare module '*.scss';` (no body) in `src/scss.d.ts`
- **Never run `--no-verify`** — husky hooks exist because bypassing them masked real bugs in the past
