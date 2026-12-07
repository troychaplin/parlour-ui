import { DocsLayoutBar } from './DocsLayoutBar';
import { DocsTocDropdown } from '../DocsTocDropdown/DocsTocDropdown';

export interface DocsLayoutMainProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    toc?: boolean;
}

export const DocsLayoutMain = ({
    children,
    toc = false,
    className,
    id = 'main',
    tabIndex = -1,
    ...rest
}: DocsLayoutMainProps) => {
    const rootClasses = ['parlour-docs-layout__main', className].filter(Boolean).join(' ');

    return (
        <main className={rootClasses} id={id} tabIndex={tabIndex} {...rest}>
            {/* The `toc` shortcut: a sticky bar holding the page's headings as a dropdown, which
                hands over to DocsLayout.Toc while that column is showing */}
            {toc && (
                <DocsLayoutBar isSticky>
                    <DocsTocDropdown auto hideWithColumn align="end" />
                </DocsLayoutBar>
            )}
            {children}
        </main>
    );
};

DocsLayoutMain.displayName = 'DocsLayout.Main';
