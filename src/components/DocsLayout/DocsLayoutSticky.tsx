// Shared by DocsLayout.Sidebar and DocsLayout.Toc. Not exported from the package.

export interface DocsLayoutStickyProps {
    isSticky?: boolean;
    topSpace?: number;
}

// `topSpace` feeds the sticky offset through a custom property, so a consumer's own `style` or
// stylesheet can still override it
export const stickyStyle = (
    topSpace: number | undefined,
    style: React.CSSProperties | undefined,
): React.CSSProperties | undefined => {
    if (topSpace === undefined) {
        return style;
    }

    return { '--parlour-docs-sticky-top': `${topSpace}px`, ...style } as React.CSSProperties;
};

export const DocsLayoutSticky = ({
    isSticky,
    children,
}: {
    isSticky?: boolean;
    children: React.ReactNode;
}) => {
    if (isSticky) {
        return <div className="parlour-docs-layout__sticky">{children}</div>;
    }

    return children;
};
