import React from 'react';
import { backgroundColorClasses } from '../../utils/propClasses';
import './styles.scss';

type colorKeys = keyof typeof backgroundColorClasses;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    children: React.ReactNode;
    color?: colorKeys;
    status?: 'success' | 'info' | 'warning' | 'error';
}

export const Badge = ({ children, color = 'light', status, className, ...rest }: BadgeProps) => {
    const rootClasses = [
        'parlour-badge',
        `parlour-badge--${backgroundColorClasses[color]}`,
        status && `parlour-badge--${status}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={rootClasses} {...rest}>
            {status ? <span className="parlour-badge__dot" aria-hidden="true" /> : null}
            {children}
        </span>
    );
};
