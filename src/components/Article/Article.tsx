'use client';

import { useEffect, useRef } from 'react';
import { useLinkNavigate } from '../LinkProvider/useLinkContext';
import './styles.scss';

export interface ArticleProps extends Omit<React.HTMLAttributes<HTMLElement>, 'content'> {
    children?: React.ReactNode;
    content?: string;
    // Lay the article out like Main's content: full width, with each child held to the content
    // width and alignwide or alignfull children breaking out. Use it when the article sits
    // directly in Main, so a post body keeps its wide figures and full-width containers.
    isConstrained?: boolean;
}

// The site-relative path a click on this link should navigate to, or undefined when the browser
// should handle it: a modified or non-primary click, a link opening elsewhere or downloading, or
// one to another site
const internalPath = (event: MouseEvent, anchor: HTMLAnchorElement) => {
    const href = anchor.getAttribute('href');

    if (
        !href ||
        !href.startsWith('/') ||
        href.startsWith('//') ||
        (anchor.target && anchor.target !== '_self') ||
        anchor.hasAttribute('download') ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return undefined;
    }

    return href;
};

export const Article = ({
    children,
    content,
    isConstrained = false,
    className,
    ...rest
}: ArticleProps) => {
    const ref = useRef<HTMLElement>(null);
    const navigate = useLinkNavigate();

    // With a navigate function from LinkProvider, site-relative links inside the article, such as
    // those in a Markdown or CMS string, change page without a reload
    useEffect(() => {
        const article = ref.current;

        if (!article || !navigate) {
            return undefined;
        }

        const onClick = (event: MouseEvent) => {
            const anchor = (event.target as Element | null)?.closest('a');
            const path = anchor && article.contains(anchor) && internalPath(event, anchor);

            if (path) {
                event.preventDefault();
                navigate(path);
            }
        };

        article.addEventListener('click', onClick);

        return () => article.removeEventListener('click', onClick);
    }, [navigate]);

    const classes = [
        'parlour-article',
        isConstrained && 'alignfull has-global-padding is-layout-constrained',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    if (content) {
        return (
            <article
                ref={ref}
                className={classes}
                dangerouslySetInnerHTML={{ __html: content }}
                {...rest}
            />
        );
    }

    return (
        <article ref={ref} className={classes} {...rest}>
            {children}
        </article>
    );
};
