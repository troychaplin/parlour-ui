'use client';

import { useEffect, useRef, useState } from 'react';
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
    value?: string;
    onSearch?: (query: string) => void;
}

export const DocsSearch = ({
    action,
    name = 's',
    label = 'Search the docs',
    placeholder,
    shortcutHint,
    shortcutKey,
    defaultValue,
    value,
    onSearch,
    onSubmit,
    className,
    ...rest
}: DocsSearchProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [text, setText] = useState(value ?? defaultValue ?? '');
    const [lastValue, setLastValue] = useState(value);

    // A new `value`, such as the query in the URL after a search, replaces whatever is in the
    // field. Between changes the reader types freely.
    if (value !== lastValue) {
        setLastValue(value);

        if (value !== undefined) {
            setText(value);
        }
    }

    // With onSearch, the query goes to your code, such as a client-side route change, instead of
    // the browser loading the action URL. Your own onSubmit runs first and can still cancel it.
    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        onSubmit?.(event);

        if (onSearch && !event.defaultPrevented) {
            event.preventDefault();
            onSearch(text.trim());
        }
    };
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

            // checkVisibility needs Safari 17.4+; an element with no layout box is hidden too
            const isHidden =
                typeof input.checkVisibility === 'function'
                    ? !input.checkVisibility()
                    : input.getClientRects().length === 0;

            if (panel && isHidden) {
                panel.showPopover();
            }

            input.focus();
            input.select();
        };

        window.addEventListener('keydown', focusOnShortcut);

        return () => window.removeEventListener('keydown', focusOnShortcut);
    }, [shortcutKey]);

    return (
        <form
            className={rootClasses}
            role="search"
            method="get"
            action={action}
            onSubmit={handleSubmit}
            {...rest}
        >
            <label className="parlour-docs-search__field">
                <span className="sr-only">{label}</span>
                <Icon name="search" className="parlour-docs-search__icon" />
                <input
                    ref={inputRef}
                    className="parlour-docs-search__input"
                    type="search"
                    name={name}
                    placeholder={placeholder}
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    aria-keyshortcuts={
                        shortcutKey
                            ? `Meta+${shortcutKey.toUpperCase()} Control+${shortcutKey.toUpperCase()}`
                            : undefined
                    }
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
