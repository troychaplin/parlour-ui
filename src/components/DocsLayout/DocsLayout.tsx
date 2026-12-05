import { DocsLayoutSidebar } from './DocsLayoutSidebar';
import { DocsLayoutMain } from './DocsLayoutMain';
import { DocsLayoutBar } from './DocsLayoutBar';
import { DocsLayoutContent } from './DocsLayoutContent';
import { DocsLayoutFooter } from './DocsLayoutFooter';
import { DocsLayoutToc } from './DocsLayoutToc';
import { DocsLayoutMenuButton } from './DocsLayoutMenuButton';
import { DocsLayoutTocDropdown } from './DocsLayoutTocDropdown';
import { stickyStyle } from './DocsLayoutSticky';
import './styles.scss';

type columnWidth = 'small' | 'medium' | 'large';

export interface DocsLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    sidebarWidth?: columnWidth;
    tocWidth?: columnWidth;
    topSpace?: number;
}

export const DocsLayoutWrapper = ({
    children,
    sidebarWidth = 'medium',
    tocWidth = 'small',
    topSpace,
    className,
    style,
    ...rest
}: DocsLayoutProps) => {
    const rootClasses = [
        'parlour-docs-layout',
        `parlour-docs-layout--sidebar-${sidebarWidth}`,
        `parlour-docs-layout--toc-${tocWidth}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={rootClasses} style={stickyStyle(topSpace, style)} {...rest}>
            {children}
        </div>
    );
};

export const DocsLayout = Object.assign(DocsLayoutWrapper, {
    Sidebar: DocsLayoutSidebar,
    Main: DocsLayoutMain,
    Bar: DocsLayoutBar,
    Content: DocsLayoutContent,
    Footer: DocsLayoutFooter,
    Toc: DocsLayoutToc,
    MenuButton: DocsLayoutMenuButton,
    TocDropdown: DocsLayoutTocDropdown,
});

DocsLayoutWrapper.displayName = 'DocsLayout';
