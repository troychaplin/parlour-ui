export interface BodyProps extends React.HTMLAttributes<HTMLBodyElement> {
    children: React.ReactNode;
}

export const Body = ({ children, className, ...rest }: BodyProps) => (
    <body className={className || undefined} {...rest}>
        {children}
    </body>
);
