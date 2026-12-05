import { useId } from 'react';
import { backgroundColorClasses, borderRadiusClasses } from '../../utils/propClasses';
import './styles.scss';

type backgroundColorKeys = keyof typeof backgroundColorClasses;
type borderRadiusKeys = keyof typeof borderRadiusClasses;

export interface TableProps extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'color'> {
    children: React.ReactNode;
    caption?: React.ReactNode;
    hideCaption?: boolean;
    color?: backgroundColorKeys;
    striped?: boolean;
    bordered?: boolean;
    compact?: boolean;
    stickyHeader?: boolean;
    maxHeight?: string;
    borderRadius?: borderRadiusKeys;
}

export const Table = ({
    children,
    caption,
    hideCaption = false,
    color,
    striped = false,
    bordered = false,
    compact = false,
    stickyHeader = false,
    maxHeight,
    borderRadius,
    className,
    ...rest
}: TableProps) => {
    const captionId = useId();
    const hasCaption = caption !== undefined && caption !== null;

    const rootClasses = [
        'parlour-table',
        color && `parlour-table--${backgroundColorClasses[color]}`,
        striped && 'parlour-table--striped',
        bordered && 'parlour-table--bordered',
        compact && 'parlour-table--compact',
        stickyHeader && 'parlour-table--sticky-header',
        borderRadius && `parlour-table--radius-${borderRadiusClasses[borderRadius]}`,
    ]
        .filter(Boolean)
        .join(' ');

    const tableClasses = ['parlour-table__table', className].filter(Boolean).join(' ');
    const captionClasses = ['parlour-table__caption', hideCaption && 'sr-only']
        .filter(Boolean)
        .join(' ');
    const style = maxHeight
        ? ({ '--parlour-table-max-height': maxHeight } as React.CSSProperties)
        : undefined;

    const table = (
        <table className={tableClasses} {...rest}>
            {hasCaption ? (
                <caption id={captionId} className={captionClasses}>
                    {caption}
                </caption>
            ) : null}
            {children}
        </table>
    );

    if (!hasCaption) {
        return (
            <div className={rootClasses} style={style}>
                {table}
            </div>
        );
    }

    return (
        <div
            className={rootClasses}
            style={style}
            role="region"
            aria-labelledby={captionId}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a region that scrolls must take keyboard focus, or a wide table can't be scrolled without a mouse
            tabIndex={0}
        >
            {table}
        </div>
    );
};
