import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import type { Plugin, Rolldown } from 'vite';

const sourceFile = /\.[cm]?[jt]sx?$/;
const directive = /^['"]use client['"]/;
const cache = new Map<string, boolean>();
const srcDir = resolve(import.meta.dirname, '../src');

const isProjectModule = (id: string): boolean =>
    !id.startsWith('\0') && !id.includes('/node_modules/') && id.startsWith(`${srcDir}/`);

// True when a source module starts with the 'use client' directive
export const isClientModule = (id: string): boolean => {
    if (!isProjectModule(id) || !sourceFile.test(id)) {
        return false;
    }

    let result = cache.get(id);

    if (result === undefined) {
        result = directive.test(readFileSync(id, 'utf8').trimStart());
        cache.set(id, result);
    }

    return result;
};

// Rolldown drops module-level directives when it bundles, but Next.js needs 'use client' at the top
// of every file that uses React context, or importing it from a Server Component fails. Put the
// directive back on each output chunk that contains a client module.
export const useClientDirective = (): Plugin => ({
    name: 'parlour:use-client',
    banner: (chunk) => (chunk.moduleIds.some(isClientModule) ? "'use client';" : ''),
});

// src/components/DocsNav/DocsNavItem.tsx -> DocsNav-DocsNavItem
const chunkName = (id: string): string =>
    relative(srcDir, id)
        .replace(/^components\//, '')
        .replace(/\.[^./]+$/, '')
        .replaceAll('/', '-');

// True when a client module imports this module, directly or through other modules
const isClientDependency = (
    id: string,
    ctx: Rolldown.ChunkingContext,
    seen = new Set<string>(),
): boolean => {
    if (seen.has(id)) {
        return false;
    }

    seen.add(id);

    return (ctx.getModuleInfo(id)?.importers ?? []).some(
        (importer) => isClientModule(importer) || isClientDependency(importer, ctx, seen),
    );
};

// Code splitting for a build with one entry per component. Each client module gets a chunk of its
// own, so the 'use client' banner only reaches that module and a compound component such as
// DocsNav stays a server module that imports its client parts. A compound has to stay server-side:
// Next.js can't read DocsNav.Item off a client reference. The server-safe modules a client module
// imports get chunks of their own as well. Left in the entry chunk, they'd make the client chunk
// import the entry that imports it, and the cycle would run Object.assign before its parts exist.
// That includes a client module's stylesheet, whose empty stub Vite drops once the CSS is extracted.
export const clientCodeSplitting: Rolldown.CodeSplittingOptions = {
    groups: [
        {
            name: (id) => (isClientModule(id) ? chunkName(id) : null),
            priority: 2,
            includeDependenciesRecursively: false,
        },
        {
            name: (id, ctx) =>
                isProjectModule(id) && isClientDependency(id, ctx) ? chunkName(id) : null,
            priority: 1,
            includeDependenciesRecursively: false,
        },
    ],
};
