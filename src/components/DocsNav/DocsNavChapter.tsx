import { Children, isValidElement } from 'react';
import { Icon } from '../Icon/Icon';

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

interface ItemSummary {
    total: number;
    read: number;
    hasCurrent: boolean;
}

// Reads the status of each DocsNav.Item passed directly as a child (anything with an `href`).
// External items link off the site, so they're never current and aren't counted. Items wrapped in
// other components can't be seen here; pass isOpen, isCurrent and progress yourself for those.
const summarizeItems = (children: React.ReactNode): ItemSummary =>
    Children.toArray(children).reduce<ItemSummary>(
        (summary, child) => {
            if (
                !isValidElement<{ href?: string; status?: string; external?: boolean }>(child) ||
                !child.props.href ||
                child.props.external
            ) {
                return summary;
            }

            return {
                total: summary.total + 1,
                read: summary.read + (child.props.status === 'read' ? 1 : 0),
                hasCurrent: summary.hasCurrent || child.props.status === 'current',
            };
        },
        { total: 0, read: 0, hasCurrent: false },
    );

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
    isOpen,
    isCurrent,
    className,
    ...rest
}: DocsNavChapterProps) => {
    // A chapter holding the current page opens and marks itself current unless told otherwise, and
    // `progress="auto"` counts its read pages
    const items = summarizeItems(children);
    const chapterIsOpen = isOpen ?? items.hasCurrent;
    const chapterIsCurrent = isCurrent ?? items.hasCurrent;
    const isAutoProgress = progress === 'auto';
    const progressText = isAutoProgress ? `${items.read}/${items.total}` : progress;
    const chapterProgressLabel =
        progressLabel ?? (isAutoProgress ? `${items.read} of ${items.total} read` : undefined);
    const chapterClasses = [
        'parlour-docs-nav__chapter',
        chapterIsCurrent && 'parlour-docs-nav__chapter--current',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <li>
            <details className={chapterClasses} open={chapterIsOpen} {...rest}>
                <summary className="parlour-docs-nav__summary">
                    {prefix ? <span className="parlour-docs-nav__prefix">{prefix}</span> : null}
                    <span className="parlour-docs-nav__title">{title}</span>
                    {progressText ? (
                        <ChapterProgress progress={progressText} label={chapterProgressLabel} />
                    ) : null}
                    <Icon name="chevron-down" className="parlour-docs-nav__chevron" />
                </summary>
                <ul className="parlour-docs-nav__items">{children}</ul>
            </details>
        </li>
    );
};

DocsNavChapter.displayName = 'DocsNav.Chapter';
