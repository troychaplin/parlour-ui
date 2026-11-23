import { DocsNavChapter } from './DocsNavChapter';
import { DocsNavItem } from './DocsNavItem';
import './styles.scss';

export interface DocsNavProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    label?: string;
}

export const DocsNavWrapper = ({
    children,
    label = 'Chapters',
    className,
    ...rest
}: DocsNavProps) => {
    const rootClasses = ['parlour-docs-nav', className].filter(Boolean).join(' ');

    return (
        <nav className={rootClasses} aria-label={label} {...rest}>
            <ul className="parlour-docs-nav__chapters">{children}</ul>
        </nav>
    );
};

export const DocsNav = Object.assign(DocsNavWrapper, {
    Chapter: DocsNavChapter,
    Item: DocsNavItem,
});

DocsNavWrapper.displayName = 'DocsNav';
