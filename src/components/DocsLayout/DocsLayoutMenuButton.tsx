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
        <button
            type="button"
            className={rootClasses}
            popoverTarget={target}
            aria-controls={target}
            {...rest}
        >
            <svg
                className="parlour-docs-layout__menu-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M9 4v16" />
            </svg>
            <svg
                className="parlour-docs-layout__menu-icon parlour-docs-layout__menu-icon--close"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
            >
                <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            <span className="sr-only">{label}</span>
        </button>
    );
};

DocsLayoutMenuButton.displayName = 'DocsLayout.MenuButton';
