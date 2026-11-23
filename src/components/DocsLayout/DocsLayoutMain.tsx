export interface DocsLayoutMainProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
}

export const DocsLayoutMain = ({
    children,
    className,
    id = 'main',
    tabIndex = -1,
    ...rest
}: DocsLayoutMainProps) => {
    const rootClasses = ['parlour-docs-layout__main', className].filter(Boolean).join(' ');

    return (
        <main className={rootClasses} id={id} tabIndex={tabIndex} {...rest}>
            {children}
        </main>
    );
};

DocsLayoutMain.displayName = 'DocsLayout.Main';
