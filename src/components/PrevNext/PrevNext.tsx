'use client';

import { useLinkContext } from '../LinkProvider/useLinkContext';
import { Icon } from '../Icon/Icon';
import './styles.scss';

export interface PrevNextLink {
    href: string;
    label: string;
}

export interface PrevNextProps extends React.HTMLAttributes<HTMLElement> {
    prev?: PrevNextLink;
    next?: PrevNextLink;
    prevCaption?: string;
    nextCaption?: string;
    label?: string;
}

export const PrevNext = ({
    prev,
    next,
    prevCaption = 'Previous',
    nextCaption = 'Next',
    label = 'More pages',
    className,
    ...rest
}: PrevNextProps) => {
    const LinkComponent = useLinkContext();
    const rootClasses = ['parlour-prev-next', className].filter(Boolean).join(' ');

    if (!prev && !next) {
        return null;
    }

    return (
        <nav className={rootClasses} aria-label={label} {...rest}>
            {prev ? (
                // eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders
                <LinkComponent
                    href={prev.href}
                    rel="prev"
                    className="parlour-prev-next__link parlour-prev-next__link--prev"
                >
                    <span className="parlour-prev-next__caption">
                        <Icon name="arrow-left" />
                        {prevCaption}
                    </span>
                    <span className="parlour-prev-next__title">{prev.label}</span>
                </LinkComponent>
            ) : null}
            {next ? (
                // eslint-disable-next-line react-hooks/static-components -- injected via context, stable across renders
                <LinkComponent
                    href={next.href}
                    rel="next"
                    className="parlour-prev-next__link parlour-prev-next__link--next"
                >
                    <span className="parlour-prev-next__caption">
                        {nextCaption}
                        <Icon name="arrow-right" />
                    </span>
                    <span className="parlour-prev-next__title">{next.label}</span>
                </LinkComponent>
            ) : null}
        </nav>
    );
};
