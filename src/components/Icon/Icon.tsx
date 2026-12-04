import { icons, type IconName } from './icons';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'name'> {
    name: IconName;
    label?: string;
}

export const Icon = ({ name, label, className, ...rest }: IconProps) => {
    const rootClasses = ['parlour-icon', `parlour-icon--${name}`, className]
        .filter(Boolean)
        .join(' ');

    const a11yProps = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };

    return (
        <svg
            className={rootClasses}
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
            {...a11yProps}
            {...rest}
        >
            {icons[name].paths.map((path) => (
                <path key={path} d={path} />
            ))}
        </svg>
    );
};
