import { Dropdown, type DropdownProps } from '../Dropdown/Dropdown';
import { DocsToc, type DocsTocProps } from '../DocsToc/DocsToc';
import type { backgroundColorClasses } from '../../utils/propClasses';
import './styles.scss';

export interface DocsTocDropdownProps
    extends
        Omit<DropdownProps, 'label' | 'children'>,
        Pick<DocsTocProps, 'items' | 'auto' | 'selector'> {
    label?: string;
    variant?: 'plain' | 'badge';
    background?: keyof typeof backgroundColorClasses;
    hideWithColumn?: boolean;
}

// The page's on-this-page links behind a button, for anywhere on the page: a header's meta row, next
// to a prefix, in a toolbar. Unlike DocsLayout.TocDropdown it shows at every width, unless
// hideWithColumn hands over to DocsLayout's Toc column while that's on screen.
export const DocsTocDropdown = ({
    label = 'On this page',
    variant = 'plain',
    background = 'light',
    hideWithColumn = false,
    items,
    auto,
    selector,
    className,
    ...rest
}: DocsTocDropdownProps) => {
    const rootClasses = [
        'parlour-docs-toc-dropdown',
        variant === 'badge' && 'parlour-docs-toc-dropdown--badge',
        variant === 'badge' && `parlour-docs-toc-dropdown--${background}`,
        hideWithColumn && 'parlour-docs-toc-dropdown--hide-with-column',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Dropdown label={label} className={rootClasses} {...rest}>
            <DocsToc items={items} auto={auto} selector={selector} title={label} />
        </Dropdown>
    );
};
