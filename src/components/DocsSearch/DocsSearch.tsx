'use client';

import { useEffect, useRef } from 'react';
import { Icon } from '../Icon/Icon';
import './styles.scss';

export interface DocsSearchProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'action'> {
    action: string;
    name?: string;
    label?: string;
    placeholder?: string;
    shortcutHint?: string;
    shortcutKey?: string;
    defaultValue?: string;
}

export const DocsSearch = ({
    action,
    name = 's',
    label = 'Search the docs',
    placeholder,
    shortcutHint,
    shortcutKey,
    defaultValue,
    className,
    ...rest
}: DocsSearchProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const rootClasses = ['parlour-docs-search', className].filter(Boolean).join(' ');

    // ⌘ or Ctrl plus `shortcutKey` focuses the field from anywhere on the page. In a collapsed
    // sidebar the field is hidden inside its closed panel, so the panel opens first.
    useEffect(() => {
        if (!shortcutKey) {
            return undefined;
        }

        const focusOnShortcut = (event: KeyboardEvent) => {
            const input = inputRef.current;
            const isShortcut =
                (event.metaKey || event.ctrlKey) &&
                !event.altKey &&
                event.key.toLowerCase() === shortcutKey.toLowerCase();

            if (!isShortcut || !input) {
                return;
            }

            event.preventDefault();

            const panel = input.closest<HTMLElement>('[popover]');

            if (panel && !input.checkVisibility()) {
                panel.showPopover();
            }

            input.focus();
            input.select();
        };

        window.addEventListener('keydown', focusOnShortcut);

        return () => window.removeEventListener('keydown', focusOnShortcut);
    }, [shortcutKey]);

    return (
        <form className={rootClasses} role="search" method="get" action={action} {...rest}>
            <label className="parlour-docs-search__field">
                <span className="sr-only">{label}</span>
                <Icon name="search" className="parlour-docs-search__icon" />
                <input
                    ref={inputRef}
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
