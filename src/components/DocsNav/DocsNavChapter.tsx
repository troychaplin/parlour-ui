export interface DocsNavChapterProps extends Omit<
    React.DetailsHTMLAttributes<HTMLElement>,
    'title'
> {
    children: React.ReactNode;
    title: string;
    prefix?: string;
    progress?: string;
    progressLabel?: string;
    isOpen?: boolean;
    isCurrent?: boolean;
}

const ChapterProgress = ({ progress, label }: { progress: string; label?: string }) => {
    if (label) {
        return (
            <span className="parlour-docs-nav__progress">
                <span aria-hidden="true">{progress}</span>
                <span className="sr-only">{label}</span>
            </span>
        );
    }

    return <span className="parlour-docs-nav__progress">{progress}</span>;
};

export const DocsNavChapter = ({
    children,
    title,
    prefix,
    progress,
    progressLabel,
    isOpen = false,
    isCurrent = false,
    className,
    ...rest
}: DocsNavChapterProps) => {
    const chapterClasses = [
        'parlour-docs-nav__chapter',
        isCurrent && 'parlour-docs-nav__chapter--current',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <li>
            <details className={chapterClasses} open={isOpen} {...rest}>
                <summary className="parlour-docs-nav__summary">
                    {prefix ? <span className="parlour-docs-nav__prefix">{prefix}</span> : null}
                    <span className="parlour-docs-nav__title">{title}</span>
                    {progress ? (
                        <ChapterProgress progress={progress} label={progressLabel} />
                    ) : null}
                    <svg
                        className="parlour-docs-nav__chevron"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                    >
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </summary>
                <ul className="parlour-docs-nav__items">{children}</ul>
            </details>
        </li>
    );
};

DocsNavChapter.displayName = 'DocsNav.Chapter';
