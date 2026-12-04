'use client';

import { useEffect, useState } from 'react';
import { Icon } from '../Icon/Icon';
import './styles.scss';

export interface DocsTocItem {
    href: string;
    label: string;
    level?: 2 | 3;
}

export interface DocsTocProps extends React.HTMLAttributes<HTMLElement> {
    items: DocsTocItem[];
    title?: string;
    isCollapsible?: boolean;
}

// A heading counts as the one being read once its top passes this far down the viewport
const READING_LINE = 0.25;

const targetOf = (href: string) =>
    href.startsWith('#') ? document.getElementById(decodeURIComponent(href.slice(1))) : null;

// The last heading whose top has passed the reading line, or the first one before any has
const findActive = (items: DocsTocItem[]) => {
    const line = window.innerHeight * READING_LINE;
    let active = items[0]?.href;

    items.forEach(({ href }) => {
        const target = targetOf(href);

        if (target && target.getBoundingClientRect().top <= line) {
            active = href;
        }
    });

    return active;
};

export const DocsToc = ({
    items,
    title = 'On this page',
    isCollapsible = false,
    className,
    'aria-label': ariaLabel,
    ...rest
}: DocsTocProps) => {
    const [activeHref, setActiveHref] = useState<string | undefined>(undefined);
    const rootClasses = [
        'parlour-docs-toc',
        isCollapsible && 'parlour-docs-toc--collapsible',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Follows the reader down the page, marking the section in view. Without JavaScript the list
    // is still a working set of links.
    useEffect(() => {
        let frame = 0;

        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => setActiveHref(findActive(items)));
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [items]);

    const list = (
        <ul className="parlour-docs-toc__list">
            {items.map(({ href, label, level = 2 }) => (
                <li
                    key={href}
                    className={
                        level === 3
                            ? 'parlour-docs-toc__item parlour-docs-toc__item--level-3'
                            : 'parlour-docs-toc__item'
                    }
                >
                    <a
                        className="parlour-docs-toc__link"
                        href={href}
                        aria-current={href === activeHref ? 'location' : undefined}
                    >
                        {label}
                    </a>
                </li>
            ))}
        </ul>
    );

    if (isCollapsible) {
        return (
            <nav className={rootClasses} aria-label={ariaLabel ?? title} {...rest}>
                <details className="parlour-docs-toc__details">
                    <summary className="parlour-docs-toc__title">
                        {title}
                        <Icon name="chevron-down" className="parlour-docs-toc__chevron" />
                    </summary>
                    {list}
                </details>
            </nav>
        );
    }

    return (
        <nav className={rootClasses} aria-label={ariaLabel ?? title} {...rest}>
            <p className="parlour-docs-toc__title">{title}</p>
            {list}
        </nav>
    );
};
