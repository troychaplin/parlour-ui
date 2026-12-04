import { DocsLayoutSticky, stickyStyle, type DocsLayoutStickyProps } from './DocsLayoutSticky';

export interface DocsLayoutSidebarProps
    extends React.HTMLAttributes<HTMLElement>, DocsLayoutStickyProps {
    children: React.ReactNode;
    mobileToggle?: string;
}

export const DocsLayoutSidebar = ({
    children,
    isSticky = false,
    topSpace,
    mobileToggle,
    className,
    style,
    'aria-label': ariaLabel = 'Documentation',
    ...rest
}: DocsLayoutSidebarProps) => {
    const rootClasses = ['parlour-docs-layout__sidebar', className].filter(Boolean).join(' ');
    const stack = <div className="parlour-docs-layout__stack">{children}</div>;

    if (mobileToggle) {
        return (
            <aside
                className={rootClasses}
                aria-label={ariaLabel}
                style={stickyStyle(topSpace, style)}
                {...rest}
            >
                <DocsLayoutSticky isSticky={isSticky}>
                    <details className="parlour-docs-layout__toggle">
                        <summary className="parlour-docs-layout__toggle-summary">
                            {mobileToggle}
                        </summary>
                        {stack}
                    </details>
                </DocsLayoutSticky>
            </aside>
        );
    }

    return (
        <aside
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
