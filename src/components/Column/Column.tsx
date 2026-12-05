import { ColumnContent } from './ColumnContent';
import { gridColumnClasses, maxWidthClasses } from '../../utils/propClasses';
import './styles.scss';

type gridColumnKeys = keyof typeof gridColumnClasses;

export interface ColumnProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    cols?: gridColumnKeys;
    maxWidth?: Exclude<keyof typeof maxWidthClasses, 'alignsmall'>;
}

export const ColumnWrapper = ({
    children,
    cols = '2',
    maxWidth = 'aligncontent',
    className,
    ...rest
}: ColumnProps) => {
    const rootClasses = [
        'parlour-layout',
        'parlour-column',
        `parlour-column--${gridColumnClasses[cols]}`,
        maxWidth,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={rootClasses} {...rest}>
            {children}
        </div>
    );
};

export const Column = Object.assign(ColumnWrapper, {
    Content: ColumnContent,
});

ColumnWrapper.displayName = 'Column';
