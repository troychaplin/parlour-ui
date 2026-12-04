import { DocsNavChapter } from './DocsNavChapter';
import { DocsNavChapters } from './DocsNavChapters';
import { DocsNavItem } from './DocsNavItem';
import { DocsNavToggleAll } from './DocsNavToggleAll';
import './styles.scss';

export interface DocsNavProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    label?: string;
    showToggleAll?: boolean;
    expandAllLabel?: string;
    collapseAllLabel?: string;
    scrollToCurrent?: boolean;
}

export const DocsNavWrapper = ({
    children,
    label = 'Chapters',
    showToggleAll = true,
    expandAllLabel = 'Expand all',
    collapseAllLabel = 'Collapse all',
    scrollToCurrent = true,
    className,
    ...rest
}: DocsNavProps) => {
    const rootClasses = ['parlour-docs-nav', className].filter(Boolean).join(' ');

    return (
        <nav className={rootClasses} aria-label={label} {...rest}>
            {showToggleAll ? (
                <DocsNavToggleAll expandLabel={expandAllLabel} collapseLabel={collapseAllLabel} />
            ) : null}
            <DocsNavChapters scrollToCurrent={scrollToCurrent}>{children}</DocsNavChapters>
        </nav>
    );
};

export const DocsNav = Object.assign(DocsNavWrapper, {
    Chapter: DocsNavChapter,
    Item: DocsNavItem,
});

DocsNavWrapper.displayName = 'DocsNav';
