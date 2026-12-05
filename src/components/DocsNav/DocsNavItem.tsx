'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';
import { useDocsNavVariant, type DocsNavVariant } from './DocsNavContext';

export interface DocsNavItemProps extends React.ComponentPropsWithoutRef<'a'> {
    href: string;
    children: React.ReactNode;
    status?: 'read' | 'current' | 'unread';
    external?: boolean;
}

type Status = NonNullable<DocsNavItemProps['status']>;

const StatusIcon = ({ status, variant }: { status: Status; variant: DocsNavVariant }) => {
    // The simple variant only marks the current page, with a filled circle
    if (variant === 'simple' && status === 'current') {
        return (
            <svg className="parlour-docs-nav__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle className="parlour-docs-nav__icon-fill" cx="8" cy="8" r="7" />
            </svg>
        );
    }

    if (variant === 'progress' && status === 'read') {
        return (
            <svg className="parlour-docs-nav__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle className="parlour-docs-nav__icon-fill" cx="8" cy="8" r="7" />
                <path className="parlour-docs-nav__icon-check" d="M5 8.2l2 2 4-4.2" />
            </svg>
        );
    }

    if (variant === 'progress' && status === 'current') {
        return (
            <svg className="parlour-docs-nav__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle className="parlour-docs-nav__icon-ring" cx="8" cy="8" r="6.5" />
                <circle className="parlour-docs-nav__icon-dot" cx="8" cy="8" r="3" />
            </svg>
        );
    }

    return (
        <svg className="parlour-docs-nav__icon" viewBox="0 0 16 16" aria-hidden="true">
            <circle className="parlour-docs-nav__icon-dashed" cx="8" cy="8" r="6.5" />
        </svg>
    );
};

// The host named for screen readers after an external link, e.g. "(example.com)"
const hostOf = (href: string) => {
    try {
        return new URL(href).hostname;
    } catch {
        return undefined;
    }
};

export const DocsNavItem = ({
    href,
    children,
    status = 'unread',
    external = false,
    className,
    ...rest
}: DocsNavItemProps) => {
    const LinkComponent = useLinkContext();
    const variant = useDocsNavVariant();
    // An external page is never the current one, and the simple variant has no read state
    const itemStatus: Status =
        external || (variant === 'simple' && status === 'read') ? 'unread' : status;
    const linkClasses = [
        'parlour-docs-nav__item',
        `parlour-docs-nav__item--${itemStatus}`,
        external && 'parlour-docs-nav__item--external',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    if (external) {
        const host = hostOf(href);

        return (
            <li>
                <a className={linkClasses} href={href} {...rest}>
                    <StatusIcon status={itemStatus} variant={variant} />
                    <span>
                        {children}
                        <span className="parlour-docs-nav__external" aria-hidden="true">
                            {' ↗'}
                        </span>
                        {host ? <span className="sr-only"> ({host})</span> : null}
                    </span>
                </a>
            </li>
        );
    }

    return (
        <li>
            {/* eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders */}
            <LinkComponent
                className={linkClasses}
                href={href}
                aria-current={itemStatus === 'current' ? 'page' : undefined}
                {...rest}
            >
                <StatusIcon status={itemStatus} variant={variant} />
                <span>{children}</span>
                {itemStatus === 'read' ? <span className="sr-only"> (read)</span> : null}
            </LinkComponent>
        </li>
    );
};

DocsNavItem.displayName = 'DocsNav.Item';
