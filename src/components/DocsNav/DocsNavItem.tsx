'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';

export interface DocsNavItemProps extends React.ComponentPropsWithoutRef<'a'> {
    href: string;
    children: React.ReactNode;
    status?: 'read' | 'current' | 'unread';
}

const StatusIcon = ({ status }: { status: DocsNavItemProps['status'] }) => {
    if (status === 'read') {
        return (
            <svg className="parlour-docs-nav__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle className="parlour-docs-nav__icon-fill" cx="8" cy="8" r="7" />
                <path className="parlour-docs-nav__icon-check" d="M5 8.2l2 2 4-4.2" />
            </svg>
        );
    }

    if (status === 'current') {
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

export const DocsNavItem = ({
    href,
    children,
    status = 'unread',
    className,
    ...rest
}: DocsNavItemProps) => {
    const LinkComponent = useLinkContext();
    const linkClasses = ['parlour-docs-nav__item', `parlour-docs-nav__item--${status}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <li>
            {/* eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders */}
            <LinkComponent
                className={linkClasses}
                href={href}
                aria-current={status === 'current' ? 'page' : undefined}
                {...rest}
            >
                <StatusIcon status={status} />
                <span>{children}</span>
                {status === 'read' ? <span className="sr-only"> (read)</span> : null}
            </LinkComponent>
        </li>
    );
};

DocsNavItem.displayName = 'DocsNav.Item';
