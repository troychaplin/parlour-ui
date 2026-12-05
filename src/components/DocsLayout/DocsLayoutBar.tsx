export interface DocsLayoutBarProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    isSticky?: boolean;
}

export const DocsLayoutBar = ({
    children,
    isSticky = false,
    className,
    ...rest
}: DocsLayoutBarProps) => {
    const rootClasses = [
        'parlour-docs-layout__bar',
        isSticky && 'parlour-docs-layout__bar--sticky',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={rootClasses} {...rest}>
            {children}
        </div>
    );
};

DocsLayoutBar.displayName = 'DocsLayout.Bar';
