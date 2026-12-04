'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';
import './styles.scss';

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
    label?: string;
}

export const Breadcrumb = ({
    items,
    separator = '/',
    label = 'Breadcrumb',
    className,
    ...rest
}: BreadcrumbProps) => {
    const LinkComponent = useLinkContext();
    const rootClasses = ['parlour-breadcrumb', className].filter(Boolean).join(' ');
    const lastIndex = items.length - 1;

    return (
        <nav className={rootClasses} aria-label={label} {...rest}>
            <ol className="parlour-breadcrumb__list">
                {items.map((item, index) => (
                    <li key={`${index}-${item.label}`} className="parlour-breadcrumb__item">
                        {index > 0 ? (
                            <span className="parlour-breadcrumb__separator" aria-hidden="true">
                                {separator}
                            </span>
                        ) : null}
                        {item.href && index !== lastIndex ? (
                            <LinkComponent className="parlour-breadcrumb__link" href={item.href}>
                                {item.label}
                            </LinkComponent>
                        ) : (
                            <span
                                className="parlour-breadcrumb__current"
                                aria-current={index === lastIndex ? 'page' : undefined}
                            >
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};
