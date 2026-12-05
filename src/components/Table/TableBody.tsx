export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
    children: React.ReactNode;
}

export const TableBody = ({ children, className, ...rest }: TableBodyProps) => {
    const classes = ['parlour-table__body', className].filter(Boolean).join(' ');

    return (
        <tbody className={classes} {...rest}>
            {children}
        </tbody>
    );
};
