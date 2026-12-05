import { justifyClasses } from '../../utils/propClasses';

export interface TableHeaderProps extends Omit<
    React.ThHTMLAttributes<HTMLTableCellElement>,
    'align'
> {
    children?: React.ReactNode;
    align?: keyof typeof justifyClasses;
    scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
}

export const TableHeader = ({
    children,
    align,
    scope = 'col',
    className,
    ...rest
}: TableHeaderProps) => {
    const classes = [
        'parlour-table__header',
        align && align !== 'start' && `parlour-table__header--align-${justifyClasses[align]}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <th className={classes} scope={scope} {...rest}>
            {children}
        </th>
    );
};
