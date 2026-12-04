'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon/Icon';

export interface DocsNavToggleAllProps {
    expandLabel: string;
    collapseLabel: string;
}

const chaptersOf = (button: HTMLElement | null) =>
    Array.from(
        button
            ?.closest('.parlour-docs-nav')
            ?.querySelectorAll<HTMLDetailsElement>('.parlour-docs-nav__chapter') ?? [],
    );

// Opens or closes every chapter at once. Chapters are native <details>, so this reads their state
// from the DOM and follows it: opening the last closed chapter by hand flips the label too.
export const DocsNavToggleAll = ({ expandLabel, collapseLabel }: DocsNavToggleAllProps) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [allOpen, setAllOpen] = useState(false);

    useEffect(() => {
        const nav = buttonRef.current?.closest('.parlour-docs-nav');

        if (!nav) {
            return undefined;
        }

        const sync = () => {
            const chapters = chaptersOf(buttonRef.current);
            setAllOpen(chapters.length > 0 && chapters.every((chapter) => chapter.open));
        };

        sync();
        // `toggle` doesn't bubble, so the nav listens in the capture phase
        nav.addEventListener('toggle', sync, true);

        return () => nav.removeEventListener('toggle', sync, true);
    }, []);

    const toggleAll = () => {
        chaptersOf(buttonRef.current).forEach((chapter) => {
            chapter.open = !allOpen;
        });
    };

    return (
        <button
            ref={buttonRef}
            type="button"
            className="parlour-docs-nav__toggle-all"
            onClick={toggleAll}
        >
            <Icon name={allOpen ? 'collapse' : 'expand'} />
            {allOpen ? collapseLabel : expandLabel}
        </button>
    );
};

DocsNavToggleAll.displayName = 'DocsNav.ToggleAll';
