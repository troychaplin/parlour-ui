'use client';

import { BrandIcon } from '../BrandIcon/BrandIcon';
import { brandIcons, type BrandIconName } from '../BrandIcon/brandIcons';
import { useLinkContext } from '../LinkProvider/useLinkContext';
import {
    backgroundColorClasses,
    colorClasses,
    fontSizeClasses,
    justifyClasses,
    spacingClasses,
} from '../../utils/propClasses';
import './styles.scss';

type colorKeys = keyof typeof colorClasses;
// Hero and heading sizes are for headings, not icons, as on BrandIcon
type fontSizeKeys = Exclude<keyof typeof fontSizeClasses, 'hero' | `heading-${string}`>;
type spacingKeys = Exclude<keyof typeof spacingClasses, 'none'>;
type justifyKeys = keyof typeof justifyClasses;
type backgroundKeys = keyof typeof backgroundColorClasses;

export interface IconListItem {
    icon: BrandIconName;
    href?: string;
    label?: string;
    rel?: string;
}

export interface IconListProps extends React.HTMLAttributes<HTMLUListElement> {
    items: IconListItem[];
    size?: fontSizeKeys;
    color?: colorKeys;
    hoverColor?: colorKeys;
    gap?: spacingKeys;
    justify?: justifyKeys;
    hasText?: boolean;
    variant?: 'plain' | 'badge';
    background?: backgroundKeys;
}

export const IconList = ({
    items,
    size,
    color,
    hoverColor,
    gap,
    justify = 'start',
    hasText = false,
    variant = 'plain',
    background = 'light',
    className,
    style,
    ...rest
}: IconListProps) => {
    const LinkComponent = useLinkContext();

    if (items.length === 0) {
        return null;
    }

    const rootClasses = [
        'parlour-icon-list',
        justify !== 'start' && `parlour-icon-list--justify-${justifyClasses[justify]}`,
        hasText && 'parlour-icon-list--has-text',
        variant === 'badge' && 'parlour-icon-list--badge',
        variant === 'badge' && `parlour-icon-list--${backgroundColorClasses[background]}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Only the props that are set go inline, so the defaults stay in the stylesheet, where a parent
    // can still change them (SiteHeader widens the gap above mobile)
    const rootStyle = {
        '--parlour-icon-list-size': size && `var(--parlour--font-size-${fontSizeClasses[size]})`,
        '--parlour-icon-list-color': color && `var(--parlour--color-${colorClasses[color]})`,
        '--parlour-icon-list-hover-color':
            hoverColor && `var(--parlour--color-${colorClasses[hoverColor]})`,
        '--parlour-icon-list-gap': gap && `var(--parlour--spacing-${spacingClasses[gap]})`,
        ...style,
    } as React.CSSProperties;

    return (
        <ul className={rootClasses} style={rootStyle} {...rest}>
            {items.map(({ icon, href, label = brandIcons[icon].title, rel }, index) => (
                <li key={`${icon}-${index}`} className="parlour-icon-list__item">
                    {/* With hasText the visible label names the item, so the icon stays hidden */}
                    {href ? (
                        <LinkComponent
                            className="parlour-icon-list__link"
                            href={href}
                            rel={rel}
                            aria-label={hasText ? undefined : label}
                        >
                            <BrandIcon name={icon} />
                            {hasText && <span className="parlour-icon-list__text">{label}</span>}
                        </LinkComponent>
                    ) : (
                        <span className="parlour-icon-list__static">
                            <BrandIcon name={icon} label={hasText ? undefined : label} />
                            {hasText && <span className="parlour-icon-list__text">{label}</span>}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
};
