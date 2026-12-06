'use client';

import { useRef } from 'react';

import { FlexGroup } from '../FlexGroup/FlexGroup';
import { IconButton } from '../IconButton/IconButton';
import { useLinkContext } from '../LinkProvider';
import { maxWidthClasses } from '../../utils/propClasses';
import { usePopoverPanel } from '../../utils/usePopoverPanel';
import { SocialLinkList, splitSocialLinks, type SocialLinkProps } from '../../utils/socialLinks';

import './styles.scss';

type maxWidthKeys = keyof typeof maxWidthClasses;

export interface SiteHeaderNavItem {
    href: string;
    label: string;
}

export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement>, SocialLinkProps {
    children?: React.ReactNode;
    start?: React.ReactNode;
    siteTitle?: string;
    siteTitleAccent?: string;
    navItems?: SiteHeaderNavItem[];
    maxWidth?: maxWidthKeys;
    menuLabel?: string;
    navId?: string;
}

// Splits the title around the first match of `accent`. With no match, the whole title comes back
// as the only part.
const splitTitle = (title: string, accent?: string): [string, string?, string?] => {
    const start = accent ? title.indexOf(accent) : -1;

    if (!accent || start === -1) {
        return [title];
    }

    return [title.slice(0, start), accent, title.slice(start + accent.length)];
};

export const SiteHeader = (props: SiteHeaderProps) => {
    const { urls, rest: headerProps } = splitSocialLinks(props);
    const {
        className,
        children,
        start,
        siteTitle = 'Parlour',
        siteTitleAccent,
        navItems,
        maxWidth = 'alignwide',
        menuLabel = 'Menu',
        navId = 'site-nav',
        ...rest
    } = headerProps;
    const rootClasses = ['parlour-site-header', className].filter(Boolean).join(' ');
    const LinkComponent = useLinkContext();
    const [titleStart, titleAccent, titleEnd] = splitTitle(siteTitle, siteTitleAccent);
    const navRef = useRef<HTMLElement>(null);
    const hasNav = Boolean(navItems && navItems.length > 0);

    // Below tablet the nav folds into a dropdown panel opened by the menu button
    usePopoverPanel(navRef, { collapsedProperty: '--parlour-site-nav-collapsed', enabled: hasNav });

    return (
        <header className={rootClasses} {...rest}>
            <FlexGroup gap="normal" maxWidth={maxWidth} justify="space-between" align="center">
                <div className="parlour-site-header__start">
                    {start}
                    <div className="parlour-site-header__branding">
                        <p>
                            {/* eslint-disable-next-line react-hooks/static-components -- LinkComponent is injected via context, stable across renders */}
                            <LinkComponent href="/" rel="home">
                                {titleStart}
                                {titleAccent && (
                                    <span className="parlour-site-header__title-accent">
                                        {titleAccent}
                                    </span>
                                )}
                                {titleEnd}
                            </LinkComponent>
                        </p>
                    </div>
                </div>
                {hasNav && navItems && (
                    <nav
                        ref={navRef}
                        id={navId}
                        className="parlour-site-header__nav"
                        aria-label="Primary"
                        popover="auto"
                    >
                        <ul>
                            {navItems.map(({ href, label }, index) => (
                                <li key={`${href}-${index}`}>
                                    <LinkComponent href={href}>{label}</LinkComponent>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
                <SocialLinkList
                    urls={urls}
                    className="parlour-site-header__social"
                    size="large"
                    color="neutral-700"
                />
                {children && <div className="parlour-site-header__actions">{children}</div>}
                {hasNav && (
                    <IconButton
                        icon="menu"
                        openIcon="close"
                        label={menuLabel}
                        className="parlour-site-header__menu-button"
                        popoverTarget={navId}
                        aria-controls={navId}
                    />
                )}
            </FlexGroup>
        </header>
    );
};
