import { DocsLayoutNav } from './DocsLayoutNav';
import { DocsLayoutMain } from './DocsLayoutMain';
import { DocsLayoutBar } from './DocsLayoutBar';
import { DocsLayoutContent } from './DocsLayoutContent';
import './styles.scss';

export interface DocsLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    navWidth?: 'small' | 'medium' | 'large';
}

export const DocsLayoutWrapper = ({
    children,
    navWidth = 'medium',
    className,
    ...rest
}: DocsLayoutProps) => {
    const rootClasses = ['parlour-docs-layout', `parlour-docs-layout--nav-${navWidth}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={rootClasses} {...rest}>
            {children}
        </div>
    );
};

export const DocsLayout = Object.assign(DocsLayoutWrapper, {
    Nav: DocsLayoutNav,
    Main: DocsLayoutMain,
    Bar: DocsLayoutBar,
    Content: DocsLayoutContent,
});

DocsLayoutWrapper.displayName = 'DocsLayout';
