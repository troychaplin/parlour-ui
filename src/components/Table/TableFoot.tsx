export interface TableFootProps extends React.HTMLAttributes<HTMLTableSectionElement> {
    children: React.ReactNode;
}

export const TableFoot = ({ children, className, ...rest }: TableFootProps) => {
    const classes = ['parlour-table__foot', className].filter(Boolean).join(' ');

    return (
        <tfoot className={classes} {...rest}>
            {children}
        </tfoot>
    );
};
