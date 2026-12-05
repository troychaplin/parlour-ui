export interface TableHeadProps extends React.HTMLAttributes<HTMLTableSectionElement> {
    children: React.ReactNode;
}

export const TableHead = ({ children, className, ...rest }: TableHeadProps) => {
    const classes = ['parlour-table__head', className].filter(Boolean).join(' ');

    return (
        <thead className={classes} {...rest}>
            {children}
        </thead>
    );
};
