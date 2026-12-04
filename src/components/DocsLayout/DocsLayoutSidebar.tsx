'use client';

import { useEffect, useRef } from 'react';
import { DocsLayoutSticky, stickyStyle, type DocsLayoutStickyProps } from './DocsLayoutSticky';

export interface DocsLayoutSidebarProps
    extends React.HTMLAttributes<HTMLElement>, DocsLayoutStickyProps {
    children: React.ReactNode;
    collapse?: 'none' | 'dropdown' | 'drawer';
}

// True when the stylesheet has the sidebar collapsed behind its menu button. The breakpoint lives
// in the SCSS only, which sets this custom property on either side of it.
const isCollapsed = (element: HTMLElement) =>
    getComputedStyle(element).getPropertyValue('--parlour-docs-collapsed').trim() === '1';

const hideIfOpen = (element: HTMLElement) => {
    if (element.matches(':popover-open')) {
        element.hidePopover();
    }
};

// The panel opens under the header holding its menu button, so the header and the button (now a
// close button) stay in view. Measured on each open, since a header that isn't sticky may have
// scrolled partly or fully away. Without a menu button, `topSpace` decides where it starts.
const placeBelowHeader = (sidebar: HTMLElement) => {
    const button = document.querySelector(`[popovertarget="${CSS.escape(sidebar.id)}"]`);

    if (!button) {
        sidebar.style.removeProperty('--parlour-docs-panel-top');
        return;
    }

    const bottom = (button.closest('header') ?? button).getBoundingClientRect().bottom;
    sidebar.style.setProperty('--parlour-docs-panel-top', `${Math.max(0, bottom)}px`);
};

export const DocsLayoutSidebar = ({
    children,
    isSticky = false,
    topSpace,
    collapse = 'none',
    id = 'docs-sidebar',
    className,
    style,
    'aria-label': ariaLabel = 'Documentation',
    ...rest
}: DocsLayoutSidebarProps) => {
    const sidebarRef = useRef<HTMLElement>(null);
    const isCollapsible = collapse !== 'none';
    const rootClasses = [
        'parlour-docs-layout__sidebar',
        isCollapsible && `parlour-docs-layout__sidebar--${collapse}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Two closes the popover doesn't handle itself. Client-side routing keeps the page, so a link
    // inside the open panel has to close it. And an open panel widened past the breakpoint would
    // stay in the top layer. The panel also finds its place under the header as it opens.
    useEffect(() => {
        const sidebar = sidebarRef.current;

        if (!isCollapsible || !sidebar) {
            return undefined;
        }

        const closeOnLink = (event: MouseEvent) => {
            if (event.target instanceof Element && event.target.closest('a')) {
                hideIfOpen(sidebar);
            }
        };

        const closeWhenExpanded = () => {
            if (!isCollapsed(sidebar)) {
                hideIfOpen(sidebar);
            }
        };

        const placeOnOpen = (event: Event) => {
            if ((event as ToggleEvent).newState === 'open') {
                placeBelowHeader(sidebar);
            }
        };

        sidebar.addEventListener('click', closeOnLink);
        sidebar.addEventListener('beforetoggle', placeOnOpen);
        window.addEventListener('resize', closeWhenExpanded, { passive: true });

        return () => {
            sidebar.removeEventListener('click', closeOnLink);
            sidebar.removeEventListener('beforetoggle', placeOnOpen);
            window.removeEventListener('resize', closeWhenExpanded);
        };
    }, [isCollapsible]);

    const stack = <div className="parlour-docs-layout__stack">{children}</div>;

    if (isCollapsible) {
        return (
            <aside
                ref={sidebarRef}
                id={id}
                className={rootClasses}
                aria-label={ariaLabel}
                popover="auto"
                style={stickyStyle(topSpace, style)}
                {...rest}
            >
                <DocsLayoutSticky isSticky={isSticky}>{stack}</DocsLayoutSticky>
            </aside>
        );
    }

    return (
        <aside
            id={id}
            className={rootClasses}
            aria-label={ariaLabel}
            style={stickyStyle(topSpace, style)}
            {...rest}
        >
            <DocsLayoutSticky isSticky={isSticky}>{stack}</DocsLayoutSticky>
        </aside>
    );
};

DocsLayoutSidebar.displayName = 'DocsLayout.Sidebar';
