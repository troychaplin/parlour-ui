import './styles.scss';

export interface DocsSearchProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'action'> {
    action: string;
    name?: string;
    label?: string;
    placeholder?: string;
    shortcutHint?: string;
    defaultValue?: string;
}

export const DocsSearch = ({
    action,
    name = 's',
    label = 'Search the docs',
    placeholder,
    shortcutHint,
    defaultValue,
    className,
    ...rest
}: DocsSearchProps) => {
    const rootClasses = ['parlour-docs-search', className].filter(Boolean).join(' ');

    return (
        <form className={rootClasses} role="search" method="get" action={action} {...rest}>
            <label className="parlour-docs-search__field">
                <span className="sr-only">{label}</span>
                <svg
                    className="parlour-docs-search__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                </svg>
                <input
                    className="parlour-docs-search__input"
                    type="search"
                    name={name}
                    placeholder={placeholder}
                    defaultValue={defaultValue}
                />
                {shortcutHint ? (
                    <kbd className="parlour-docs-search__hint" aria-hidden="true">
                        {shortcutHint}
                    </kbd>
                ) : null}
            </label>
        </form>
    );
};
