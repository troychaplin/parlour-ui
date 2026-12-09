// Builds an experimental WordPress block theme from Parlour components with Block Runner.
// Each part and template in wordpress/theme/ is rendered to HTML, converted to block markup,
// and written to dist/block-theme/parlour/ with Parlour's theme.json data and one stylesheet.
// Run `pnpm build` first: the theme reuses dist/wordpress/, dist/components/ and dist/fonts/.
//
// component2block is the single source of the design tokens:
// - theme.json is c2b's theme-parlour.json with wordpress/theme/theme.config.ts merged on top
//   (template parts and theme overrides). Parlour's presets are the theme's own, so Global Styles
//   and style variations can change them.
// - assets/theme.css is modern-normalize, then block-theme.css, which reads every token through
//   the theme.json presets and custom values (c2b's parlour-tokens.wp.css) so Global Styles
//   changes reach the components, then the styles of only the components the theme renders.
// - Fonts load from theme.json's fontFace entries alone.

import { execFile } from 'node:child_process';
import { access, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { convert, type Rule } from 'block-runner';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const themeSrc = join(root, 'wordpress/theme');
const libraryJsonPath = join(root, 'dist/wordpress/theme-parlour.json');
const normalizePath = join(root, 'node_modules/modern-normalize/modern-normalize.css');

// What goes into the theme, by theme file → source module
const documents = [
    { file: 'parts/header.html', source: 'parts/header.tsx' },
    { file: 'parts/footer.html', source: 'parts/footer.tsx' },
    { file: 'templates/index.html', source: 'templates/index.tsx' },
];

const required = [
    libraryJsonPath,
    join(root, 'dist/wordpress/block-theme.css'),
    join(root, 'dist/components'),
    join(root, 'dist/fonts'),
];

for (const path of required) {
    try {
        await access(path);
    } catch {
        console.error(`Missing ${path.replace(`${root}/`, '')}. Run \`pnpm build\` first.`);
        process.exit(1);
    }
}

interface ThemeConfig {
    slug: string;
    name: string;
    version: string;
    description: string;
    requiresAtLeast: string;
    templateParts: Array<{ name: string; title: string; area: string }>;
    themeJson: Record<string, unknown>;
}

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

// Theme overrides on top of theme-parlour.json: objects merge key by key, anything else (preset
// arrays included) is replaced
const mergeJson = (base: Json, over: Json): Json => {
    const merged: Json = { ...base };
    for (const [key, value] of Object.entries(over)) {
        merged[key] =
            isObject(value) && isObject(merged[key]) ? mergeJson(merged[key], value) : value;
    }
    return merged;
};

// parlour-site-header__branding → SiteHeader
const componentName = (className: string): string =>
    className
        .slice('parlour-'.length)
        .split(/__|--/)[0]
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');

// The styles of each component the theme's markup uses, in name order. Classes that name no
// component in dist/components/ (parlour-layout and other utilities) are skipped.
const usedComponentsCss = async (html: string[]): Promise<{ names: string[]; css: string }> => {
    const names = new Set<string>();
    for (const markup of html) {
        for (const [, value] of markup.matchAll(/class="([^"]*)"/g)) {
            for (const name of value.split(/\s+/)) {
                if (name.startsWith('parlour-')) names.add(componentName(name));
            }
        }
    }

    const used: string[] = [];
    const css: string[] = [];
    for (const name of [...names].sort()) {
        try {
            css.push(await readFile(join(root, 'dist/components', name, 'styles.css'), 'utf8'));
            used.push(name);
        } catch {
            // Not a component
        }
    }
    return { names: used, css: css.join('\n') };
};

// Vite loads the theme source so the components' SCSS imports resolve as they do in Storybook
const vite = await createServer({
    configFile: false,
    root,
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
});

let failed = false;

