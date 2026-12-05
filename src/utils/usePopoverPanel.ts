'use client';

import { useEffect, type RefObject } from 'react';

// Shared by the collapsible panels: DocsLayout.Sidebar and SiteHeader's mobile menu. Not exported
// from the package.

export interface PopoverPanelOptions {
    // The custom property the stylesheet sets to 1 while the panel is collapsed and 0 once it's an
    // ordinary part of the page again, so the breakpoint lives in the SCSS only
    collapsedProperty: string;
    enabled?: boolean;
}

const invokersOf = (panel: HTMLElement) =>
    panel.id
        ? Array.from(document.querySelectorAll(`[popovertarget="${CSS.escape(panel.id)}"]`))
        : [];

const hideIfOpen = (panel: HTMLElement) => {
    if (panel.matches(':popover-open')) {
        panel.hidePopover();
    }
};

// The panel opens under the header holding its button, so the header and the button (shown as a
// close button) stay in view. Measured on each open, since a header that isn't sticky may have
// scrolled partly or fully away. Without a button, the stylesheet's fallback decides.
const placeBelowHeader = (panel: HTMLElement) => {
    const [button] = invokersOf(panel);

    if (!button) {
        panel.style.removeProperty('--parlour-panel-top');
        return;
    }

    const bottom = (button.closest('header') ?? button).getBoundingClientRect().bottom;
    panel.style.setProperty('--parlour-panel-top', `${Math.max(0, bottom)}px`);
};

// Everything a popover panel needs beyond the browser's own opening and closing:
// - closes on a link click, since client-side routing keeps the page and the panel with it
// - closes once a resize turns it back into an ordinary part of the page
// - finds its place under the header as it opens
// - animates only while opening or closing (`data-animating`), not when a resize folds it away
// - marks the buttons that open it with `data-open`, so an IconButton can show its close icon
export const usePopoverPanel = (
    panelRef: RefObject<HTMLElement | null>,
    { collapsedProperty, enabled = true }: PopoverPanelOptions,
) => {
    useEffect(() => {
        const panel = panelRef.current;

        if (!enabled || !panel) {
            return undefined;
        }

        const isCollapsed = () =>
            getComputedStyle(panel).getPropertyValue(collapsedProperty).trim() === '1';

        const stopAnimating = () => {
            delete panel.dataset.animating;
        };

        const closeOnLink = (event: MouseEvent) => {
            // A modified click opens the link elsewhere, so the page and the panel stay
            const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            if (!isModified && event.target instanceof Element && event.target.closest('a')) {
                hideIfOpen(panel);
            }
        };

        const closeWhenExpanded = () => {
            if (!isCollapsed()) {
                hideIfOpen(panel);
                stopAnimating();
            }
        };

        const beforeToggle = (event: Event) => {
            const opening = (event as ToggleEvent).newState === 'open';

            panel.dataset.animating = '';
            invokersOf(panel).forEach((button) => button.toggleAttribute('data-open', opening));

            if (opening) {
                placeBelowHeader(panel);
            }
        };

        const afterTransition = (event: TransitionEvent) => {
            if (event.target === panel && event.propertyName === 'opacity') {
                stopAnimating();
            }
        };

        panel.addEventListener('click', closeOnLink);
        panel.addEventListener('beforetoggle', beforeToggle);
        panel.addEventListener('transitionend', afterTransition);
        panel.addEventListener('transitioncancel', afterTransition);
        window.addEventListener('resize', closeWhenExpanded, { passive: true });

        return () => {
            panel.removeEventListener('click', closeOnLink);
            panel.removeEventListener('beforetoggle', beforeToggle);
            panel.removeEventListener('transitionend', afterTransition);
            panel.removeEventListener('transitioncancel', afterTransition);
            window.removeEventListener('resize', closeWhenExpanded);
        };
    }, [panelRef, collapsedProperty, enabled]);
};
