import React from 'react';
import './styles.scss';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    children: React.ReactNode;
    color?: 'neutral' | 'info' | 'success' | 'warning' | 'error';
    isOutline?: boolean;
}

export const Badge = ({
    children,
    color = 'neutral',
    isOutline = false,
    className,
    ...rest
}: BadgeProps) => {
    const rootClasses = [
        'parlour-badge',
        `parlour-badge--${color}`,
        isOutline && 'parlour-badge--outline',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={rootClasses} {...rest}>
            {children}
        </span>
    );
};
