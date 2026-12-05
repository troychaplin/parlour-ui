'use client';

import React from 'react';

import { useLinkContext } from '../LinkProvider/useLinkContext';
import { SocialLinkList, splitSocialLinks, type SocialLinkProps } from '../../utils/socialLinks';
import './styles.scss';

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement>, SocialLinkProps {
    name: string;
    nameHref?: string;
    year?: number;
    text?: React.ReactNode;
    maxWidth?: 'aligncontent' | 'alignwide' | 'alignfull';
    className?: string;
}

export const SiteFooter = (props: SiteFooterProps) => {
    const { urls, rest: footerProps } = splitSocialLinks(props);
    const {
        name,
        nameHref,
        year = new Date().getFullYear(),
        text,
        maxWidth = 'alignwide',
        className,
        ...rest
    } = footerProps;
    const LinkComponent = useLinkContext();
    const rootClasses = ['parlour-site-footer', `parlour-site-footer--${maxWidth}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <footer className={rootClasses} {...rest}>
            <div className="parlour-site-footer__inner">
                <p className="parlour-site-footer__copyright">
                    © {year}{' '}
                    {nameHref ? (
                        // eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders
                        <LinkComponent href={nameHref}>{name}</LinkComponent>
                    ) : (
                        name
                    )}
                </p>

                {text && <p className="parlour-site-footer__text">{text}</p>}

                <SocialLinkList
                    urls={urls}
                    className="parlour-site-footer__social"
                    linkClassName="parlour-site-footer__social-link"
                />
            </div>
        </footer>
    );
};
