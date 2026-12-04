'use client';

import { useEffect, useRef } from 'react';

// The chapter list. Not exported from the package: DocsNav renders it so it can bring the current
// page's link into view in a long nav, while the chapters and items inside stay server components.

const scrollingAncestor = (element: HTMLElement) => {
    let node = element.parentElement;

    while (node && node !== document.body) {
        const { overflowY } = getComputedStyle(node);

        if (
            (overflowY === 'auto' || overflowY === 'scroll') &&
            node.scrollHeight > node.clientHeight
        ) {
            return node;
        }

        node = node.parentElement;
    }

    return null;
};

// Centres the current link in the box that scrolls it (a sticky sidebar, or an open panel) when
// it's outside that box. Sets that box's scrollTop rather than calling scrollIntoView, which would
// scroll the page as well.
const centreCurrent = (list: HTMLElement) => {
    const current = list.querySelector<HTMLElement>('[aria-current="page"]');
    const box = current ? scrollingAncestor(current) : null;

    if (!current || !box) {
        return;
    }

    const boxRect = box.getBoundingClientRect();
    const currentRect = current.getBoundingClientRect();

    if (currentRect.top >= boxRect.top && currentRect.bottom <= boxRect.bottom) {
        return;
    }

    box.scrollTop += currentRect.top - boxRect.top - (boxRect.height - currentRect.height) / 2;
};

export const DocsNavChapters = ({
    children,
    scrollToCurrent,
}: {
    children: React.ReactNode;
    scrollToCurrent: boolean;
}) => {
    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const list = listRef.current;

        if (!scrollToCurrent || !list) {
            return undefined;
        }

        const frame = requestAnimationFrame(() => centreCurrent(list));

        // A collapsed sidebar is hidden on load, so centre again each time its panel opens
        const panel = list.closest<HTMLElement>('[popover]');
        const centreOnOpen = (event: Event) => {
            if ((event as ToggleEvent).newState === 'open') {
                centreCurrent(list);
            }
        };

        panel?.addEventListener('toggle', centreOnOpen);

        return () => {
            cancelAnimationFrame(frame);
            panel?.removeEventListener('toggle', centreOnOpen);
        };
    }, [scrollToCurrent]);

    return (
        <ul ref={listRef} className="parlour-docs-nav__chapters">
            {children}
        </ul>
    );
};
