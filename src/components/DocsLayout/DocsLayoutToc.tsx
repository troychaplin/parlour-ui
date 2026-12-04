import { DocsLayoutSticky, stickyStyle, type DocsLayoutStickyProps } from './DocsLayoutSticky';

export interface DocsLayoutTocProps
    extends React.HTMLAttributes<HTMLElement>, DocsLayoutStickyProps {
    children: React.ReactNode;
}

export const DocsLayoutToc = ({
    children,
    isSticky = false,
    topSpace,
    className,
    style,
    'aria-label': ariaLabel = 'On this page',
    ...rest
}: DocsLayoutTocProps) => {
    const rootClasses = ['parlour-docs-layout__toc', className].filter(Boolean).join(' ');

    return (
        <aside
            className={rootClasses}
            aria-label={ariaLabel}
            style={stickyStyle(topSpace, style)}
            {...rest}
        >
            <DocsLayoutSticky isSticky={isSticky}>
                <div className="parlour-docs-layout__stack">{children}</div>
            </DocsLayoutSticky>
        </aside>
    );
};

DocsLayoutToc.displayName = 'DocsLayout.Toc';
