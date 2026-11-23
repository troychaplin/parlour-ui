export interface DocsLayoutNavProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    isSticky?: boolean;
    topSpace?: number;
}

export const DocsLayoutNav = ({
    children,
    isSticky = false,
    topSpace = 0,
    className,
    'aria-label': ariaLabel = 'Documentation',
    ...rest
}: DocsLayoutNavProps) => {
    const rootClasses = ['parlour-docs-layout__nav', className].filter(Boolean).join(' ');

    if (isSticky) {
        return (
            <aside className={rootClasses} aria-label={ariaLabel} {...rest}>
                <div className="parlour-docs-layout__sticky" style={{ top: `${topSpace}px` }}>
                    {children}
                </div>
            </aside>
        );
    }

    return (
        <aside className={rootClasses} aria-label={ariaLabel} {...rest}>
            {children}
        </aside>
    );
};

DocsLayoutNav.displayName = 'DocsLayout.Nav';
