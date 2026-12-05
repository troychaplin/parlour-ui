import { DocsLayoutSticky, stickyStyle, type DocsLayoutStickyProps } from './DocsLayoutSticky';

export interface DocsLayoutTocProps
    extends React.HTMLAttributes<HTMLDivElement>, DocsLayoutStickyProps {
    children: React.ReactNode;
}

export const DocsLayoutToc = ({
    children,
    isSticky = false,
    topSpace,
    className,
    style,
    ...rest
}: DocsLayoutTocProps) => {
    const rootClasses = ['parlour-docs-layout__toc', className].filter(Boolean).join(' ');

    // A plain <div>: it sits inside <main>, where an <aside> would be a nested landmark. The
    // DocsToc inside is the "On this page" navigation landmark.
    return (
        <div className={rootClasses} style={stickyStyle(topSpace, style)} {...rest}>
            <DocsLayoutSticky isSticky={isSticky}>
                <div className="parlour-docs-layout__stack">{children}</div>
            </DocsLayoutSticky>
        </div>
    );
};

DocsLayoutToc.displayName = 'DocsLayout.Toc';
