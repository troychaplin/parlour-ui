export interface DocsLayoutFooterProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
}

export const DocsLayoutFooter = ({ children, className, ...rest }: DocsLayoutFooterProps) => {
    const rootClasses = ['parlour-docs-layout__footer', className].filter(Boolean).join(' ');

    return (
        <footer className={rootClasses} {...rest}>
            {children}
        </footer>
    );
};

DocsLayoutFooter.displayName = 'DocsLayout.Footer';
