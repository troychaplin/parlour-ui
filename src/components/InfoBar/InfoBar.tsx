import { FlexGroup } from '../FlexGroup/FlexGroup';
import './styles.scss';

export interface InfoBarProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    date?: Date;
}

const MS_PER_DAY = 86_400_000;

// Counts calendar days in UTC, so a daylight saving change can't knock the count off by one
const getDayOfYear = (date: Date) =>
    (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
        Date.UTC(date.getFullYear(), 0, 0)) /
    MS_PER_DAY;

const toIsoDate = (date: Date) =>
    [date.getFullYear(), date.getMonth() + 1, date.getDate()]
        .map((part) => String(part).padStart(2, '0'))
        .join('-');

export const InfoBar = ({ className, children, date, ...rest }: InfoBarProps) => {
    // Without a `date`, the server and the browser each read their own clock, which can land on
    // different days (time zones, or a render either side of midnight). suppressHydrationWarning on
    // the two date nodes stops that difference from raising a hydration error; the server's text
    // stays until the next render.
    const isLive = date === undefined;
    const shownDate = date ?? new Date();
    const rootClasses = ['parlour-infobar', className].filter(Boolean).join(' ');
    const formattedDate = shownDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    return (
        <div className={rootClasses} {...rest}>
            <FlexGroup gap="normal" maxWidth="alignwide" justify="space-between" align="center">
                <p>Building since 2005</p>
                <p suppressHydrationWarning={isLive}>
                    Day {getDayOfYear(shownDate)} <span aria-hidden="true">•</span>{' '}
                    <time dateTime={toIsoDate(shownDate)} suppressHydrationWarning={isLive}>
                        {formattedDate}
                    </time>
                </p>
                {children}
            </FlexGroup>
        </div>
    );
};