try {
    const { themeConfig } = (await vite.ssrLoadModule(join(themeSrc, 'theme.config.ts'))) as {
        themeConfig: ThemeConfig;
    };
    const { parlourRules, collectClasses } = (await vite.ssrLoadModule(
        join(themeSrc, 'rules.ts'),
    )) as { parlourRules: Rule[]; collectClasses: (html: string) => string[] };

    const outDir = join(root, 'dist/block-theme', themeConfig.slug);
    await rm(outDir, { recursive: true, force: true });

    // Every part needs its templateParts entry, or WordPress files it under no area
    const declaredParts = new Set(themeConfig.templateParts.map(({ name }) => name));
    const undeclared = documents
        .filter(({ file }) => file.startsWith('parts/'))
        .map(({ file }) => file.slice('parts/'.length, -'.html'.length))
        .filter((name) => !declaredParts.has(name));
    if (undeclared.length > 0) {
        throw new Error(
            `Add ${undeclared.join(', ')} to templateParts in wordpress/theme/theme.config.ts.`,
        );
    }

    // theme.json first: Block Runner matches presets against it while converting
    const libraryJson = JSON.parse(await readFile(libraryJsonPath, 'utf8')) as Json;
    const themeJson = mergeJson(libraryJson, {
        ...themeConfig.themeJson,
        templateParts: themeConfig.templateParts,
    });
    const themeJsonPath = join(outDir, 'theme.json');
    await mkdir(outDir, { recursive: true });
    await writeFile(themeJsonPath, `${JSON.stringify(themeJson, null, 4)}\n`);
    console.log('  ✓ theme.json');
    const rendered: string[] = [];

    for (const { file, source } of documents) {
        const module = (await vite.ssrLoadModule(join(themeSrc, source))) as {
            default: ComponentType;
        };
        const html = renderToStaticMarkup(createElement(module.default));
        const report = await convert(html, {
            config: { rules: { custom: parlourRules } },
            preserveSourceClasses: collectClasses(html),
            styling: 'strict',
            strict: true,
            themeJson: themeJsonPath,
        });

        // Informational findings keep a warning status, so only count real warnings
        const problems = report.items.filter(
            (item) => item.status !== 'valid' && item.severity !== 'info',
        );
        for (const item of problems) {
            console.error(`  ✗ ${file}: [${item.status}] ${item.block ?? ''} ${item.reason ?? ''}`);
        }
        if (!report.ok || problems.length > 0 || !report.output) {
            failed = true;
            continue;
        }

        await mkdir(dirname(join(outDir, file)), { recursive: true });
        await writeFile(join(outDir, file), `${report.output.trim()}\n`);
        rendered.push(report.output);
        console.log(`  ✓ ${file}`);
    }

    if (failed) {
        throw new Error('Block Runner could not convert every document cleanly.');
    }

    await writeFile(
        join(outDir, 'style.css'),
        `/*
Theme Name: ${themeConfig.name}
Description: ${themeConfig.description}
Version: ${themeConfig.version}
Requires at least: ${themeConfig.requiresAtLeast}
License: GPL-2.0-or-later
Text Domain: ${themeConfig.slug}
*/
`,
    );
    console.log('  ✓ style.css');

    await writeFile(
        join(outDir, 'functions.php'),
        `<?php
/**
 * ${themeConfig.name} theme setup.
 *
 * Generated by parlour-ui scripts/build-block-theme.ts. Do not edit by hand.
 */

add_action( 'after_setup_theme', function () {
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/theme.css' );
} );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( '${themeConfig.slug}-theme', get_theme_file_uri( 'assets/theme.css' ), array(), wp_get_theme()->get( 'Version' ) );
} );
`,
    );
    console.log('  ✓ functions.php');

    // One stylesheet: the reset, preset-mapped tokens and global styles, then the styles of the
    // components the markup uses. Plus the font files theme.json's fontFace entries point
    // at (file:./assets/fonts/…).
    const components = await usedComponentsCss(rendered);
    const themeCss = [
        await readFile(normalizePath, 'utf8'),
        await readFile(join(root, 'dist/wordpress/block-theme.css'), 'utf8'),
        components.css,
    ].join('\n');
    await mkdir(join(outDir, 'assets'), { recursive: true });
    await writeFile(join(outDir, 'assets/theme.css'), themeCss);
    await cp(join(root, 'dist/fonts'), join(outDir, 'assets/fonts'), { recursive: true });
    console.log(`  ✓ assets/ (components: ${components.names.join(', ')})`);

    // Block Runner's theme check: theme.json schema, and part, pattern and preset references
    const cli = join(root, 'node_modules/block-runner/dist/cli.js');
    try {
        const { stdout } = await promisify(execFile)(process.execPath, [cli, 'validate', outDir]);
        console.log(stdout.trim());
    } catch (error) {
        const { stdout, stderr } = error as { stdout?: string; stderr?: string };
        console.error(stdout?.trim() || stderr?.trim() || error);
        throw new Error('Block Runner theme validation failed.', { cause: error });
    }

    console.log(`\nTheme written to ${outDir.replace(`${root}/`, '')}`);
} catch (error) {
    failed = true;
    console.error(error instanceof Error ? error.message : error);
} finally {
    await vite.close();
}

process.exit(failed ? 1 : 0);
