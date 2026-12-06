import './styles.scss';

export interface HeroHeaderProps extends Omit<
    React.HTMLAttributes<HTMLElement>,
    'title' | 'prefix'
> {
    className?: string;
    prefix?: string;
    prefixStyle?: 'italic' | 'mono';
    title?: string;
    titleAccent?: string;
    level?: 1 | 2 | 3;
    size?: 'small' | 'medium' | 'large' | 'x-large';
    // An intro paragraph under the title, styled like SectionHeader's description
    description?: React.ReactNode;
    // A row under a dividing line, like PostMeta under a post's header: status, version, links
    meta?: React.ReactNode;
    children?: React.ReactNode;
}

export const HeroHeader = ({
    className,
    prefix,
    prefixStyle = 'italic',
    title,
    titleAccent,
    level = 1,
    size = 'large',
    description,
    meta,
    children,
    ...rest
}: HeroHeaderProps) => {
    const rootClasses = [
        'parlour-hero-header',
        `parlour-hero-header--${size}`,
        description && 'parlour-hero-header--has-description',
        meta && 'parlour-hero-header--has-meta',
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const Heading = `h${level}` as const;

    return (
        <header className={rootClasses} {...rest}>
            {prefix && (
                <p
                    className={`parlour-hero-header__prefix parlour-hero-header__prefix--${prefixStyle}`}
                >
                    {prefix}
                </p>
            )}
            {title && (
                <Heading className="parlour-hero-header__title">
                    {title}{' '}
                    {titleAccent && (
                        <span className="parlour-hero-header__title-accent">{titleAccent}</span>
                    )}
                </Heading>
            )}
            {description && <p className="parlour-hero-header__description">{description}</p>}
            {meta && <div className="parlour-hero-header__meta">{meta}</div>}
            {children}
        </header>
    );
};
