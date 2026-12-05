'use client';

import { useEffect, useId, useRef } from 'react';
import { Icon } from '../Icon/Icon';
import './styles.scss';

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
    label: React.ReactNode;
    children: React.ReactNode;
    align?: 'start' | 'end';
    panelId?: string;
}

// The gap between the button and the panel, and the least the panel keeps from the window's sides
const GAP = 6;
const EDGE = 8;

// Puts the panel under its button, lined up with the button's start or end edge. The panel is
// fixed in the top layer, so this is measured on opening and again as the page scrolls or resizes.
const place = (button: HTMLElement, panel: HTMLElement, align: 'start' | 'end') => {
    const rect = button.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const top = rect.bottom + GAP;

    panel.style.setProperty('--parlour-dropdown-top', `${top}px`);
    panel.style.top = `${top}px`;

    if (align === 'end') {
        panel.style.left = 'auto';
        panel.style.right = `${Math.max(EDGE, viewportWidth - rect.right)}px`;
        return;
    }

    // Keep the right edge on screen too: a button near the right edge would otherwise push the
    // panel (at least its min-width wide) past it. offsetWidth is 0 while the panel is closed.
    const maxLeft = viewportWidth - EDGE - panel.offsetWidth;
    panel.style.right = 'auto';
    panel.style.left = `${Math.max(EDGE, Math.min(rect.left, maxLeft))}px`;
};

export const Dropdown = ({
    label,
    children,
    align = 'start',
    panelId,
    className,
    ...rest
}: DropdownProps) => {
    const generatedId = useId();
    const id = panelId ?? `parlour-dropdown-${generatedId}`;
    const buttonRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const rootClasses = ['parlour-dropdown', `parlour-dropdown--align-${align}`, className]
        .filter(Boolean)
        .join(' ');

    // The browser opens and closes the panel (the button, Esc, a click outside). This places it,
    // keeps it in place while open, and closes it on a link click inside, since client-side
    // routing keeps the page and the panel with it.
    useEffect(() => {
        const button = buttonRef.current;
        const panel = panelRef.current;

        if (!button || !panel) {
            return undefined;
        }

        let frame = 0;

        const follow = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => place(button, panel, align));
        };

        const beforeToggle = (event: Event) => {
            if ((event as ToggleEvent).newState === 'open') {
                place(button, panel, align);
                // The panel has no width until it's shown, so place it again on the next frame
                // to clamp its right edge
                follow();
                window.addEventListener('scroll', follow, { passive: true, capture: true });
                window.addEventListener('resize', follow, { passive: true });
                return;
            }

            window.removeEventListener('scroll', follow, { capture: true });
            window.removeEventListener('resize', follow);
        };

        const closeOnLink = (event: MouseEvent) => {
            // A modified click opens the link elsewhere, so the page and the panel stay
            const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            if (!isModified && event.target instanceof Element && event.target.closest('a')) {
                panel.hidePopover();
            }
        };

        panel.addEventListener('beforetoggle', beforeToggle);
        panel.addEventListener('click', closeOnLink);

        return () => {
            cancelAnimationFrame(frame);
            panel.removeEventListener('beforetoggle', beforeToggle);
            panel.removeEventListener('click', closeOnLink);
            window.removeEventListener('scroll', follow, { capture: true });
            window.removeEventListener('resize', follow);
        };
    }, [align]);

    return (
        <div className={rootClasses} {...rest}>
            <button
                ref={buttonRef}
                type="button"
                className="parlour-dropdown__button"
                popoverTarget={id}
                aria-controls={id}
            >
                {label}
                <Icon name="chevron-down" className="parlour-dropdown__chevron" />
            </button>
            <div ref={panelRef} id={id} className="parlour-dropdown__panel" popover="auto">
                {children}
            </div>
        </div>
    );
};
