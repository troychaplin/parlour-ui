'use client';

import { useRef } from 'react';
import { usePopoverPanel } from '../../utils/usePopoverPanel';
import { DocsLayoutSticky, stickyStyle, type DocsLayoutStickyProps } from './DocsLayoutSticky';

export interface DocsLayoutSidebarProps
    extends React.HTMLAttributes<HTMLElement>, DocsLayoutStickyProps {
    children: React.ReactNode;
    collapse?: 'none' | 'dropdown' | 'drawer';
}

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

    usePopoverPanel(sidebarRef, {
        collapsedProperty: '--parlour-docs-collapsed',
        enabled: isCollapsible,
    });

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
