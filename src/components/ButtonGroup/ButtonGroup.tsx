import { justifyClasses } from '../../utils/propClasses';
import './styles.scss';

type ButtonGroupAlign = keyof typeof justifyClasses;

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    align?: ButtonGroupAlign;
}

export const ButtonGroup = ({
    children,
    align = 'start',
    className,
    ...rest
}: ButtonGroupProps) => {
    const classes = ['parlour-buttongroup', `parlour-buttongroup--justify-${align}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classes} {...rest}>
            {children}
        </div>
    );
};
