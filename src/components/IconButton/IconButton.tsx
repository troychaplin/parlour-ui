import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/icons';
import './styles.scss';

export interface IconButtonProps extends React.ComponentPropsWithoutRef<'button'> {
    icon: IconName;
    label: string;
    openIcon?: IconName;
}

export const IconButton = ({
    icon,
    label,
    openIcon,
    className,
    type = 'button',
    ...rest
}: IconButtonProps) => {
    const rootClasses = ['parlour-icon-button', className].filter(Boolean).join(' ');

    return (
        <button type={type} className={rootClasses} {...rest}>
            <Icon name={icon} className="parlour-icon-button__icon" />
            {openIcon ? (
                <Icon
                    name={openIcon}
                    className="parlour-icon-button__icon parlour-icon-button__icon--open"
                />
            ) : null}
            <span className="sr-only">{label}</span>
        </button>
    );
};
