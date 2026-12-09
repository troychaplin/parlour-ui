# Contributing to Parlour

Thanks for helping out. This guide covers setup and the workflow. How to build a component's TSX,
styles, stories and docs is in [`AGENTS.md`](AGENTS.md) and the
[`build-component` skill](.claude/skills/build-component/SKILL.md), which apply to people and AI
agents alike.

## Setup

Parlour needs **Node 24** (see `.nvmrc`) and **pnpm**. `engineStrict` is on, so an older Node fails
the install.

```bash
nvm use
pnpm install

# First time only: the browser that runs the story tests
pnpm exec playwright install chromium

pnpm dev    # regenerates tokens, then starts Storybook at http://localhost:6006
```

## Day to day

| Command               | What it does                                                     |
| --------------------- | ---------------------------------------------------------------- |
| `pnpm dev`            | Regenerate tokens and start Storybook                            |
| `pnpm typecheck`      | TypeScript, no emit                                              |
| `pnpm lint`           | ESLint over `src/`                                               |
| `pnpm format`         | Prettier over `src/`                                             |
| `pnpm test:unit`      | Unit tests for pure logic (`src/**/*.test.ts[x]`)                |
| `pnpm test:storybook` | Every story in headless Chromium with axe at the error threshold |
| `pnpm build`          | The library build                                                |
| `pnpm size`           | Size budgets for the built JS and CSS (run after `pnpm build`)   |
| `pnpm c2b`            | Regenerate tokens after editing `c2b.config.json`                |

Design tokens live in `c2b.config.json`. Never edit `src/styles/c2b/`; it is generated.

## Hooks and CI

- **pre-commit:** lint-staged formats and fixes the staged files, then `pnpm lint` and
  `pnpm typecheck` run.
- **pre-push:** `pnpm test:storybook`.
- **CI** on every pull request: lint, `format:check`, typecheck, unit tests, build, size, the Storybook build,
  and the story tests.

Never skip the hooks with `--no-verify`.

## Accessibility

Every story is checked with axe, and a violation fails the build. Don't disable `color-contrast` to
get past it; fix the token or the design. See the Accessibility page in Storybook for the rare
exceptions.

## Changelog and pull requests

- Add a bullet under `## [Unreleased]` in `CHANGELOG.mdx`, starting with `_Added_`, `_Changed_`,
  `_Fixed_`, `_Removed_`, `_Deprecated_`, `_Breaking_` or `_Security_`. Use `_Breaking_` whenever
  consumers have to change their code.
- Fill in the sections of `.github/pull_request_template.md`, and only tick the checklist items you
  actually did.
- Releases are cut by the maintainer with `pnpm release <version>`, which updates the changelog,
  bumps the version and tags; pushing the tag publishes to npm.

## Reporting issues

Open an issue at <https://github.com/troychaplin/parlour-ui/issues>. Label accessibility bugs
`accessibility`; they are treated as priority.
