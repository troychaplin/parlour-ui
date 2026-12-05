export interface ColumnContentProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    isFirst?: boolean;
}

export const ColumnContent = ({
    children,
    isFirst = false,
    className,
    ...rest
}: ColumnContentProps) => {
    const classes = ['parlour-column__content', isFirst && 'is-first', className]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classes} {...rest}>
            {children}
        </div>
    );
};

ColumnContent.displayName = 'Column.Content';
