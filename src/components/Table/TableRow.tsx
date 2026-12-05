export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
    children: React.ReactNode;
}

export const TableRow = ({ children, className, ...rest }: TableRowProps) => {
    const classes = ['parlour-table__row', className].filter(Boolean).join(' ');

    return (
        <tr className={classes} {...rest}>
            {children}
        </tr>
    );
};
