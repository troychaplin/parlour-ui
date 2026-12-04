import { IconButton } from '../IconButton/IconButton';
import './styles.scss';

export interface DocsLayoutMenuButtonProps extends React.ComponentPropsWithoutRef<'button'> {
    target?: string;
    label?: string;
}

export const DocsLayoutMenuButton = ({
    target = 'docs-sidebar',
    label = 'Documentation menu',
    className,
    ...rest
}: DocsLayoutMenuButtonProps) => {
    const rootClasses = ['parlour-docs-layout__menu-button', className].filter(Boolean).join(' ');

    return (
        <IconButton
            icon="sidebar"
            openIcon="close"
            label={label}
            className={rootClasses}
            popoverTarget={target}
            aria-controls={target}
            {...rest}
        />
    );
};

DocsLayoutMenuButton.displayName = 'DocsLayout.MenuButton';
