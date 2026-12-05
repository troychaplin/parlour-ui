'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './styles.scss';

export interface DocsTocItem {
    href: string;
    label: string;
    level?: 2 | 3;
}

export interface DocsTocProps extends React.HTMLAttributes<HTMLElement> {
    items?: DocsTocItem[];
    title?: string;
    auto?: boolean;
    selector?: string;
}

// A heading counts as the one being read once its top passes this far down the viewport
const READING_LINE = 0.25;

const targetOf = (href: string) =>
    href.startsWith('#') ? document.getElementById(decodeURIComponent(href.slice(1))) : null;

// The last heading whose top has passed the reading line, or the first one before any has
const findActive = (items: DocsTocItem[]) => {
    const line = window.innerHeight * READING_LINE;
    let active = items[0]?.href;

    items.forEach(({ href }) => {
        const target = targetOf(href);

        if (target && target.getBoundingClientRect().top <= line) {
            active = href;
        }
    });

    return active;
};

const DEFAULT_SELECTOR = 'h2[id], h3[id]';

// The article to read headings from: the DocsLayout content beside this Toc, or the page's first
// DocsLayout article or <main> when the Toc sits elsewhere
const contentRootOf = (nav: HTMLElement) => {
    const main = nav.closest('.parlour-docs-layout__main');
    const scope: ParentNode = main ?? document;

    return scope.querySelector<HTMLElement>('.parlour-docs-layout__flow, main') ?? document.body;
};

const readHeadings = (root: HTMLElement, selector: string): DocsTocItem[] =>
    Array.from(root.querySelectorAll<HTMLElement>(selector))
        .filter((heading) => heading.id && !heading.closest('.parlour-docs-toc'))
        .map((heading) => ({
            href: `#${heading.id}`,
            label: heading.dataset.tocLabel ?? heading.textContent?.trim() ?? heading.id,
            level: heading.tagName === 'H3' ? 3 : 2,
        }));

const sameItems = (a: DocsTocItem[], b: DocsTocItem[]) =>
    a.length === b.length &&
    a.every(
        (item, i) =>
            item.href === b[i].href && item.label === b[i].label && item.level === b[i].level,
    );

// A shared empty list, so leaving `items` out doesn't hand the scroll effect a new array (and a
// fresh subscription) on every render
const NO_ITEMS: DocsTocItem[] = [];

// useLayoutEffect warns when React 18 renders on the server, where it can't run. The headings are
// only in the DOM on the client anyway.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// With `auto`, collects the article's headings and keeps them in step as the content changes, such
// as on a client-side route change. Mutations inside a Toc are skipped, so its own updates don't
// set off another read.
const useAutoItems = (
    navRef: React.RefObject<HTMLElement | null>,
    auto: boolean,
    selector: string,
) => {
    const [items, setItems] = useState<DocsTocItem[]>([]);

    useIsomorphicLayoutEffect(() => {
        const nav = navRef.current;

        if (!auto || !nav) {
            return undefined;
        }

        const watched = nav.closest<HTMLElement>('.parlour-docs-layout__main') ?? document.body;
        let frame = 0;

        const read = () => {
            const next = readHeadings(contentRootOf(nav), selector);
            setItems((prev) => (sameItems(prev, next) ? prev : next));
        };

        const observer = new MutationObserver((records) => {
            const outsideToc = records.some((record) => {
                const target =
                    record.target instanceof Element ? record.target : record.target.parentElement;
                return !target?.closest('.parlour-docs-toc');
            });

            if (outsideToc) {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(read);
            }
        });

        read();
        observer.observe(watched, { childList: true, subtree: true, characterData: true });

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [navRef, auto, selector]);

    return items;
};

export const DocsToc = ({
    items: givenItems = NO_ITEMS,
    title = 'On this page',
    auto = false,
    selector = DEFAULT_SELECTOR,
    className,
    'aria-label': ariaLabel,
    ...rest
}: DocsTocProps) => {
    const navRef = useRef<HTMLElement>(null);
    const autoItems = useAutoItems(navRef, auto, selector);
    const items = auto ? autoItems : givenItems;
    const [activeHref, setActiveHref] = useState<string | undefined>(undefined);
    const rootClasses = ['parlour-docs-toc', className].filter(Boolean).join(' ');
    // A single heading isn't worth a list. The nav stays in the DOM, hidden, so DocsLayout can
    // close up the Toc column and dropdown around it.
    const isEmpty = items.length < (auto ? 2 : 1);

    // Follows the reader down the page, marking the section in view. Without JavaScript the list
    // is still a working set of links.
    useEffect(() => {
        let frame = 0;

        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => setActiveHref(findActive(items)));
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [items]);

    return (
        <nav
            ref={navRef}
            className={rootClasses}
            aria-label={ariaLabel ?? title}
            hidden={isEmpty || undefined}
            {...rest}
        >
            <p className="parlour-docs-toc__title">{title}</p>
            <ul className="parlour-docs-toc__list">
                {items.map(({ href, label, level = 2 }) => (
                    <li
                        key={href}
                        className={
                            level === 3
                                ? 'parlour-docs-toc__item parlour-docs-toc__item--level-3'
                                : 'parlour-docs-toc__item'
                        }
                    >
                        <a
                            className="parlour-docs-toc__link"
                            href={href}
                            aria-current={href === activeHref ? 'location' : undefined}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
