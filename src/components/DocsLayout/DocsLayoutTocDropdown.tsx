import { Dropdown, type DropdownProps } from '../Dropdown/Dropdown';
import './styles.scss';

export interface DocsLayoutTocDropdownProps extends Omit<DropdownProps, 'label'> {
    label?: string;
}

// The Toc's links for screens too narrow for its column, as a dropdown in DocsLayout.Bar
export const DocsLayoutTocDropdown = ({
    label = 'On this page',
    align = 'end',
    className,
    children,
    ...rest
}: DocsLayoutTocDropdownProps) => {
    const rootClasses = ['parlour-docs-layout__toc-dropdown', className].filter(Boolean).join(' ');

    return (
        <Dropdown label={label} align={align} className={rootClasses} {...rest}>
            {children}
        </Dropdown>
    );
};

DocsLayoutTocDropdown.displayName = 'DocsLayout.TocDropdown';
