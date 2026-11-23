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
    const flowClasses = `parlour-docs-layout__flow ${maxWidthClasses[contentWidth]} entry-content`;

    return (
        <div className={rootClasses} {...rest}>
            <div className={flowClasses}>{children}</div>
        </div>
    );
};

DocsLayoutContent.displayName = 'DocsLayout.Content';
