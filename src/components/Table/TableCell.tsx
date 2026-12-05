import { justifyClasses } from '../../utils/propClasses';

export interface TableCellProps extends Omit<
    React.TdHTMLAttributes<HTMLTableCellElement>,
    'align'
> {
    children?: React.ReactNode;
    align?: keyof typeof justifyClasses;
}

export const TableCell = ({ children, align, className, ...rest }: TableCellProps) => {
    const classes = [
        'parlour-table__cell',
        align && align !== 'start' && `parlour-table__cell--align-${justifyClasses[align]}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <td className={classes} {...rest}>
            {children}
        </td>
    );
};
