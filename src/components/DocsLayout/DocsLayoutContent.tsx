import { maxWidthClasses } from '../../utils/propClasses';

type maxWidthKeys = keyof typeof maxWidthClasses;

export interface DocsLayoutContentProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    contentWidth?: maxWidthKeys;
}

export const DocsLayoutContent = ({
    children,
    contentWidth = 'aligncontent',
    className,
    ...rest
}: DocsLayoutContentProps) => {
    const rootClasses = ['parlour-docs-layout__content', className].filter(Boolean).join(' ');

    // A left-justified constrained layout: children sit at `contentWidth` on the column's left
    // edge, and `alignwide` or `alignfull` children extend to the right
    const flowClasses = [
        'parlour-docs-layout__flow',
        `parlour-docs-layout__flow--${maxWidthClasses[contentWidth]}`,
        'is-layout-constrained is-content-justification-left entry-content',
    ].join(' ');

    return (
        <div className={rootClasses} {...rest}>
            <div className={flowClasses}>{children}</div>
        </div>
    );
};

DocsLayoutContent.displayName = 'DocsLayout.Content';
