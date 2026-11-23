export interface DocsLayoutBarProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const DocsLayoutBar = ({ children, className, ...rest }: DocsLayoutBarProps) => {
    const rootClasses = ['parlour-docs-layout__bar', className].filter(Boolean).join(' ');

    return (
        <div className={rootClasses} {...rest}>
            {children}
        </div>
    );
};

DocsLayoutBar.displayName = 'DocsLayout.Bar';
